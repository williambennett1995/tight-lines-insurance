import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Briefcase, Building2, HeartHandshake, Truck, Umbrella } from 'lucide-react'

const trustChips = [
  'Independent — we work for you',
  '50+ carriers compared',
  'Commercial in all 50 states',
  'Real people, same-day answers',
]

const floatCards = [
  { Icon: Briefcase, title: 'Commercial', sub: 'All 50 states', accent: 'bg-brand-600' },
  { Icon: Umbrella, title: 'Personal', sub: 'FL · IN · IL · MI', accent: 'bg-cta-500' },
  { Icon: HeartHandshake, title: 'Sober Living Homes', sub: 'Specialty program', accent: 'bg-emerald-500' },
  { Icon: Truck, title: 'Landscaping Fleets', sub: 'Specialty program', accent: 'bg-violet-500' },
  { Icon: Building2, title: 'Commercial Real Estate', sub: 'Specialty program', accent: 'bg-sky-500' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* sunny palm-lined street backdrop, faded for legibility */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src="/photos/hero-car.jpg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-white/85 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-white via-white/85 to-white/25 lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-surface to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:pb-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-4 py-1.5 text-sm font-bold text-brand-600 shadow-sm">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            Independent agency · Treasure Coast, FL
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Insurance that works as hard as{' '}
            <span className="bg-gradient-to-r from-brand-600 to-cyan-500 bg-clip-text text-transparent">
              you do.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            One agency for your home, boat and business. We compare 50+ carriers to find the right coverage at
            the right price — and we write commercial insurance in all 50 states, including specialty risks other
            agencies won’t touch.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cta-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-cta-500/30 transition-colors duration-200 hover:bg-cta-600"
            >
              Start My Quote
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#commercial"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-4 text-base font-bold text-ink-900 shadow-sm transition-colors duration-200 hover:border-brand-500 hover:text-brand-600"
            >
              Commercial Programs
            </a>
          </div>

          <ul className="mt-9 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
            {trustChips.map((chip) => (
              <li key={chip} className="flex items-center gap-2.5 text-sm font-semibold text-ink-600">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                </span>
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* floating coverage cards */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="flex flex-col items-stretch gap-4">
            {floatCards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                style={{ marginLeft: `${[0, 44, 12, 56, 24][i]}px` }}
                className="w-fit"
              >
                <div
                  className="float-card flex items-center gap-4 rounded-2xl border border-white/70 bg-white/80 py-3.5 pl-3.5 pr-8 shadow-xl shadow-slate-900/5 backdrop-blur-xl"
                  style={{ animationDuration: `${4 + i}s`, animationDelay: `${i * 0.4}s` }}
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${c.accent}`}>
                    <c.Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-ink-900">{c.title}</span>
                    <span className="block text-xs font-semibold text-ink-400">{c.sub}</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
