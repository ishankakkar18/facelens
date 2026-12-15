const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')
const TOKEN_KEY = 'facelens_token'

const DEFAULT_TIMEOUT = 30000
const CACHE_TTL = 45000
const SESSION_PREFIX = 'facelens_cache:'

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

// --- Tiny GET cache + in-flight dedupe -------------------------------------
// Pages stay snappy when moving back and forth, and concurrent callers share
// one network request. Any successful write clears the cache so fresh data is
// fetched after mutations.
const getCache = new Map()
const inflight = new Map()

function readSession(key, ttl) {
  try {
    const raw = sessionStorage.getItem(SESSION_PREFIX + key)
    if (!raw) return null
    const entry = JSON.parse(raw)
    if (Date.now() - entry.at < ttl) return entry.data
  } catch {
    /* storage unavailable or corrupted */
  }
  return null
}

function writeSession(key, data) {
  try {
    sessionStorage.setItem(SESSION_PREFIX + key, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* storage full or unavailable */
  }
}

function clearSessionCache(prefix) {
  try {
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const key = sessionStorage.key(i)
      if (key && key.startsWith(SESSION_PREFIX) && (!prefix || key.slice(SESSION_PREFIX.length).startsWith(prefix))) {
        sessionStorage.removeItem(key)
      }
    }
  } catch {
    /* ignore */
  }
}

export function invalidateCache(prefix) {
  clearSessionCache(prefix)
  if (!prefix) {
    getCache.clear()
    return
  }
  for (const key of getCache.keys()) {
    if (key.startsWith(prefix)) getCache.delete(key)
  }
}

function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer))
}

async function request(path, options = {}) {
  const {
    method = 'GET',
    body,
    form,
    timeout = DEFAULT_TIMEOUT,
    cache = true,
    cacheTtl = CACHE_TTL,
    sessionCache = false,
    retries = method === 'GET' ? 1 : 0,
  } = options

  const isGet = method === 'GET'
  const cacheKey = path

  if (isGet && cache) {
    const hit = getCache.get(cacheKey)
    if (hit && Date.now() - hit.at < cacheTtl) {
      return hit.data
    }
    if (sessionCache) {
      const stored = readSession(cacheKey, cacheTtl)
      if (stored) {
        getCache.set(cacheKey, { at: Date.now(), data: stored })
        return stored
      }
    }
  }

  if (isGet && inflight.has(cacheKey)) {
    return inflight.get(cacheKey)
  }

  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let payload
  if (form) {
    payload = form
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const run = (async () => {
    let response
    for (let attempt = 0; ; attempt++) {
      try {
        response = await fetchWithTimeout(
          `${API_BASE}${path}`,
          { method, headers, body: payload },
          timeout,
        )
        break
      } catch (err) {
        const timedOut = err?.name === 'AbortError'
        if (attempt < retries) {
          await new Promise((resolve) => setTimeout(resolve, 700))
          continue
        }
        if (timedOut) {
          throw new ApiError(
            'The server is taking too long to respond — it may be waking up. Please try again.',
            0,
          )
        }
        throw new ApiError('Could not reach the server. Check your connection and try again.', 0)
      }
    }

    if (!response.ok) {
      let detail = response.statusText
      let errorData = null
      try {
        errorData = await response.json()
        if (Array.isArray(errorData.detail)) {
          detail = errorData.detail.map((d) => d.msg || d).join(', ')
        } else if (errorData.detail) {
          detail = errorData.detail
        }
      } catch {
        /* ignore parse errors */
      }
      throw new ApiError(detail || 'Something went wrong.', response.status, errorData)
    }

    if (response.status === 204) return null
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) return response.json()
    return response
  })()

  if (isGet) {
    inflight.set(cacheKey, run)
    run
      .then((data) => {
        if (cache) {
          getCache.set(cacheKey, { at: Date.now(), data })
          if (sessionCache) writeSession(cacheKey, data)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (inflight.get(cacheKey) === run) inflight.delete(cacheKey)
      })
  } else {
    run.then(() => invalidateCache()).catch(() => {})
  }

  return run
}

export function imageUrl(path) {
  if (!path) return null
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('blob:')) return path
  return `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`
}

export const API_URL = API_BASE

// Warm the free-tier backend without blocking the UI. Shared across callers.
let warmPromise = null
let warmAt = 0

export function warmUp(timeout = 65000) {
  if (warmPromise && Date.now() - warmAt < 20000) return warmPromise
  warmAt = Date.now()
  warmPromise = (async () => {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/health`, { cache: 'no-store' }, timeout)
      return res.ok
    } catch {
      return false
    }
  })()
  return warmPromise
}

// Fire-and-forget GET prefetch into the cache (used when hovering links).
export function prefetch(path) {
  if (!getToken()) return
  request(path).catch(() => {})
}

// --- Auth ---
export const authApi = {
  register: (email, password) =>
    request('/api/auth/register', { method: 'POST', body: { email, password }, timeout: 75000 }),
  login: (email, password) =>
    request('/api/auth/login', { method: 'POST', body: { email, password }, timeout: 75000 }),
  me: () => request('/api/auth/me', { timeout: 15000, retries: 0 }),
}

// --- Analysis ---
export const analysisApi = {
  analyze: (files, { consent = true, save = false } = {}) => {
    const form = new FormData()
    form.append('front', files.front)
    form.append('right', files.right)
    form.append('left', files.left)
    form.append('consent', String(consent))
    form.append('save', String(save))
    return request('/api/analyze', { method: 'POST', form, timeout: 180000 })
  },
  list: (limit = 50, offset = 0) => request(`/api/analyses?limit=${limit}&offset=${offset}`),
  get: (id) => request(`/api/analyses/${id}`),
  remove: (id) => request(`/api/analyses/${id}`, { method: 'DELETE' }),
  syncRoutine: (id) => request(`/api/analyses/${id}/sync-routine`, { method: 'POST', timeout: 45000 }),
  pdf: async (id) => {
    const token = getToken()
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 60000)
    let response
    try {
      response = await fetch(`${API_BASE}/api/analyses/${id}/pdf`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal: controller.signal,
      })
    } catch {
      throw new ApiError('Could not download the report. Please try again.', 0)
    } finally {
      clearTimeout(timer)
    }
    if (!response.ok) throw new ApiError('Could not download the report.', response.status)
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `facelens-report-${id}.pdf`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  },
}

// --- Tracker ---
export const trackerApi = {
  summary: () => request('/api/tracker/summary'),
  habits: (includeInactive = false) => request(`/api/tracker/habits?include_inactive=${includeInactive}`),
  createHabit: (title, category, timeOfDay = 'anytime') =>
    request('/api/tracker/habits', {
      method: 'POST',
      body: { title, category, time_of_day: timeOfDay },
    }),
  updateHabit: (id, patch) => request(`/api/tracker/habits/${id}`, { method: 'PATCH', body: patch }),
  removeHabit: (id) => request(`/api/tracker/habits/${id}`, { method: 'DELETE' }),
  logs: (from, to) => request(`/api/tracker/logs?from=${from}&to=${to}`),
  heatmap: (from, to) => request(`/api/tracker/heatmap?from=${from}&to=${to}`),
  upsertLog: (habitId, logDate, completed, notes) =>
    request('/api/tracker/logs', {
      method: 'POST',
      body: { habit_id: habitId, log_date: logDate, completed, notes },
    }),
}

// --- Progress photos ---
export const progressApi = {
  list: () => request('/api/progress/photos'),
  upload: (file, { photoDate, notes, runAnalysis } = {}) => {
    const form = new FormData()
    form.append('file', file)
    if (photoDate) form.append('photo_date', photoDate)
    if (notes) form.append('notes', notes)
    form.append('run_analysis', String(Boolean(runAnalysis)))
    return request('/api/progress/photos', { method: 'POST', form, timeout: 120000 })
  },
  remove: (id) => request(`/api/progress/photos/${id}`, { method: 'DELETE' }),
}

// --- Insights ---
export const insightsApi = {
  changes: (previousId, currentId) => {
    const params = new URLSearchParams()
    if (previousId) params.set('previous_id', previousId)
    if (currentId) params.set('current_id', currentId)
    const query = params.toString()
    return request(`/api/insights/changes${query ? `?${query}` : ''}`, {
      timeout: 45000,
      cacheTtl: 10 * 60 * 1000,
      sessionCache: true,
    })
  },
}

// --- Doctors ---
export const doctorApi = {
  list: (city) => request(`/api/doctors${city ? `?city=${encodeURIComponent(city)}` : ''}`),
  cities: () => request('/api/doctors/cities'),
  questions: () => request('/api/doctors/questions'),
  ask: (question) => request('/api/doctors/questions', { method: 'POST', body: { question } }),
  answer: (id, answer) => request(`/api/doctors/questions/${id}`, { method: 'PATCH', body: { answer } }),
  removeQuestion: (id) => request(`/api/doctors/questions/${id}`, { method: 'DELETE' }),
  visits: () => request('/api/doctors/visits'),
  addVisit: (visit) => request('/api/doctors/visits', { method: 'POST', body: visit }),
  updateVisit: (id, patch) => request(`/api/doctors/visits/${id}`, { method: 'PATCH', body: patch }),
  removeVisit: (id) => request(`/api/doctors/visits/${id}`, { method: 'DELETE' }),
}
