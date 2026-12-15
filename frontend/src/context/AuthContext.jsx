import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { authApi, getToken, setToken, warmUp } from '../lib/api'

const AuthContext = createContext(null)
const USER_KEY = 'facelens_user'

function readCachedUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeCachedUser(user) {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
    else localStorage.removeItem(USER_KEY)
  } catch {
    /* storage unavailable */
  }
}

export function AuthProvider({ children }) {
  // Optimistic boot: if we already have a token + cached profile, render the
  // app immediately and validate the session in the background. This removes
  // the full-screen wait on every reload.
  const tokenPresent = Boolean(getToken())
  const cached = tokenPresent ? readCachedUser() : null
  const [user, setUser] = useState(cached)
  const [loading, setLoading] = useState(tokenPresent && !cached)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    if (!tokenPresent) {
      setLoading(false)
      return
    }

    let active = true
    async function verify() {
      try {
        const me = await authApi.me()
        if (!active) return
        setUser(me)
        writeCachedUser(me)
      } catch (error) {
        if (!active) return
        if (error?.status === 401) {
          setToken(null)
          writeCachedUser(null)
          setUser(null)
        }
        // Network / timeout: keep the cached profile so the app stays usable.
      } finally {
        if (active) setLoading(false)
      }
    }
    verify()
    return () => {
      active = false
      mounted.current = false
    }
  }, [tokenPresent])

  async function login(email, password) {
    warmUp()
    const data = await authApi.login(email, password)
    setToken(data.access_token)
    setUser(data.user)
    writeCachedUser(data.user)
    return data
  }

  async function register(email, password) {
    warmUp()
    const data = await authApi.register(email, password)
    setToken(data.access_token)
    setUser(data.user)
    writeCachedUser(data.user)
    return data
  }

  function logout() {
    setToken(null)
    writeCachedUser(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
