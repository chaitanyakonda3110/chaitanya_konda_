import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  id: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="container-x">
        <Reveal className="mb-12 max-w-3xl sm:mb-16">
          <p className="eyebrow mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-accent/70 to-transparent" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="h-section text-balance">
            {title}
          </h2>
          {intro && <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
