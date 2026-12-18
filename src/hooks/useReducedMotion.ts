import { useReducedMotion as useFmReducedMotion } from 'framer-motion'

/** Framer Motion's hook returns null during SSR / first render; normalise to boolean. */
export const useReducedMotion = () => Boolean(useFmReducedMotion())
