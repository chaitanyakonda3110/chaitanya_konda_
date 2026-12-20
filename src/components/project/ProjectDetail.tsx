import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, CircleDashed, ExternalLink, FileText, Maximize2, Timer } from 'lucide-react'
import type { Project, Status } from '../../data/types'
import { projects } from '../../data/projects'
import { Modal } from '../ui/Modal'
import { Lightbox } from '../ui/Lightbox'
import { Img } from '../ui/Img'
import { StatusBadge } from '../ui/StatusBadge'
import { GithubIcon } from '../ui/BrandIcons'
import { FlowDiagram } from './FlowDiagram'
import { ResearchHypotheses, VaultConversation } from './Extras'

const statusMeta: Record<Status, { label: string; icon: typeof CheckCircle2; cls: string }> = {
  built: { label: 'Built', icon: CheckCircle2, cls: 'text-emerald-300 border-emerald-400/20 bg-emerald-400/[0.06]' },
  'in-progress': { label: 'In progress', icon: Timer, cls: 'text-amber-200 border-amber-300/20 bg-amber-300/[0.06]' },
  planned: { label: 'Planned / deferred', icon: CircleDashed, cls: 'text-zinc-300 border-white/10 bg-white/[0.03]' },
}

function Block({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6">
      <h4 id={id} className="eyebrow mb-3">
        {title}
      </h4>
      {children}
    </section>
  )
}

function Gallery({ p }: { p: Project }) {
  const [idx, setIdx] = useState<number | null>(null)
  const imgs = p.gallery
  if (!imgs.length) return null
  const [first, ...rest] = imgs
  return (
    <>
      <div className="grid gap-3">
        <button onClick={() => setIdx(0)} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-950 text-left" aria-label={`Open image: ${first.alt}`}>
          {first.kind === 'desktop' && (
            <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
              <span className="ml-3 truncate font-mono text-[10px] text-zinc-500">{first.alt}</span>
            </div>
          )}
          <Img src={first.src} alt={first.alt} className={`w-full ${first.kind === 'poster' ? 'mx-auto max-h-[520px] w-auto' : ''} transition-transform duration-700 group-hover:scale-[1.015]`} />
          <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center theme-dark rounded-full bg-black/60 text-zinc-200 opacity-0 transition group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>
        {first.caption && <p className="-mt-1 text-xs text-zinc-500">{first.caption}</p>}
        {rest.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {rest.map((g, i) => (
              <figure key={g.src}>
                <button onClick={() => setIdx(i + 1)} className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-ink-950" aria-label={`Open image: ${g.alt}`}>
                  <Img src={g.src} alt={g.alt} className={`h-full w-full ${g.kind === 'poster' ? 'object-contain' : 'object-cover object-top'} transition-transform duration-500 group-hover:scale-105`} />
                </button>
                {g.caption && <figcaption className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-zinc-500">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
      </div>
      <AnimatePresence>{idx !== null && <Lightbox images={imgs} index={idx} onClose={() => setIdx(null)} />}</AnimatePresence>
    </>
  )
}

export function ProjectDetail({ project: p, onClose, onNavigate }: { project: Project; onClose: () => void; onNavigate: (slug: string) => void }) {
  const i = projects.findIndex((x) => x.slug === p.slug)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const tid = `project-${p.slug}-title`
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    top.current?.closest('.overflow-y-auto')?.scrollTo({ top: 0 })
  }, [p.slug])

  return (
    <Modal
      onClose={onClose}
      labelledBy={tid}
      size="xl"
      accent={p.accent}
      footer={
        <nav aria-label="Project navigation" className="flex items-center gap-2 px-3 py-2.5 sm:px-5">
          <button onClick={onClose} className="btn btn-ghost shrink-0 !px-3.5 !py-2 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="ml-auto flex min-w-0 items-center gap-2">
            <button onClick={() => onNavigate(prev.slug)} className="group flex min-w-0 items-center gap-2 rounded-full px-3 py-2 text-left transition hover:bg-white/[0.05]" aria-label={`Previous project: ${prev.name}`}>
              <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-zinc-200" />
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Previous</span>
                <span className="hidden max-w-[220px] truncate text-sm text-zinc-200 md:block">{prev.name}</span>
              </span>
            </button>
            <span className="h-6 w-px bg-white/10" />
            <button onClick={() => onNavigate(next.slug)} className="group flex min-w-0 items-center gap-2 rounded-full px-3 py-2 text-right transition hover:bg-white/[0.05]" aria-label={`Next project: ${next.name}`}>
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Next</span>
                <span className="hidden max-w-[220px] truncate text-sm text-zinc-200 md:block">{next.name}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-zinc-200" />
            </button>
          </div>
        </nav>
      }
    >
      <div ref={top} />
      <AnimatePresence mode="wait">
        <motion.article key={p.slug} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          {/* Header */}
          <header className="relative overflow-hidden border-b border-white/[0.06] px-6 pb-8 pt-8 sm:px-10 sm:pt-10">
            <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(80% 120% at 0% 0%, ${p.accent}22, transparent 60%)` }} />
            <div className="relative flex flex-col gap-5 pr-10 sm:flex-row sm:items-start">
              {p.icon && (
                <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-ink-850 p-2">
                  <Img src={p.icon} alt="" className="h-full w-full object-contain" loading="eager" />
                </span>
              )}
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  {p.category} · {p.period}
                </p>
                <h3 id={tid} className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                  {p.name}
                </h3>
                <p className="mt-2 max-w-3xl text-base text-zinc-300 sm:text-lg">{p.tagline}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <StatusBadge {...p.status} />
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-200 transition hover:border-white/25">
                      {l.kind === 'github' ? <GithubIcon className="h-3.5 w-3.5" /> : l.kind === 'live' ? <ExternalLink className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </header>

          <div className="grid gap-10 px-6 py-8 sm:px-10 lg:grid-cols-[1fr_280px]">
            <div className="min-w-0 space-y-10">
              <Block title="Overview">
                <p className="text-[15px] leading-relaxed text-zinc-300">{p.overview}</p>
              </Block>

              <div className="grid gap-6 md:grid-cols-2">
                <Block title="Problem">
                  <p className="text-sm leading-relaxed text-zinc-400">{p.problem}</p>
                </Block>
                <Block title="Objective">
                  <p className="text-sm leading-relaxed text-zinc-400">{p.objective}</p>
                </Block>
              </div>

              {p.gallery.length > 0 && (
                <Block title={p.slug === 'organic-brake-pads' ? 'Samples & results' : 'Interface & visuals'}>
                  <Gallery p={p} />
                </Block>
              )}

              {p.slug === 'ai-vault' && (
                <Block title="How it feels to use">
                  <VaultConversation />
                </Block>
              )}

              {p.architecture && (
                <Block title={p.slug === 'quick-commerce-research' ? 'Research framework' : 'Architecture & workflow'}>
                  <FlowDiagram diagram={p.architecture} accent={p.accent} />
                </Block>
              )}

              {p.slug === 'quick-commerce-research' && (
                <Block title="Hypotheses & planned tests">
                  <ResearchHypotheses />
                </Block>
              )}

              <Block title={p.slug === 'quick-commerce-research' ? 'Methodology' : 'Key features'}>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.features.map((f) => {
                    const s = f.status ? statusMeta[f.status] : null
                    return (
                      <li key={f.title} className="rounded-xl border border-white/[0.07] bg-ink-850/50 p-4">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-zinc-100">{f.title}</p>
                          {s && (
                            <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${s.cls}`}>
                              <s.icon className="h-3 w-3" /> {s.label}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{f.detail}</p>
                      </li>
                    )
                  })}
                </ul>
              </Block>

              {p.challenges.length > 0 && (
                <Block title="Challenges & solutions">
                  <ol className="space-y-3">
                    {p.challenges.map((c, k) => (
                      <li key={k} className="grid gap-2 rounded-xl border border-white/[0.07] p-4 md:grid-cols-2 md:gap-6">
                        <p className="text-[13px] leading-relaxed text-zinc-400">
                          <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-rose-300/80">Challenge</span>
                          {c.challenge}
                        </p>
                        <p className="text-[13px] leading-relaxed text-zinc-300">
                          <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-emerald-300/80">Solution</span>
                          {c.solution}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              <Block title={p.slug === 'quick-commerce-research' ? 'Status & expected contribution' : 'Results & outcomes'}>
                <ul className="space-y-2">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                      <CheckCircle2 className="tone mt-0.5 h-4 w-4 shrink-0" style={{ '--tone': p.accent } as CSSProperties} />
                      {o}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            {/* Side panel */}
            <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 p-5">
                <p className="eyebrow mb-3">My role</p>
                <ul className="space-y-2 text-[13px] leading-relaxed text-zinc-300">
                  {p.role.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-ink-850/50 p-5">
                <p className="eyebrow mb-3">Technologies & tools</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

        </motion.article>
      </AnimatePresence>
    </Modal>
  )
}
