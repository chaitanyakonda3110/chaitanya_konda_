import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, FileBadge, MapPin } from 'lucide-react'
import { experience } from '../../data/experience'
import { Section } from '../ui/Section'
import { Reveal } from '../ui/Reveal'
import { Spotlight } from '../ui/Spotlight'
import { Lightbox } from '../ui/Lightbox'

export function Experience() {
  const [openId, setOpenId] = useState<string | null>('tcs')
  const [cert, setCert] = useState<{ src: string; alt: string } | null>(null)

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Where I have <span className="serif-accent">done the work</span>.
        </>
      }
      intro="Production support and reliability at enterprise scale, followed by internships in marketplace operations and business development. Open a role for its responsibilities, contributions and tools."
    >
      <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent/50 before:via-white/10 before:to-transparent sm:before:left-[19px]">
        {experience.map((e, i) => {
          const open = openId === e.id
          return (
            <li key={e.id} className="relative pl-11 sm:pl-14">
              <span className={`absolute left-[9px] top-7 h-3.5 w-3.5 rounded-full border-2 sm:left-[13px] ${open ? 'border-accent bg-accent/30' : 'border-zinc-600 bg-ink-950'} transition-colors`} />
              <Reveal delay={i * 0.05}>
                <Spotlight className={`card card-hover overflow-hidden ${open ? 'border-white/[0.14]' : ''}`}>
                  <button
                    onClick={() => setOpenId(open ? null : e.id)}
                    aria-expanded={open}
                    aria-controls={`exp-${e.id}`}
                    className="relative z-[1] flex w-full flex-col gap-3 p-5 text-left sm:flex-row sm:items-start sm:justify-between sm:p-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${e.type === 'Full-time' ? 'bg-accent/15 text-accent-soft' : 'bg-white/[0.06] text-zinc-400'}`}>{e.type}</span>
                        <span className="font-mono text-xs text-zinc-500">{e.period}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-50 sm:text-xl">{e.org}</h3>
                      <p className="text-sm text-zinc-300">{e.role}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                        <MapPin className="h-3 w-3" /> {e.location}
                      </p>
                    </div>
                    <span className="flex items-center gap-2 self-start text-xs text-zinc-500">
                      {open ? 'Collapse' : 'Details'}
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`exp-${e.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-[1] overflow-hidden"
                      >
                        <div className="border-t border-white/[0.06] px-5 pb-6 pt-5 sm:px-6">
                          <p className="max-w-3xl text-[15px] leading-relaxed text-zinc-300">{e.summary}</p>

                          {e.metrics && (
                            <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                              {e.metrics.map((m) => (
                                <div key={m.label} className="flex flex-col rounded-xl border border-white/[0.07] bg-ink-900/70 px-4 py-3">
                                  <dt className="order-2 text-[11px] text-zinc-500">{m.label}</dt>
                                  <dd className="text-xl font-semibold tracking-tight text-zinc-50">{m.value}</dd>
                                </div>
                              ))}
                            </dl>
                          )}

                          <div className="mt-6 grid gap-6 md:grid-cols-2">
                            <div>
                              <p className="eyebrow mb-3">Responsibilities</p>
                              <ul className="space-y-2 text-sm leading-relaxed text-zinc-400">
                                {e.responsibilities.map((r) => (
                                  <li key={r} className="flex gap-2.5">
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                                    {r}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            {e.contributions.length > 0 && (
                              <div>
                                <p className="eyebrow mb-3">Key contributions</p>
                                <ul className="space-y-2 text-sm leading-relaxed text-zinc-300">
                                  {e.contributions.map((r) => (
                                    <li key={r} className="flex gap-2.5">
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-teal" />
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                            <ul className="flex flex-wrap gap-1.5" aria-label="Tools and technologies">
                              {e.tools.map((t) => (
                                <li key={t} className="chip">
                                  {t}
                                </li>
                              ))}
                            </ul>
                            {e.certificate && (
                              <button onClick={() => setCert({ src: e.certificate!, alt: `${e.org} internship certificate` })} className="btn-ghost !px-4 !py-2 text-xs">
                                <FileBadge className="h-4 w-4" /> View certificate
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Spotlight>
              </Reveal>
            </li>
          )
        })}
      </ol>

      <AnimatePresence>{cert && <Lightbox images={[{ ...cert, kind: 'certificate' }]} index={0} onClose={() => setCert(null)} />}</AnimatePresence>
    </Section>
  )
}
