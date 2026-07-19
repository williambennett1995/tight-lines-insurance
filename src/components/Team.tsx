import { motion } from 'framer-motion'
import { Footprints, Heart, PawPrint, Phone } from 'lucide-react'
import { contact, team } from '../data'

const factIcons = [Footprints, Heart, PawPrint]

export default function Team() {
  return (
    <section id="team" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand-600">Meet the Team</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
          The person who actually answers
        </h2>
        <p className="mt-4 text-lg text-ink-600">
          No call centers, no scripts — just a licensed agent who knows your policy and your name.
        </p>
      </div>

      <div className="mt-12 space-y-8">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="grid gap-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm lg:grid-cols-[320px_1fr]"
          >
            <div className="relative aspect-[4/5] lg:aspect-auto">
              <img
                src={member.photo}
                alt={`${member.name}, ${member.title} at Tight Lines Insurance Agency`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="inline-flex w-fit items-center rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-600">
                {member.title}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-ink-900">{member.name}</h3>
              <p className="mt-3 leading-relaxed text-ink-600">{member.bio}</p>

              <ul className="mt-6 flex flex-wrap gap-3">
                {member.facts.map((fact, j) => {
                  const Icon = factIcons[j % factIcons.length]
                  return (
                    <li
                      key={fact}
                      className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-ink-700"
                    >
                      <Icon className="h-4 w-4 text-brand-600" aria-hidden="true" />
                      {fact}
                    </li>
                  )
                })}
              </ul>

              <a
                href={contact.phoneHref}
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-brand-600/25 transition-colors duration-200 hover:bg-brand-700"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {member.name.split(' ')[0]}
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
