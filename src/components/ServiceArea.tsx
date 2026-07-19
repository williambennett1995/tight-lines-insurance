import { motion } from 'framer-motion'
import { Globe2, MapPin } from 'lucide-react'
import { licensedStates } from '../data'

export default function ServiceArea() {
  return (
    <section id="service-area" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-700 to-cyan-600 px-6 py-14 text-white shadow-2xl shadow-brand-600/25 sm:px-14"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              Where We Write
            </p>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Commercial insurance in{' '}
              <span className="underline decoration-cta-500 decoration-4 underline-offset-4">all 50 states</span>
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-blue-100">
              Your business shouldn’t outgrow your agency. Wherever you expand, we follow — GL, workers’ comp,
              commercial auto, property and specialty programs, placed anywhere in the U.S.
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-100">
              <MapPin className="h-4 w-4 text-cta-500" aria-hidden="true" />
              Headquartered in Stuart, FL — the heart of the Treasure Coast
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-200">Personal lines licensed in</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {licensedStates.map((s, i) => (
                <motion.div
                  key={s.abbr}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className={`rounded-2xl p-4 backdrop-blur ${
                    s.abbr === 'FL' ? 'bg-white text-brand-700' : 'border border-white/25 bg-white/10'
                  }`}
                >
                  <p className="text-2xl font-extrabold">{s.abbr}</p>
                  <p className={`text-sm font-bold ${s.abbr === 'FL' ? 'text-ink-900' : ''}`}>{s.name}</p>
                  <p className={`text-xs font-medium ${s.abbr === 'FL' ? 'text-ink-600' : 'text-blue-100'}`}>
                    {s.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
