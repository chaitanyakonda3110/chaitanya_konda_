import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToId } from '../../lib/scroll'
import { asset } from '../../lib/asset'
import { profile } from '../../data/profile'
import { ThemeToggle } from '../ui/ThemeToggle'

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]
const ids = navItems.map((n) => n.id)

export function Navbar() {
  const active = useActiveSection(ids)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className={`mx-auto mt-3 flex h-12 w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between rounded-full border px-3 pl-4 transition-all duration-500 sm:mt-4 ${
          scrolled ? 'border-white/10 bg-ink-900/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl light:shadow-[0_8px_30px_-14px_rgba(16,24,40,0.18)]' : 'border-transparent bg-transparent'
        }`}
      >
        <button onClick={() => go('top')} className="group flex items-center gap-2.5" aria-label="Back to top">
          <img src={asset('assets/profile/avatar.webp')} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover ring-1 ring-white/15 transition group-hover:ring-accent/60" />
          <span className="hidden whitespace-nowrap text-sm font-medium tracking-tight text-zinc-200 sm:block lg:hidden xl:block">{profile.shortName}</span>
        </button>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${active === n.id ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
              >
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{n.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={asset(profile.resume)} download className="hidden items-center gap-1.5 rounded-full bg-zinc-100 px-3.5 py-1.5 text-[13px] font-medium text-ink-950 transition hover:bg-white sm:inline-flex">
            <Download className="h-3.5 w-3.5" /> Resume
          </a>
          <button onClick={() => setOpen((o) => !o)} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-200 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 top-[4.25rem] z-50 rounded-3xl border border-white/10 bg-ink-900/95 p-3 backdrop-blur-xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <button onClick={() => go(n.id)} className={`w-full rounded-2xl px-4 py-3 text-left text-sm ${active === n.id ? 'bg-white/[0.07] text-white' : 'text-zinc-300'}`}>
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
            <a href={asset(profile.resume)} download className="btn-primary mt-3 w-full">
              <Download className="h-4 w-4" /> Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
