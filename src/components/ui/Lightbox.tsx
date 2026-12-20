import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, ArrowLeft } from 'lucide-react'
import type { GalleryImage } from '../../data/types'
import { asset } from '../../lib/asset'

interface Props {
  images: GalleryImage[]
  index: number
  onClose: () => void
}

/** Full-screen image viewer: arrows/keys/swipe to navigate, click or button to zoom. */
export function Lightbox({ images, index: start, onClose }: Props) {
  const [i, setI] = useState(start)
  const [dir, setDir] = useState(0)
  const [zoom, setZoom] = useState(false)
  const go = useCallback(
    (d: number) => {
      setZoom(false)
      setDir(d)
      setI((x) => (x + d + images.length) % images.length)
    },
    [images.length],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation()
        onClose()
      }
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [go, onClose])

  const img = images[i]
  const many = images.length > 1

  return createPortal(
    <motion.div
      className="theme-dark fixed inset-0 z-[80] flex flex-col bg-black/[0.92] backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-zinc-400 sm:px-6">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-zinc-200 hover:border-white/30 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span className="font-mono text-xs">
            {i + 1} / {images.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setZoom((z) => !z)} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 hover:border-white/30 hover:text-white" aria-label={zoom ? 'Zoom out' : 'Zoom in'}>
            {zoom ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </button>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 hover:border-white/30 hover:text-white" aria-label="Close image viewer">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className={`relative flex-1 ${zoom ? 'overflow-auto' : 'overflow-hidden'}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={img.src}
            src={asset(img.src)}
            alt={img.alt}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            drag={many && !zoom ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1)
              else if (info.offset.x > 70) go(-1)
            }}
            onClick={() => setZoom((z) => !z)}
            className={
              zoom
                ? 'mx-auto block max-w-none cursor-zoom-out'
                : 'absolute inset-0 m-auto max-h-full max-w-full cursor-zoom-in select-none object-contain px-2 sm:px-16'
            }
            style={zoom ? { width: 'min(200%, 2400px)' } : undefined}
            draggable={false}
          />
        </AnimatePresence>
        {many && !zoom && (
          <>
            <button onClick={() => go(-1)} className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/50 text-zinc-200 hover:border-white/30 sm:grid" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/50 text-zinc-200 hover:border-white/30 sm:grid" aria-label="Next image">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
      {img.caption && <p className="mx-auto max-w-3xl px-6 py-4 text-center text-sm text-zinc-400">{img.caption}</p>}
    </motion.div>,
    document.body,
  )
}
