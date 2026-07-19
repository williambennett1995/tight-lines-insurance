import { carriers } from '../data'

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-paused overflow-hidden" aria-hidden="true">
      <div
        className="marquee-track flex w-max items-center gap-10 py-3"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {doubled.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="whitespace-nowrap text-xl font-extrabold tracking-tight text-slate-400 transition-colors duration-200 hover:text-brand-600"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function CarrierMarquee() {
  const half = Math.ceil(carriers.length / 2)

  return (
    <section id="carriers" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
              <span className="bg-gradient-to-r from-brand-600 to-cyan-500 bg-clip-text text-transparent">
                50+ carriers.
              </span>{' '}
              One quote request.
            </h2>
            <p className="mt-2 max-w-lg text-ink-600">
              We shop Progressive, National General, GEICO, The Hartford, Next, Chubb, Grundy and dozens more —
              so you never wonder if there was a better deal.
            </p>
          </div>
          <a
            href="#quote"
            className="shrink-0 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-brand-600 shadow-sm transition-colors duration-200 hover:border-brand-500"
          >
            Compare My Options
          </a>
        </div>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" aria-hidden="true" />
        <Row items={carriers.slice(0, half)} />
        <Row items={carriers.slice(half)} reverse />
      </div>

      {/* screen-reader accessible list since the marquee is aria-hidden */}
      <ul className="sr-only">
        {carriers.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  )
}
