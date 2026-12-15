import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import { FullPageLoader } from './components/UI'
import Home from './pages/Home'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Register from './pages/Register'
import { getToken, warmUp } from './lib/api'
import { prefetchAllRoutes, routeLoaders } from './lib/preload'

const Dashboard = lazy(routeLoaders['/dashboard'])
const Analyze = lazy(routeLoaders['/analyze'])
const Result = lazy(routeLoaders['/result'])
const Tracker = lazy(routeLoaders['/tracker'])
const Progress = lazy(routeLoaders['/progress'])
const History = lazy(routeLoaders['/history'])
const Compare = lazy(routeLoaders['/compare'])
const Doctor = lazy(routeLoaders['/doctor'])
const Settings = lazy(routeLoaders['/settings'])

export default function App() {
  useEffect(() => {
    warmUp()

    // Once the first screen is idle, quietly pull in the remaining app chunks.
    if (!getToken()) return
    const idle =
      window.requestIdleCallback || ((fn) => setTimeout(() => fn({ timeRemaining: () => 50 }), 1200))
    const handle = idle(() => prefetchAllRoutes())
    return () => {
      if (window.cancelIdleCallback && typeof handle === 'number') window.cancelIdleCallback(handle)
    }
  }, [])

  return (
    <Suspense fallback={<FullPageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/result" element={<Result />} />
            <Route path="/result/:id" element={<Result />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/history" element={<History />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/doctor" element={<Doctor />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
