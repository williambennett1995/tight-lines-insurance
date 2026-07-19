import { motion } from 'framer-motion'
import { Anchor, CarFront, HeartPulse, Home, Waves } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { personalLines } from '../data'

const icons: Record<string, LucideIcon> = { Home, CarFront, Anchor, Waves, HeartPulse }
const accents = ['bg-brand-600', 'bg-cta-500', 'bg-cyan-500', 'bg-sky-500', 'bg-rose-500']

export default function PersonalLines() {
  return (
    <section id="personal" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand-600">Personal Insurance</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
          Protect the life you’ve built
        </h2>
        <p className="mt-4 text-lg text-ink-600">
          Home, auto, boat and more — written in Florida, Indiana, Illinois and Michigan by people who actually
          answer the phone.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {personalLines.map((p, i) => {
          const Icon = icons[p.icon]
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <img
                src={p.photo}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/55 to-slate-900/15"
                aria-hidden="true"
              />
              <div className="relative p-6">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg ${accents[i % accents.length]}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-extrabold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{p.description}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
