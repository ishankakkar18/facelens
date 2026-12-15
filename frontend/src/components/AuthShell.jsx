import { Link } from 'react-router-dom'
import Icon from './Icons'

const highlights = [
  { icon: 'camera', text: 'Three-angle photo check — no blurry guesses' },
  { icon: 'sparkles', text: 'Candid acne, marks, and scarring report' },
  { icon: 'calendar', text: 'A daily routine synced to your tracker' },
]

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-white md:grid md:grid-cols-[0.92fr_1.08fr] lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-ink-900 px-8 py-9 text-white md:flex md:flex-col md:justify-between lg:px-10 lg:py-10 xl:px-14 xl:py-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-brand-600/35 blur-3xl" />
          <div className="absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full bg-violet-600/30 blur-3xl" />
          <div className="absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:44px_44px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
        </div>

        <Link to="/" className="relative inline-flex w-max items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-violet-500 text-white shadow-glow-sm">
            <Icon name="sparkles" className="h-5 w-5" />
          </span>
          <span className="text-[19px] font-extrabold tracking-[-0.03em] text-white">FaceLens</span>
        </Link>

        <div className="relative max-w-lg">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-white/10">
            <Icon name="spark" className="h-3.5 w-3.5" /> Skin + grooming, tracked daily
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] lg:text-[38px] xl:text-[44px]">
            Your skin tells a story.
            <br />
            <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-300 bg-clip-text text-transparent">
              Let’s track the next chapter.
            </span>
          </h2>
          <ul className="mt-8 space-y-3.5">
            {highlights.map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-sm text-slate-200">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-indigo-200 ring-1 ring-white/10">
                  <Icon name={item.icon} className="h-4 w-4" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">This week</p>
              <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                5 day streak
              </span>
            </div>
            <div className="mt-3 flex items-end gap-1.5">
              {[35, 55, 40, 70, 85, 65, 96].map((height, index) => (
                <div key={index} className="flex-1 overflow-hidden rounded-md bg-white/10">
                  <div
                    className="mt-auto w-full rounded-md bg-gradient-to-t from-indigo-400 to-violet-300"
                    style={{ height: `${height}px`, marginTop: `${96 - height}px` }}
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-300">
              Small, consistent steps beat perfect weeks. Your calendar fills as you tick them off.
            </p>
          </div>
        </div>

        <p className="relative text-xs text-slate-400">
          FaceLens · General wellness analysis, not medical advice.
        </p>
      </aside>

      {/* Form panel */}
      <div className="relative flex min-h-screen flex-col overflow-hidden px-5 py-6 sm:px-10">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white via-white to-brand-50/70" />
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full bg-violet-100/50 blur-3xl" />
        <div className="flex items-center justify-between md:hidden">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-glow-sm">
              <Icon name="sparkles" className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold tracking-[-0.03em] text-ink-900">FaceLens</span>
          </Link>
          <Link to="/" className="text-xs font-semibold text-ink-500 hover:text-ink-900">
            Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[420px] animate-fade-up">
            <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-ink-900">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-ink-500">{subtitle}</p>
            <div className="mt-7">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-ink-500">{footer}</div>}
          </div>
        </div>

        <p className="hidden items-center justify-center gap-1.5 text-center text-xs text-ink-400 lg:flex">
          <Icon name="info" className="h-3.5 w-3.5" /> Photos are stored only when you choose to save them.
        </p>
      </div>
    </div>
  )
}
