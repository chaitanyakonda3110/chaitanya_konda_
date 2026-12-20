import type { CSSProperties } from 'react'
import type { Project } from '../../data/types'
import { Img } from '../ui/Img'

/**
 * Card visual. Uses a real screenshot/poster when one exists; otherwise a typographic composition
 * (clearly not a screenshot) built from the project's own logo, name and stack.
 */
export function ProjectVisual({ p, large = false }: { p: Project; large?: boolean }) {
  const cover = p.cover
  const isPoster = p.coverKind === 'poster' || (!p.coverKind && cover?.includes('poster'))

  if (cover && p.coverKind === 'photo') {
    return (
      <div className="relative h-full overflow-hidden">
        <Img src={cover} alt={`${p.name}`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
      </div>
    )
  }

  if (cover && !isPoster) {
    return (
      <div className="relative h-full overflow-hidden">
        <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at 50% 0%, ${p.accent}33, transparent 60%)` }} />
        <div className="absolute inset-x-5 top-6 overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-ink-900 shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-2 sm:inset-x-8 sm:top-8">
          <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <Img src={cover} alt={`${p.name} screenshot`} className="w-full object-cover object-top" />
        </div>
      </div>
    )
  }

  if (cover && isPoster) {
    return (
      <div className="relative h-full overflow-hidden">
        <div className="absolute inset-0" style={{ background: `radial-gradient(100% 80% at 50% 0%, ${p.accent}40, transparent 65%)` }} />
        <Img src={cover} alt={`${p.name} poster`} className="absolute left-1/2 top-6 w-[58%] -translate-x-1/2 rounded-lg shadow-2xl ring-1 ring-white/10 transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-[-1deg]" />
      </div>
    )
  }

  // Typographic composition
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden p-6">
      <div className="absolute inset-0 grid-bg opacity-40 mask-radial" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full blur-3xl transition-opacity duration-700 group-hover:opacity-100" style={{ background: `${p.accent}30`, opacity: 0.7 }} />
      <div className="relative flex items-center gap-3">
        {p.icon ? (
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-ink-900/80 p-2 transition-transform duration-500 group-hover:scale-105">
            <Img src={p.icon} alt={`${p.name} logo`} className="h-full w-full object-contain" />
          </span>
        ) : (
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-ink-900/80 font-display text-2xl italic tone" style={{ '--tone': p.accent } as CSSProperties}>
            {p.name.charAt(0)}
          </span>
        )}
      </div>
      <div className="relative">
        <p className={`font-display italic leading-none tracking-tight text-zinc-100 ${large ? 'text-5xl' : 'text-[2.15rem]'}`}>{p.name.split(' ').slice(0, 2).join(' ')}</p>
        <p className="tone mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ '--tone': p.accent } as CSSProperties}>
          <span className="h-px w-5 bg-current" />
          {p.features[0]?.title}
        </p>
      </div>
    </div>
  )
}
