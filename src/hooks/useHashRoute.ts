import { useCallback, useEffect, useState } from 'react'

/**
 * Minimal hash router for deep-linkable overlays: `#/project/<slug>`.
 * Section navigation never touches the hash, so refresh on GitHub Pages always works.
 */
const parse = () => {
  const m = window.location.hash.match(/^#\/project\/([\w-]+)/)
  return m ? m[1] : null
}

export function useProjectRoute() {
  const [slug, setSlug] = useState<string | null>(parse)
  useEffect(() => {
    const onHash = () => setSlug(parse())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const open = useCallback((s: string) => {
    window.location.hash = `/project/${s}`
  }, [])
  const close = useCallback(() => {
    if (parse()) {
      history.pushState('', document.title, window.location.pathname + window.location.search)
      setSlug(null)
    }
  }, [])
  return { slug, open, close }
}
