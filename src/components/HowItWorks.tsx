import { motion } from 'framer-motion'
import { ClipboardList, Search, ThumbsUp } from 'lucide-react'

const steps = [
  {
    Icon: ClipboardList,
    title: 'Tell us what you need',
    text: 'Three quick steps in our quote form — or one phone call. No jargon required.',
  },
  {
    Icon: Search,
    title: 'We shop 50+ carriers',
    text: 'We compare coverage and price across our whole market and negotiate on your behalf.',
  },
  {
    Icon: ThumbsUp,
    title: 'You pick, we handle the rest',
    text: 'Binding, certificates, renewals, claims advocacy — one agency, for as long as you need us.',
  },
]

export default function HowItWorks() {
  return (
    <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand-600">How It Works</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Easier than you think
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative text-center"
            >
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-3 text-7xl font-extrabold text-slate-100" aria-hidden="true">
                {i + 1}
              </span>
              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/25">
                  <s.Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-ink-900">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-600">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
