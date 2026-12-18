import { ArrowUpRight, Crown } from 'lucide-react'
import { leadership } from '../../data/recognition'
import { Section } from '../ui/Section'
import { Reveal } from '../ui/Reveal'
import { Spotlight } from '../ui/Spotlight'
import { Img } from '../ui/Img'

export function Leadership() {
  return (
    <Section
      id="leadership"
      eyebrow="Leadership & extracurriculars"
      title={
        <>
          Leading people, <span className="serif-accent">running events</span>, shipping on the day.
        </>
      }
      intro="I enjoy the part of leadership that sits close to operations: planning a format, co-ordinating a team, and making sure everything works when people arrive."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {leadership.map((l, i) => (
          <Reveal key={l.id} delay={i * 0.05}>
            <Spotlight className="card card-hover h-full overflow-hidden">
              <div className="relative z-[1] flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  {l.logo ? (
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/95 p-1">
                      <Img src={l.logo} alt="" className="h-full w-full object-contain" />
                    </span>
                  ) : (
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                      <Crown className="h-5 w-5" />
                    </span>
                  )}
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-zinc-50">{l.role}</p>
                    <p className="font-mono text-[11px] text-zinc-500">{l.period}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium text-accent-soft">{l.org}</p>
                <p className="mt-1 text-sm text-zinc-500">{l.context}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                  {l.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-300" />
                      {p}
                    </li>
                  ))}
                </ul>
                {l.project && (
                  <a href={`#/project/${l.project}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-zinc-200 transition hover:text-white">
                    View the project <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>

    </Section>
  )
}
