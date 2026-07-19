import { Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img src="/logo.png" alt="Tight Lines Insurance Agency" className="h-12 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-600">
              Independent insurance agency on Florida’s Treasure Coast. Personal lines in FL, IN, IL and MI.
              Commercial insurance in all 50 states.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest text-ink-900">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm font-semibold text-ink-600">
              <li>
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-3 transition-colors duration-200 hover:text-brand-600"
                >
                  <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 transition-colors duration-200 hover:text-brand-600"
                >
                  <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                {contact.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest text-ink-900">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold text-ink-600">
              {[
                ['#commercial', 'Commercial'],
                ['#personal', 'Personal'],
                ['#carriers', 'Our Carriers'],
                ['#service-area', 'Where We Write'],
                ['#team', 'Our Team'],
                ['#quote', 'Get a Quote'],
                ['#faq', 'FAQ'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="transition-colors duration-200 hover:text-brand-600">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/80 pt-6 text-sm text-ink-400">
          <p>© {new Date().getFullYear()} Tight Lines Insurance Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
