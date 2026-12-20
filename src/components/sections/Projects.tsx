import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import { Section } from '../ui/Section'
import { Spotlight } from '../ui/Spotlight'
import { StatusBadge } from '../ui/StatusBadge'
import { ProjectVisual } from '../project/ProjectVisual'

const MORE = ['stratify-ai', 'chay-bank']

const filters: { id: string; label: string; slugs?: string[] }[] = [
  { id: 'all', label: 'All work' },
  { id: 'ops', label: 'Operations & Analytics', slugs: ['quick-commerce-research', 'smart-inventory', 'cracktheops', 'stratify-ai'] },
  { id: 'ai', label: 'Applied AI', slugs: ['igris', 'ai-vault', 'stratify-ai'] },
  { id: 'web', label: 'Web & Event Platforms', slugs: ['cracktheops', 'data-escape-room', 'chay-bank'] },
  { id: 'eng', label: 'Engineering', slugs: ['organic-brake-pads'] },
]

export function Projects({ openProject }: { openProject: (slug: string) => void }) {
  const [filter, setFilter] = useState('all')
  const [showMore, setShowMore] = useState(false)
  const list = useMemo(() => {
    const f = filters.find((x) => x.id === filter)
    if (f?.slugs) return projects.filter((p) => f.slugs!.includes(p.slug))
    return showMore ? projects : projects.filter((p) => !MORE.includes(p.slug))
  }, [filter, showMore])

  return (
    <Section
      id="projects"
      eyebrow="Projects · Case studies"
      title={
        <>
          Things I have <span className="serif-accent">researched, run and built</span>.
        </>
      }
      intro="Every project opens into a full case study: the problem, my role, the architecture, real screenshots where they exist, and an honest line between what is built and what is planned."
    >
      <div role="tablist" aria-label="Filter projects" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        <LayoutGroup id="project-filter">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`relative shrink-0 rounded-full border px-4 py-2 text-[13px] transition-colors ${filter === f.id ? 'border-transparent text-ink-950' : 'border-white/10 text-zinc-400 hover:text-zinc-100'}`}
            >
              {filter === f.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-zinc-100" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </LayoutGroup>
      </div>

      <motion.ul layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const large = filter === 'all' && i === 0
            return (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={large ? 'md:col-span-2 lg:row-span-1' : ''}
              >
                <Spotlight className="card card-hover group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                  <button onClick={() => openProject(p.slug)} className="relative z-[1] flex h-full flex-col text-left" aria-label={`View project: ${p.name}`}>
                    <div className={`relative overflow-hidden border-b border-white/[0.06] bg-ink-900 ${large ? 'h-64 sm:h-72' : 'h-52'}`}>
                      <ProjectVisual p={p} large={large} />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-850 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{p.category}</span>
                        <span className="text-[11px] text-zinc-600">{p.period.split('·')[0]}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-50">{p.name}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-400">{p.tagline}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {p.tech.slice(0, large ? 6 : 4).map((t) => (
                          <li key={t} className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-zinc-400">
                            {t}
                          </li>
                        ))}
                        {p.tech.length > (large ? 6 : 4) && <li className="px-1 text-[11px] text-zinc-600">+{p.tech.length - (large ? 6 : 4)}</li>}
                      </ul>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        <StatusBadge {...p.status} />
                        <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-zinc-300 transition group-hover:text-white">
                          View project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </Spotlight>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      {filter === 'all' && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowMore((v) => !v)}
            className="rounded-full border border-white/10 px-5 py-2 text-[13px] text-zinc-300 transition-colors hover:text-white"
          >
            {showMore ? 'Show fewer projects' : `More projects (${MORE.length})`}
          </button>
        </div>
      )}
    </Section>
  )
}
