import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme, type Theme } from '../../hooks/useTheme'

const options: { id: Theme; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <div role="radiogroup" aria-label="Colour theme" className="flex h-9 items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5">
      {options.map(({ id, label, Icon }) => {
        const on = theme === id
        return (
          <button
            key={id}
            role="radio"
            aria-checked={on}
            aria-label={`${label} mode`}
            title={`${label} mode`}
            onClick={() => setTheme(id)}
            className={`relative grid h-8 w-8 place-items-center rounded-full transition-colors ${on ? 'text-zinc-50' : 'text-zinc-500 hover:text-zinc-200'}`}
          >
            {on && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 rounded-full bg-white/[0.1] ring-1 ring-white/10"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <Icon className="relative h-4 w-4" />
          </button>
        )
      })}
    </div>
  )
}
