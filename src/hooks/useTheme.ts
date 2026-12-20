import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'
const KEY = 'theme'
const META = { dark: '#060708', light: '#f7f7f4' }

function current(): Theme {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark'
}

/** Theme state shared through the <html> class; index.html applies the saved choice before first paint. */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(current)

  useEffect(() => {
    const sync = () => setThemeState(current())
    window.addEventListener('themechange', sync)
    return () => window.removeEventListener('themechange', sync)
  }, [])

  const setTheme = useCallback((t: Theme) => {
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.classList.toggle('light', t === 'light')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[t])
    try {
      localStorage.setItem(KEY, t)
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
    window.dispatchEvent(new Event('themechange'))
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
  }, [])

  return { theme, setTheme }
}
