import { useCallback, type HTMLAttributes, type PointerEvent } from 'react'

/** Card wrapper with a pointer-tracking glow border (see .spotlight in index.css). */
export function Spotlight({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const onMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }, [])
  return (
    <div onPointerMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </div>
  )
}
