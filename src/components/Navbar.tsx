import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { contact } from '../data'

const links = [
  { href: '#commercial', label: 'Commercial' },
  { href: '#personal', label: 'Personal' },
  { href: '#carriers', label: 'Carriers' },
  { href: '#service-area', label: 'Where We Write' },
  { href: '#team', label: 'Our Team' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-x-3 top-3 z-50 sm:inset-x-6 sm:top-4"
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-white/60 bg-white/80 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:px-6"
        aria-label="Main"
      >
        <a href="#top" className="flex items-center">
          <img src="/logo.png" alt="Tight Lines Insurance Agency" className="h-10 w-auto" />
          <span className="sr-only">Tight Lines Insurance Agency</span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink-600 transition-colors duration-200 hover:text-brand-600"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={contact.phoneHref}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-ink-900 transition-colors duration-200 hover:text-brand-600"
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {contact.phone}
          </a>
          <a
            href="#quote"
            className="rounded-xl bg-cta-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-cta-500/30 transition-colors duration-200 hover:bg-cta-600"
          >
            Get a Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="cursor-pointer rounded-xl p-2 text-ink-900 lg:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/60 bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-ink-900 transition-colors duration-200 hover:bg-brand-50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-cta-500 px-4 py-3 text-center text-base font-bold text-white"
            >
              Get a Quote
            </a>
            <a
              href={contact.phoneHref}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-base font-bold text-ink-900"
            >
              <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {contact.phone}
            </a>
          </div>
        </div>
      )}
    </motion.header>
  )
}
