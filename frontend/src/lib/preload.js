import { prefetch } from './api'
import { isoDaysAgo, todayISO } from './format'

// Route-level code splitting lives here so both the router and the navigation
// can prefetch the next page's JS chunk before it is clicked.
export const routeLoaders = {
  '/dashboard': () => import('../pages/Dashboard'),
  '/analyze': () => import('../pages/Analyze'),
  '/result': () => import('../pages/Result'),
  '/tracker': () => import('../pages/Tracker'),
  '/progress': () => import('../pages/Progress'),
  '/history': () => import('../pages/History'),
  '/compare': () => import('../pages/Compare'),
  '/doctor': () => import('../pages/Doctor'),
  '/settings': () => import('../pages/Settings'),
}

export function prefetchRoute(path) {
  const loader = routeLoaders[path]
  if (loader) loader().catch(() => {})
}

export function prefetchAllRoutes() {
  Object.values(routeLoaders).forEach((loader) => loader().catch(() => {}))
}

// Warm the exact API responses a page will ask for on hover/focus.
export function prefetchPageData(path) {
  const today = todayISO()
  const endpoints = {
    '/dashboard': [
      '/api/tracker/summary',
      '/api/analyses?limit=2&offset=0',
      `/api/tracker/heatmap?from=${isoDaysAgo(83)}&to=${today}`,
    ],
    '/tracker': [
      '/api/tracker/summary',
      '/api/tracker/habits?include_inactive=true',
      `/api/tracker/logs?from=${isoDaysAgo(6)}&to=${today}`,
    ],
    '/progress': [
      '/api/progress/photos',
      `/api/tracker/heatmap?from=${isoDaysAgo(364)}&to=${today}`,
      '/api/tracker/habits?include_inactive=true',
    ],
    '/history': ['/api/analyses?limit=100&offset=0'],
    '/compare': ['/api/analyses?limit=100&offset=0'],
    '/doctor': ['/api/doctors', '/api/doctors/cities', '/api/doctors/questions', '/api/doctors/visits'],
  }[path]
  if (endpoints) endpoints.forEach((endpoint) => prefetch(endpoint))
}
