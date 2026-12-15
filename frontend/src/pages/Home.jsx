import { Link } from 'react-router-dom'
import Icon from '../components/Icons'
import { useAuth } from '../context/AuthContext'

const steps = [
  {
    number: '01',
    icon: 'camera',
    title: 'Capture three angles',
    body: 'Front, right, and left. We validate every angle first, so your report is based on the full picture.',
  },
  {
    number: '02',
    icon: 'sparkles',
    title: 'Get a candid report',
    body: 'Acne grade, marks, scarring risk, and a clear clinical impression — plus what to use and what to skip.',
  },
  {
    number: '03',
    icon: 'calendar',
    title: 'Follow your routine',
    body: 'Every suggestion becomes a daily checklist. Tick it off, build a streak, and watch change in one calendar.',
  },
]

const features = [
  {
    icon: 'camera',
    title: 'Angle-checked photos',
    body: 'Three guided shots with on-screen face ovals. Wrong or duplicate angles are caught before analysis.',
    accent: 'from-indigo-500 to-violet-500',
  },
  {
    icon: 'check',
    title: 'Routine that adapts',
    body: 'Morning, evening, weekly and anytime habits generated from your report — edit, pause, or add your own.',
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    icon: 'chart',
    title: 'Progress you can see',
    body: 'A 12-month activity heatmap, photo timeline, and side-by-side comparisons with plain-language changes.',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    icon: 'stethoscope',
    title: 'Doctor-ready',
    body: 'Keep a question log, track visits and prescriptions, and bring a PDF report to your dermatologist.',
    accent: 'from-amber-500 to-orange-500',
  },
]

const reportRows = [
  { label: 'Acne grade', value: 'Grade 2 — moderate', tone: 'bg-amber-50 text-amber-700 ring-amber-100' },
  { label: 'Acne marks', value: 'PIE, mild', tone: 'bg-sky-50 text-sky-700 ring-sky-100' },
  { label: 'Scarring risk', value: 'Low', tone: 'bg-emerald-50 text-emerald-700 ring-emerald-100' },
  { label: 'Clinical impression', value: 'Barrier-led routine + SPF', tone: 'bg-brand-50 text-brand-700 ring-brand-100' },
]

const habitPreview = [
  ['Gentle cleanser', true],
  ['Niacinamide 5% serum', true],
  ['Moisturizer while damp', true],
  ['SPF 50 before going out', false],
]

function MiniHeatmap() {
  const levels = [
    'bg-slate-100', 'bg-emerald-100', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-500',
  ]
  const cells = [
    0, 0, 1, 2, 0, 1, 3, 2, 0, 1, 0, 2, 0, 0, 1, 0, 2, 3, 4, 2, 0, 1, 2, 0,
    1, 2, 0, 1, 3, 4, 0, 1, 2, 3, 1, 0, 2, 0, 1, 4, 3, 1, 0, 2, 1, 0, 3, 2,
  ]
  return (
    <div className="grid w-max grid-flow-col grid-rows-6 gap-[3px]">
      {cells.map((level, index) => (
        <span key={index} className={`h-2.5 w-2.5 rounded-[3px] ${levels[level]}`} />
      ))}
    </div>
  )
}

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 text-white shadow-glow-sm transition-transform duration-300 group-hover:scale-105">
        <Icon name="sparkles" className="h-5 w-5" />
      </span>
      <span className="text-[19px] font-extrabold tracking-[-0.03em] text-ink-900">FaceLens</span>
    </Link>
  )
}

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white">
      {/* Header */}
      <header className="glass sticky top-0 z-40 border-b border-slate-200/70">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium text-ink-600 md:flex">
            <a href="#how" className="transition hover:text-ink-900">How it works</a>
            <a href="#report" className="transition hover:text-ink-900">The report</a>
            <a href="#features" className="transition hover:text-ink-900">Features</a>
          </nav>
          <nav className="flex items-center gap-2">
            {user ? (
              <Link to="/dashboard" className="btn-primary">
                Open dashboard <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-700 transition hover:bg-slate-100 sm:inline-flex">
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary">
                  Get started <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid bg-grid-fade absolute inset-0" />
          <div className="absolute -top-36 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-brand-200/60 via-violet-200/40 to-sky-200/50 blur-3xl" />
          <div className="absolute right-[-120px] top-40 h-72 w-72 rounded-full bg-fuchsia-200/30 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 py-1.5 pl-2 pr-3.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
              <span className="flex items-center gap-1.5 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                New
              </span>
              AI skin report + daily routine
            </span>

            <h1 className="mt-6 text-[42px] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink-900 sm:text-6xl lg:text-[64px]">
              Your face,
              <br />
              understood.
              <br />
              <span className="gradient-text">Your progress, tracked.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-8 text-ink-500">
              Take three simple photos — front, right, left. FaceLens checks the angles, gives you a
              candid skin report, and turns it into a daily routine you can actually keep.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to={user ? '/analyze' : '/register'} className="btn-primary px-6 py-3.5 text-[15px]">
                {user ? 'Start a new analysis' : 'Start free'} <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link to="/login" className="btn-ghost px-6 py-3.5 text-[15px]">
                I have an account
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-ink-500">
              {['No credit card', 'Private by default', 'Wellness tool, not medical advice'].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Product preview */}
          <div className="relative mx-auto mb-8 w-full max-w-[520px] animate-fade-up [animation-delay:120ms]">
            <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-brand-200/50 via-violet-200/40 to-sky-200/40 blur-2xl" />

            {/* Main routine card */}
            <div className="card relative z-10 rounded-[28px] p-5 shadow-lift ring-slate-200/80 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="section-title">Today</p>
                  <p className="mt-1 text-lg font-bold tracking-tight text-ink-900">Your routine</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-100">
                    <Icon name="heart" className="h-3.5 w-3.5" /> 12 day streak
                  </span>
                  <div className="relative hidden h-14 w-14 sm:block">
                    <svg viewBox="0 0 40 40" className="h-14 w-14 -rotate-90">
                      <circle cx="20" cy="20" r="16" fill="none" stroke="#eef2ff" strokeWidth="5" />
                      <circle cx="20" cy="20" r="16" fill="none" stroke="url(#ringGrad)" strokeWidth="5" strokeLinecap="round" strokeDasharray="100.5" strokeDashoffset="25" />
                      <defs>
                        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-ink-800">75%</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {habitPreview.map(([label, done]) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm transition ${
                      done ? 'bg-brand-50/60' : 'bg-slate-50'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg transition ${
                        done ? 'bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-sm' : 'bg-white ring-1 ring-slate-300'
                      }`}
                    >
                      {done && <Icon name="check" className="h-3.5 w-3.5" />}
                    </span>
                    <span className={done ? 'font-medium text-ink-400 line-through decoration-ink-300' : 'font-medium text-ink-700'}>
                      {label}
                    </span>
                    <span className="ml-auto text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                      {done ? 'Done' : 'Morning'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 p-4 text-white shadow-glow-sm">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Icon name="sparkles" className="h-4 w-4" />
                </span>
                <p className="text-[13px] leading-6 text-indigo-50">
                  <strong className="font-semibold text-white">What changed:</strong> redness looks calmer than last week. Keep the barrier routine going.
                </p>
              </div>
            </div>

            {/* Floating report chip */}
            <div className="card absolute -right-3 -top-7 z-20 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-lift sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Icon name="chart" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Acne grade</p>
                <p className="text-sm font-bold text-ink-900">2 · improving</p>
              </div>
            </div>

            {/* Floating heatmap */}
            <div className="card absolute -bottom-14 -left-6 z-20 hidden animate-float rounded-2xl p-4 shadow-lift [animation-delay:1.4s] sm:block">
              <div className="mb-2.5 flex items-center justify-between gap-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">12-week activity</p>
                <span className="text-[10px] font-semibold text-emerald-700">82%</span>
              </div>
              <MiniHeatmap />
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200/70 ring-1 ring-slate-200/70 sm:grid-cols-4">
            {[
              ['3', 'angles checked before analysis'],
              ['12 mo', 'activity heatmap & timeline'],
              ['1 tap', 'routine sync to your tracker'],
              ['PDF', 'doctor-ready skin report'],
            ].map(([value, label]) => (
              <div key={label} className="bg-white/90 px-5 py-6 text-center backdrop-blur">
                <p className="text-2xl font-extrabold tracking-tight text-ink-900">{value}</p>
                <p className="mt-1 text-xs font-medium leading-5 text-ink-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip">Simple by design</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-ink-900 sm:text-4xl">
            From three photos to a routine in under a minute
          </h2>
          <p className="mt-4 text-ink-500">
            No guessing, no generic advice. FaceLens looks at your skin, tells you what it sees, and gives you the next step.
          </p>
        </div>

        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent md:block" />
          {steps.map((step) => (
            <div key={step.number} className="card card-hover relative p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-violet-100 text-brand-600 ring-1 ring-brand-100">
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100">Step {step.number}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Report section */}
      <section id="report" className="relative overflow-hidden bg-ink-900 py-20 text-white lg:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_55%)]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-white/10">
              <Icon name="info" className="h-3.5 w-3.5" /> Candid, not flattering
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              A report that sounds like a dermatologist, not a horoscope.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-300">
              No “you look amazing!” filler. FaceLens gives you specific observations — acne grade,
              post-inflammatory marks, scarring risk, and a clinical impression you can act on.
            </p>
            <ul className="mt-7 space-y-3.5">
              {[
                'Acne severity graded from your three angles',
                'PIH vs PIE marks, with what to use for each',
                'Routine split into morning, evening and weekly steps',
                'Red flags that mean “see a dermatologist”',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/20">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link to={user ? '/analyze' : '/register'} className="btn-primary mt-8 px-6 py-3.5">
              Get my report <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-brand-500/20 to-violet-500/20 blur-2xl" />
            <div className="relative rounded-[28px] bg-white p-5 text-ink-900 shadow-2xl ring-1 ring-white/20 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 text-white">
                    <Icon name="sparkles" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">Your skin report</p>
                    <p className="text-[11px] text-ink-400">3 angles validated · Today</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-100">Ready</span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {reportRows.map((row) => (
                  <div key={row.label} className="rounded-2xl bg-slate-50 p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">{row.label}</p>
                    <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${row.tone}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-100 p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Morning routine</p>
                <div className="mt-2.5 space-y-2">
                  {['Gentle cleanser', 'Niacinamide 5% serum', 'Moisturizer + SPF 50'].map((item, index) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-ink-700">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand-50 text-[11px] font-bold text-brand-600">
                        {index + 1}
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip">Everything in one place</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-ink-900 sm:text-4xl">
            One calm app for the whole journey
          </h2>
          <p className="mt-4 text-ink-500">
            Analysis is only the start. FaceLens pairs every insight with the habit that actually moves your skin forward.
          </p>
        </div>

        <div className="stagger mt-14 grid gap-5 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="card card-hover group p-6 sm:p-7">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.accent} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}>
                <Icon name={feature.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-ink-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-700 px-6 py-14 text-center text-white shadow-glow sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(255,255,255,0.15),transparent_45%)]" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">
              <Icon name="heart" className="h-3.5 w-3.5" /> Kind, practical, and private
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Start seeing your skin clearly
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
              FaceLens never rates attractiveness. It focuses on skin health, grooming, and habits — and
              always points you to a licensed dermatologist for anything medical.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to={user ? '/dashboard' : '/register'} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50 active:scale-[0.98]">
                {user ? 'Open dashboard' : 'Create your tracker'} <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              {!user && (
                <Link to="/login" className="inline-flex items-center justify-center rounded-xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/20">
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      </main>

      <footer className="border-t border-slate-200/80 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
          <Logo />
          <p className="text-center text-xs text-ink-400 sm:text-left">
            FaceLens · General wellness analysis, not medical advice.
          </p>
          <div className="flex items-center gap-5 text-xs font-semibold text-ink-500">
            <Link to="/login" className="transition hover:text-ink-900">Sign in</Link>
            <Link to="/register" className="transition hover:text-ink-900">Create account</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
