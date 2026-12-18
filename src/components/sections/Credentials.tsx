import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Trophy } from 'lucide-react'
import { achievements, certifications } from '../../data/recognition'
import type { GalleryImage } from '../../data/types'
import { Section } from '../ui/Section'
import { Reveal } from '../ui/Reveal'
import { Spotlight } from '../ui/Spotlight'
import { Img } from '../ui/Img'
import { Lightbox } from '../ui/Lightbox'

const groups = ['All', 'Operations & ERP', 'Data & Analytics', 'AI & Automation', 'Leadership'] as const

export function Credentials() {
  const [g, setG] = useState<(typeof groups)[number]>('All')
  const [idx, setIdx] = useState<number | null>(null)
  const list = useMemo(() => (g === 'All' ? certifications : certifications.filter((c) => c.group === g)), [g])
  const images: GalleryImage[] = list.map((c) => ({ src: c.image, alt: `${c.title} certificate`, caption: `${c.title} · ${c.issuer}${c.date ? ` · ${c.date}` : ''}`, kind: 'certificate' }))

  return (
    <Section
      id="credentials"
      eyebrow="Achievements & certifications"
      title={
        <>
          Recognition, <span className="serif-accent">on record</span>.
        </>
      }
      intro="Awards, milestones and certifications. Every certificate below opens to the original document."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.04}>
            <Spotlight className="card card-hover h-full p-5">
              <div className="relative z-[1]">
                {i === 0 ? <Trophy className="h-5 w-5 text-amber-300" /> : <Award className="h-5 w-5 text-accent-soft" />}
                <p className="mt-3 text-sm font-semibold leading-snug text-zinc-100">{a.title}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {a.org} · {a.date}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-400">{a.description}</p>
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-xl font-semibold tracking-tight text-zinc-50">
            Certifications <span className="ml-1 font-mono text-sm text-zinc-500">{certifications.length}</span>
          </h3>
          <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter certifications">
            {groups.map((x) => (
              <button key={x} onClick={() => setG(x)} aria-pressed={g === x} className={`chip shrink-0 transition ${g === x ? 'border-white/25 bg-white/[0.09] text-white' : 'hover:text-white'}`}>
                {x}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <motion.ul layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((c, i) => (
            <motion.li key={c.title} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
              <button onClick={() => setIdx(i)} className="card card-hover group flex h-full w-full flex-col overflow-hidden text-left" aria-label={`View certificate: ${c.title}`}>
                <span className="relative block aspect-[4/3] overflow-hidden border-b border-white/[0.06] bg-white">
                  <Img src={c.image} alt="" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="text-[13px] font-medium leading-snug text-zinc-100">{c.title}</span>
                  <span className="mt-1 text-xs text-zinc-500">{c.issuer}</span>
                  <span className="mt-auto flex items-center justify-between pt-3 text-[11px] text-zinc-600">
                    <span>{c.group}</span>
                    {c.date && <span className="font-mono">{c.date}</span>}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{idx !== null && <Lightbox images={images} index={idx} onClose={() => setIdx(null)} />}</AnimatePresence>
    </Section>
  )
}
