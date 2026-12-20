import type { CSSProperties } from 'react'
import { Cog, LineChart, Briefcase, Cpu } from 'lucide-react'
import { story } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const pillars = [
  { icon: Cog, label: 'Engineering', note: 'B.Tech Mechanical', color: '#fdba74' },
  { icon: Briefcase, label: 'Business', note: 'PGDM · Operations', color: '#f5c27a' },
  { icon: LineChart, label: 'Analytics', note: 'Python · SQL · R', color: '#6ee7d2' },
  { icon: Cpu, label: 'Technology', note: 'Mainframe → AI tools', color: '#8b9cff' },
]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About · My story"
      title={
        <>
          An engineer who learned operations <span className="serif-accent">from the inside</span> of production incidents.
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="card overflow-hidden p-6">
            <p className="eyebrow mb-5">The combination</p>
            <div className="grid grid-cols-2 gap-3">
              {pillars.map((p) => (
                <div key={p.label} className="group rounded-xl border border-white/[0.06] bg-ink-900/60 p-4 transition hover:border-white/15">
                  <p.icon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-12 tone" style={{ '--tone': p.color } as CSSProperties} />
                  <p className="mt-3 text-sm font-medium text-zinc-100">{p.label}</p>
                  <p className="text-xs text-zinc-500">{p.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-dashed border-white/10 p-4 text-center">
              <p className="text-sm text-zinc-300">
                = an operations professional who can <span className="text-accent-soft">read the data</span>,{' '}
                <span className="text-accent-teal">fix the process</span> and <span className="text-accent-amber">build the tool</span>.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="relative space-y-6 border-l border-white/[0.07] pl-6 sm:pl-10">
          {story.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.05}>
                <span className="absolute -left-[31px] top-1.5 grid h-3 w-3 place-items-center sm:-left-[47px]">
                  <span className="h-3 w-3 rounded-full border border-accent/50 bg-ink-950" />
                  <span className="absolute h-1 w-1 rounded-full bg-accent-soft" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  0{i + 1} · {s.kicker}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
