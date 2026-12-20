import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { scrollToId } from '../../lib/scroll'
import { navItems } from './Navbar'

/** Floating "Scroll" cue pinned to the bottom of the viewport. Jumps to the next section; hides at the end of the page. */
export function ScrollCue() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const onScroll = () => {
      const left = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight)
      setShow(left > window.innerHeight * 0.6)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const next = () => {
    const offset = 96
    const target = navItems.find(({ id }) => {
      const el = document.getElementById(id)
      return el && el.getBoundingClientRect().top > offset
    })
    if (target) scrollToId(target.id)
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center sm:bottom-5">
      <AnimatePresence>
      {show && (
        <motion.button
          key="cue"
          onClick={next}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-auto rounded-full border border-white/10 bg-ink-900/70 px-3.5 py-1 pl-[calc(0.875rem+0.25em)] text-[9px] uppercase tracking-[0.25em] text-zinc-500 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:text-zinc-200 light:shadow-[0_8px_24px_-12px_rgba(16,24,40,0.2)]"
          aria-label="Scroll to the next section"
        >
          Scroll
        </motion.button>
      )}
      </AnimatePresence>
    </div>
  )
}
