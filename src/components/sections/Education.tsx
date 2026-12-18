import { GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import { Section } from '../ui/Section'
import { Reveal } from '../ui/Reveal'

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education · Academic journey"
      title={
        <>
          Engineering first, <span className="serif-accent">management next</span>.
        </>
      }
    >
      <div className="relative">
        <div aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-accent-amber/60 via-white/10 to-transparent md:left-1/2" />
        <ol className="space-y-12">
          {education.map((e, i) => (
            <li key={e.id} className="relative grid gap-6 pl-14 md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="absolute left-2.5 top-1 grid h-[19px] w-[19px] place-items-center rounded-full border border-accent-amber/50 bg-ink-950 md:left-1/2 md:-translate-x-1/2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-amber" />
              </span>

              <Reveal className={`md:text-right ${i % 2 ? 'md:order-2 md:text-left' : ''}`}>
                <p className="font-mono text-xs text-zinc-500">{e.period}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">{e.degree}</h3>
                <p className="text-zinc-300">{e.field}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {e.institution} · {e.place}
                </p>
                <div className={`mt-5 inline-flex items-baseline gap-2 rounded-xl border border-white/[0.08] bg-ink-850/60 px-4 py-3 ${i % 2 ? '' : 'md:flex-row-reverse'}`}>
                  <span className="text-3xl font-semibold tracking-tight text-zinc-50">{e.score}</span>
                  <span className="text-xs text-zinc-500">{e.scoreNote}</span>
                </div>
              </Reveal>

              <Reveal delay={0.1} className={i % 2 ? 'md:order-1' : ''}>
                <div className="card space-y-6 p-5 sm:p-6">
                  {e.coursework && (
                    <div>
                      <p className="eyebrow mb-3 flex items-center gap-2">
                        <GraduationCap className="h-3.5 w-3.5" /> Relevant coursework
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {e.coursework.map((c) => (
                          <li key={c} className="chip">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {e.projects && (
                    <div>
                      <p className="eyebrow mb-3 flex items-center gap-2">
                        <GraduationCap className="h-3.5 w-3.5" /> Academic projects
                      </p>
                      <ul className="space-y-3">
                        {e.projects.map((p) => (
                          <li key={p.title} className="rounded-xl border border-white/[0.06] bg-ink-900/50 p-3.5">
                            <p className="text-sm font-medium text-zinc-100">{p.title}</p>
                            <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{p.detail}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
