import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { prefetchPageData, prefetchRoute } from '../lib/preload'
import Icon from './Icons'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: 'home' },
  { to: '/analyze', label: 'Analyze', icon: 'camera' },
  { to: '/tracker', label: 'Tracker', icon: 'calendar' },
  { to: '/progress', label: 'Progress', icon: 'chart' },
  { to: '/history', label: 'History', icon: 'image' },
  { to: '/doctor', label: 'Doctor', icon: 'stethoscope' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

const mobileNav = navItems.filter((item) =>
  ['/dashboard', '/analyze', '/tracker', '/progress', '/doctor'].includes(item.to),
)

const prefetchHandlers = (path) => ({
  onMouseEnter: () => {
    prefetchRoute(path)
    prefetchPageData(path)
  },
  onFocus: () => prefetchRoute(path),
  onTouchStart: () => prefetchRoute(path),
})

function Logo() {
  return (
    <NavLink to="/dashboard" className="group flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 text-white shadow-glow-sm transition-transform duration-300 group-hover:scale-105">
        <Icon name="sparkles" className="h-5 w-5" />
      </span>
      <span className="text-[19px] font-extrabold tracking-[-0.03em] text-ink-900">FaceLens</span>
    </NavLink>
  )
}

export default function Layout() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const initial = (user?.email || 'F').slice(0, 1).toUpperCase()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-slate-200/70 bg-white/75 px-4 py-6 backdrop-blur-xl lg:flex">
        <div className="px-2">{Logo()}</div>

        <p className="section-title mt-9 px-3">Workspace</p>
        <nav className="mt-2.5 flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              {...prefetchHandlers(item.to)}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-50 to-white text-brand-700 shadow-sm ring-1 ring-brand-100'
                    : 'text-ink-500 hover:bg-white hover:text-ink-900 hover:shadow-sm hover:ring-1 hover:ring-slate-200/70'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-brand-500 to-violet-500 transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                      isActive
                        ? 'bg-white text-brand-600 shadow-sm ring-1 ring-brand-100'
                        : 'text-ink-400 group-hover:text-ink-700'
                    }`}
                  >
                    <Icon name={item.icon} className="h-[18px] w-[18px]" />
                  </span>
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 rounded-2xl bg-gradient-to-b from-slate-50 to-white p-3 ring-1 ring-slate-200/70">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-600 text-sm font-bold text-white shadow-sm">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-ink-800">{user?.email}</p>
              <p className="text-[11px] text-ink-400">Signed in</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-[13px] font-semibold text-ink-500 ring-1 ring-slate-200 transition hover:text-rose-600 hover:ring-rose-200"
          >
            <Icon name="logout" className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="glass sticky top-0 z-40 flex items-center justify-between border-b border-slate-200/70 px-4 py-3 lg:hidden">
        <Logo />
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-slate-200 transition hover:bg-slate-50"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-3 top-[66px] z-30 animate-fade-up rounded-2xl border border-slate-200/80 bg-white p-3 shadow-lift lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                {...prefetchHandlers(item.to)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-600 hover:bg-slate-50'
                  }`
                }
              >
                <Icon name={item.icon} className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
            <p className="truncate text-xs font-medium text-ink-500">{user?.email}</p>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 text-xs font-semibold text-rose-600"
            >
              <Icon name="logout" className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      )}

      <main className="px-4 pb-28 pt-5 sm:px-6 lg:ml-[252px] lg:px-10 lg:pb-12 lg:pt-8">
        <div key={location.pathname} className="mx-auto max-w-6xl animate-fade-in">
          <Outlet />
        </div>
      </main>

      {/* Mobile floating bottom nav */}
      <nav className="fixed inset-x-3 bottom-3 z-30 lg:hidden">
        <div className="glass grid grid-cols-5 rounded-2xl border border-slate-200/70 p-1.5 shadow-lift">
          {mobileNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              {...prefetchHandlers(item.to)}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-xl py-2 text-[10.5px] font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-b from-brand-50 to-white text-brand-700 shadow-sm ring-1 ring-brand-100'
                    : 'text-ink-400 hover:text-ink-700'
                }`
              }
            >
              <Icon name={item.icon} className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
