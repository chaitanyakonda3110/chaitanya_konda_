import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="container-x flex flex-col items-start justify-between gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.fullName}. Built with React, Tailwind CSS & Framer Motion.
        </p>
        <p className="font-mono">Bengaluru · IN</p>
      </div>
    </footer>
  )
}
