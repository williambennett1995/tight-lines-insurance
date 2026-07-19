import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Briefcase, Check, CheckCircle2, Send, User } from 'lucide-react'
import { commercialLineOptions, contact, personalLineOptions, usStates } from '../data'

type CoverageKind = 'commercial' | 'personal'

interface FormState {
  kind: CoverageKind
  lines: string[]
  businessName: string
  industry: string
  state: string
  multiState: boolean
  currentCarrier: string
  targetDate: string
  name: string
  email: string
  phone: string
  preferred: 'phone' | 'email' | 'text'
  notes: string
}

const initial: FormState = {
  kind: 'commercial',
  lines: [],
  businessName: '',
  industry: '',
  state: 'FL',
  multiState: false,
  currentCarrier: '',
  targetDate: '',
  name: '',
  email: '',
  phone: '',
  preferred: 'phone',
  notes: '',
}

const steps = ['Coverage', 'Details', 'Contact']

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-ink-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/25'
const labelCls = 'mb-1.5 block text-sm font-bold text-ink-900'

export default function QuoteForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(initial)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setError('')
  }

  const toggleLine = (line: string) =>
    set('lines', form.lines.includes(line) ? form.lines.filter((l) => l !== line) : [...form.lines, line])

  const lineOptions = form.kind === 'commercial' ? commercialLineOptions : personalLineOptions

  const next = () => {
    if (step === 0 && form.lines.length === 0) {
      setError('Select at least one coverage type so we know what to quote.')
      return
    }
    if (step === 1 && form.kind === 'commercial' && !form.businessName.trim()) {
      setError('Please enter your business name.')
      return
    }
    setError('')
    setStep((s) => Math.min(s + 1, 2))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Name, email and phone are required so we can get back to you.')
      return
    }
    const lines = [
      `Coverage type: ${form.kind === 'commercial' ? 'Commercial' : 'Personal'}`,
      `Lines requested: ${form.lines.join(', ')}`,
      form.kind === 'commercial' ? `Business name: ${form.businessName}` : '',
      form.kind === 'commercial' && form.industry ? `Industry: ${form.industry}` : '',
      `Primary state: ${form.state}${form.multiState ? ' (operates in multiple states)' : ''}`,
      form.currentCarrier ? `Current carrier: ${form.currentCarrier}` : '',
      form.targetDate ? `Needed by: ${form.targetDate}` : '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Preferred contact: ${form.preferred}`,
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const subject = `Quote request — ${form.kind === 'commercial' ? form.businessName || 'Commercial' : form.name}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="quote" className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 sm:py-24">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" aria-hidden="true" />
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-ink-900">
            Request received — tight lines!
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Your email draft should have opened with everything filled in — just hit send. Prefer to talk? Call{' '}
            <a href={contact.phoneHref} className="font-bold text-brand-600 hover:underline">
              {contact.phone}
            </a>{' '}
            and we’ll take it from there.
          </p>
        </motion.div>
      </section>
    )
  }

  return (
    <section id="quote" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cta-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand-600">Get a Quote</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Tell us what you need protected
          </h2>
          <p className="mt-3 text-lg text-ink-600">
            Three quick steps. We shop it across 50+ carriers and come back with real options.
          </p>
        </div>

        {/* step indicator */}
        <ol className="mt-10 flex items-center justify-center gap-2 sm:gap-3" aria-label="Form progress">
          {steps.map((label, i) => (
            <li key={label} className="flex items-center gap-2 sm:gap-3">
              <span
                aria-current={i === step ? 'step' : undefined}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold transition-colors duration-200 ${
                  i < step
                    ? 'bg-emerald-500 text-white'
                    : i === step
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-200 text-ink-600'
                }`}
              >
                {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
              </span>
              <span
                className={`text-sm font-bold ${i === step ? 'text-ink-900' : 'hidden text-ink-600 sm:inline'}`}
              >
                {label}
              </span>
              {i < steps.length - 1 && <span className="h-px w-4 bg-slate-300 sm:w-8" aria-hidden="true" />}
            </li>
          ))}
        </ol>

        <form
          onSubmit={submit}
          className="mt-8 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-10"
        >
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.fieldset
                key="step0"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                <legend className="sr-only">Coverage type</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  {(
                    [
                      { kind: 'commercial', title: 'Business / Commercial', desc: 'All 50 states', Icon: Briefcase },
                      { kind: 'personal', title: 'Personal', desc: 'FL · IN · IL · MI', Icon: User },
                    ] as const
                  ).map(({ kind, title, desc, Icon }) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => {
                        set('kind', kind)
                        set('lines', [])
                      }}
                      aria-pressed={form.kind === kind}
                      className={`cursor-pointer rounded-2xl border-2 p-6 text-left transition-colors duration-200 ${
                        form.kind === kind
                          ? 'border-brand-600 bg-brand-50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <Icon
                        className={`mb-3 h-7 w-7 ${form.kind === kind ? 'text-brand-600' : 'text-ink-600'}`}
                        aria-hidden="true"
                      />
                      <p className="text-lg font-extrabold text-ink-900">{title}</p>
                      <p className="text-sm font-semibold text-ink-600">{desc}</p>
                    </button>
                  ))}
                </div>

                <p className={`${labelCls} mt-8`}>What coverage do you need? (select all that apply)</p>
                <div className="flex flex-wrap gap-2.5">
                  {lineOptions.map((line) => {
                    const active = form.lines.includes(line)
                    return (
                      <button
                        key={line}
                        type="button"
                        onClick={() => toggleLine(line)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-bold transition-colors duration-200 ${
                          active
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-slate-300 bg-white text-ink-900 hover:border-brand-500'
                        }`}
                      >
                        {line}
                      </button>
                    )
                  })}
                </div>
              </motion.fieldset>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="grid gap-5 sm:grid-cols-2"
              >
                {form.kind === 'commercial' && (
                  <>
                    <div>
                      <label htmlFor="businessName" className={labelCls}>
                        Business name *
                      </label>
                      <input
                        id="businessName"
                        className={inputCls}
                        value={form.businessName}
                        onChange={(e) => set('businessName', e.target.value)}
                        placeholder="Treasure Coast Landscaping LLC"
                      />
                    </div>
                    <div>
                      <label htmlFor="industry" className={labelCls}>
                        What does the business do?
                      </label>
                      <input
                        id="industry"
                        className={inputCls}
                        value={form.industry}
                        onChange={(e) => set('industry', e.target.value)}
                        placeholder="Landscaping, sober living home, retail…"
                      />
                    </div>
                  </>
                )}
                <div>
                  <label htmlFor="state" className={labelCls}>
                    {form.kind === 'commercial' ? 'Primary state of operation' : 'State you live in'}
                  </label>
                  <select
                    id="state"
                    className={inputCls}
                    value={form.state}
                    onChange={(e) => set('state', e.target.value)}
                  >
                    {usStates.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="currentCarrier" className={labelCls}>
                    Current carrier (if any)
                  </label>
                  <input
                    id="currentCarrier"
                    className={inputCls}
                    value={form.currentCarrier}
                    onChange={(e) => set('currentCarrier', e.target.value)}
                    placeholder="Progressive, none, not sure…"
                  />
                </div>
                <div>
                  <label htmlFor="targetDate" className={labelCls}>
                    When do you need coverage?
                  </label>
                  <input
                    id="targetDate"
                    type="date"
                    className={inputCls}
                    value={form.targetDate}
                    onChange={(e) => set('targetDate', e.target.value)}
                  />
                </div>
                {form.kind === 'commercial' && (
                  <div className="flex items-end pb-1">
                    <label className="flex cursor-pointer items-center gap-3 text-sm font-bold text-ink-900">
                      <input
                        type="checkbox"
                        checked={form.multiState}
                        onChange={(e) => set('multiState', e.target.checked)}
                        className="h-5 w-5 rounded border-slate-300 accent-brand-600"
                      />
                      We operate in more than one state
                    </label>
                  </div>
                )}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="name" className={labelCls}>
                    Your name *
                  </label>
                  <input
                    id="name"
                    autoComplete="name"
                    className={inputCls}
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="First and last name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>
                    Phone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputCls}
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    placeholder="(772) 555-0123"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className={inputCls}
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <span className={labelCls}>Preferred contact method</span>
                  <div className="flex gap-2" role="group" aria-label="Preferred contact method">
                    {(['phone', 'email', 'text'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => set('preferred', m)}
                        aria-pressed={form.preferred === m}
                        className={`flex-1 cursor-pointer rounded-xl border px-3 py-3 text-sm font-bold capitalize transition-colors duration-200 ${
                          form.preferred === m
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-slate-300 bg-white text-ink-900 hover:border-brand-500'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className={labelCls}>
                    Anything else we should know?
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    className={inputCls}
                    value={form.notes}
                    onChange={(e) => set('notes', e.target.value)}
                    placeholder="Number of vehicles, property addresses, claim history, prior non-renewal — anything that helps us quote faster."
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-ink-900 transition-colors duration-200 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 2 ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-brand-600/25 transition-colors duration-200 hover:bg-brand-700"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cta-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-cta-500/30 transition-colors duration-200 hover:bg-cta-600"
              >
                Send Quote Request
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        <p className="mt-5 text-center text-sm font-semibold text-ink-600">
          Rather talk to a person? Call{' '}
          <a href={contact.phoneHref} className="font-bold text-brand-600 hover:underline">
            {contact.phone}
          </a>{' '}
          — we answer.
        </p>
      </div>
    </section>
  )
}
