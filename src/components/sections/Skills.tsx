import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { levelLabel, skillGroups, type SkillLevel } from '../../data/skills'
import { Section } from '../ui/Section'
import { Reveal } from '../ui/Reveal'

const levelStyle: Record<SkillLevel, string> = {
  applied: 'bg-emerald-400',
  academic: 'bg-sky-400',
  exploring: 'bg-fuchsia-400',
}

export function Skills() {
  const [active, setActive] = useState<string>('all')
  const [level, setLevel] = useState<SkillLevel | 'all'>('all')
  const groups = active === 'all' ? skillGroups : skillGroups.filter((g) => g.id === active)

  return (
    <Section
      id="skills"
      eyebrow="Skills · Interactive map"
      title={
        <>
          A skill map <span className="serif-accent">with receipts</span>.
        </>
      }
      intro="No percentage bars. Each skill shows where it was used: a role, a project, a course or a certificate. The colour tells you how it was gained."
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <LayoutGroup id="skill-tabs">
            <div role="tablist" aria-label="Skill categories" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
              {[{ id: 'all', title: 'All', hue: 'rgb(var(--z-300))' }, ...skillGroups].map((g) => (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={active === g.id}
                  onClick={() => setActive(g.id)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${active === g.id ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'}`}
                >
                  {active === g.id && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: g.hue }} />
                    {g.title}
                  </span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by how the skill was gained">
            {(Object.keys(levelLabel) as SkillLevel[]).map((l) => (
              <button
                key={l}
                onClick={() => setLevel(level === l ? 'all' : l)}
                aria-pressed={level === l}
                className={`chip transition ${level === l ? 'border-white/25 bg-white/[0.08] text-white' : level === 'all' ? '' : 'opacity-50'}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${levelStyle[l]}`} /> {levelLabel[l]}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-4 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {groups.map((g) => {
            const skills = g.skills.filter((s) => level === 'all' || s.level === level)
            if (!skills.length) return null
            return (
              <motion.div
                key={g.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`card p-5 sm:p-6 ${active !== 'all' || g.id === 'ops' || g.id === 'tech' ? '' : ''}`}
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-zinc-50">
                      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: g.hue }} />
                      {g.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">{g.blurb}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-600">{String(skills.length).padStart(2, '0')}</span>
                </div>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {skills.map((s, i) => (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.025 }}
                      className="group relative rounded-xl border border-white/[0.06] bg-ink-900/60 px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-ink-800/70"
                      tabIndex={0}
                    >
                      <span className="flex items-start gap-2.5">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${levelStyle[s.level]}`} title={levelLabel[s.level]} />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-medium leading-snug text-zinc-100">{s.name}</span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-zinc-500 transition-colors group-hover:text-zinc-400 group-focus:text-zinc-400">{s.evidence}</span>
                        </span>
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </Section>
  )
}
