import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Car,
  HardHat,
  HeartHandshake,
  Layers,
  Scale,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { specialtyPrograms } from '../data'

const icons: Record<string, LucideIcon> = {
  HeartHandshake,
  Building2,
  Truck,
  Store,
  ShieldCheck,
  HardHat,
  Scale,
  Car,
  Layers,
}

const accents = [
  'bg-emerald-500',
  'bg-sky-500',
  'bg-violet-500',
  'bg-brand-600',
  'bg-cta-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-cyan-500',
  'bg-slate-700',
]

export default function Commercial() {
  const [featured, ...rest] = specialtyPrograms

  return (
    <section id="commercial" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand-600">Commercial Insurance</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
          Coverage for businesses in all 50 states
        </h2>
        <p className="mt-4 text-lg text-ink-600">
          From main-street shops to hard-to-place specialty risks — we build the program, you run the business.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* featured sober living card spans the grid's first row */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="group relative overflow-hidden rounded-3xl shadow-xl shadow-brand-600/20 sm:col-span-2"
        >
          <img
            src={featured.photo}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-brand-700/95 via-brand-700/80 to-brand-600/40"
            aria-hidden="true"
          />
          <div className="relative p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Flagship Specialty
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">{featured.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-blue-50">{featured.description}</p>
            <a
              href="#quote"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-700 transition-colors duration-200 hover:bg-blue-50"
            >
              Quote My Facility
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.article>

        {rest.map((p, i) => {
          const Icon = icons[p.icon]
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="group relative flex min-h-72 flex-col justify-end overflow-hidden rounded-3xl shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <img
                src={p.photo}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/60 to-slate-900/25"
                aria-hidden="true"
              />
              <div className="relative p-7">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg ${accents[(i + 1) % accents.length]}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {p.featured && (
                  <span className="ml-3 inline-block rounded-full bg-white/20 px-3 py-1 align-top text-xs font-bold text-white backdrop-blur-sm">
                    Specialty
                  </span>
                )}
                <h3 className="mt-4 text-lg font-extrabold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{p.description}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
