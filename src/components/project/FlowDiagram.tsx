import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, RotateCcw } from 'lucide-react'
import type { Diagram } from '../../data/types'

/** Lane-based architecture / workflow diagram rendered with HTML so it stays responsive and accessible. */
export function FlowDiagram({ diagram, accent }: { diagram: Diagram; accent: string }) {
  return (
    <figure className="rounded-2xl border border-white/[0.07] bg-ink-950/60 p-4 sm:p-5">
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-zinc-100">{diagram.title}</span>
        {diagram.caption && <span className="text-xs text-zinc-500">{diagram.caption}</span>}
      </figcaption>
      <div className="space-y-2.5">
        {diagram.lanes.map((lane, li) => (
          <motion.div
            key={lane.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: li * 0.08, duration: 0.5 }}
            className="grid gap-2 sm:grid-cols-[120px_1fr] sm:items-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{lane.name}</p>
            <ol className="flex flex-wrap items-stretch gap-1.5">
              {lane.steps.map((s, si) => (
                <li key={s.label} className="flex items-center gap-1.5">
                  <span
                    className="rounded-lg border px-3 py-2 text-[13px] leading-tight"
                    style={{ borderColor: `${accent}30`, background: `linear-gradient(180deg, ${accent}12, transparent)` }}
                  >
                    <span className="block text-zinc-100">{s.label}</span>
                    {s.note && <span className="block text-[11px] text-zinc-500">{s.note}</span>}
                  </span>
                  {lane.flow && si < lane.steps.length - 1 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </motion.div>
        ))}
      </div>
      {diagram.loopNote && (
        <p className="mt-4 flex items-start gap-2 border-t border-white/[0.06] pt-3 text-xs text-zinc-400">
          <RotateCcw className="tone mt-0.5 h-3.5 w-3.5 shrink-0" style={{ '--tone': accent } as CSSProperties} />
          {diagram.loopNote}
        </p>
      )}
    </figure>
  )
}
