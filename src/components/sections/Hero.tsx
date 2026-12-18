import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { disciplines, heroStats, profile } from '../../data/profile'
import { scrollToId } from '../../lib/scroll'
import { asset } from '../../lib/asset'
import { Img } from '../ui/Img'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease } }

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div>
          <motion.div {...rise(0.05)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1 pl-2 pr-3 text-xs text-emerald-200/90">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1 {...rise(0.12)} className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-zinc-50 sm:text-6xl lg:text-[4.6rem]">
            Konda Chaitanya
            <br />
            <span className="serif-accent pr-2 text-[1.08em] tracking-[-0.01em]">Sai Teja</span>
          </motion.h1>

          <motion.p {...rise(0.2)} className="mt-6 text-lg font-medium tracking-tight text-zinc-200 sm:text-xl">
            {profile.headline}
            <span className="text-zinc-500"> · engineering × business × technology</span>
          </motion.p>

          <motion.p {...rise(0.26)} className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400 sm:text-base">
            {profile.intro}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </span>
            <span className="hidden h-3 w-px bg-white/10 sm:block" />
            <span>{profile.positioning}</span>
          </motion.div>

          <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('about')} className="btn-primary">
              Explore portfolio <ArrowDown className="h-4 w-4" />
            </button>
            <button onClick={() => scrollToId('projects')} className="btn-ghost">
              View projects <ArrowUpRight className="h-4 w-4" />
            </button>
            <a href={asset(profile.resume)} download className="btn-ghost">
              <Download className="h-4 w-4" /> Download resume
            </a>
          </motion.div>

          <motion.dl {...rise(0.5)} className="mt-12 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label} className="flex flex-col bg-ink-900/90 px-4 py-4">
                <dt className="order-2 mt-1 text-[11px] leading-snug text-zinc-500">{s.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-zinc-50">
                  {s.value}
                  <span className="ml-0.5 text-sm font-normal text-zinc-500">{s.unit}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
        >
          {/* orbit rings */}
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-0 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2">
            <svg viewBox="0 0 400 400" className="h-full w-full opacity-70">
              <defs>
                <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#b4bfff" stopOpacity=".5" />
                  <stop offset="1" stopColor="#6ee7d2" stopOpacity=".05" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="190" fill="none" stroke="url(#ring)" strokeDasharray="2 6" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,.06)" />
              <g className={reduce ? '' : 'origin-center animate-[spin_60s_linear_infinite]'} style={{ transformOrigin: '200px 200px' }}>
                <circle cx="200" cy="10" r="3" fill="#b4bfff" />
                <circle cx="390" cy="200" r="2" fill="#6ee7d2" />
              </g>
            </svg>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-850 shadow-glow">
            <Img src={profile.portrait} alt={`Portrait of ${profile.fullName}`} loading="eager" width={900} height={1045} className="aspect-[900/1045] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 via-ink-950/50 to-transparent p-5 pt-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">Currently</p>
              <p className="mt-1 text-sm text-zinc-100">PGDM · Operations & Business Analytics</p>
              <p className="text-xs text-zinc-400">MS Ramaiah Institute of Management · 2025–27</p>
            </div>
          </div>

          {/* floating discipline chips */}
          <div className="pointer-events-none absolute -left-6 top-10 hidden flex-col gap-2 xl:flex">
            {disciplines.slice(0, 3).map((d, i) => (
              <motion.span
                key={d}
                className="chip bg-ink-900/80 backdrop-blur"
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.12, duration: 0.6, ease }}
              >
                {d}
              </motion.span>
            ))}
          </div>
          <div className="pointer-events-none absolute -right-6 bottom-28 hidden flex-col items-end gap-2 xl:flex">
            {disciplines.slice(3).map((d, i) => (
              <motion.span
                key={d}
                className="chip bg-ink-900/80 backdrop-blur"
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + i * 0.12, duration: 0.6, ease }}
              >
                {d}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollToId('about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-zinc-600 transition hover:text-zinc-300 md:flex"
        aria-label="Scroll to About"
      >
        Scroll
        <span className="h-8 w-px overflow-hidden bg-white/10">
          <span className="block h-1/2 w-full animate-scrollcue bg-gradient-to-b from-transparent via-zinc-300 to-transparent" />
        </span>
      </button>
    </section>
  )
}
