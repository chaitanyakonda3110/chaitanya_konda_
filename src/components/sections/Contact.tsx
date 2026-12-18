import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Reveal } from '../ui/Reveal'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { label: 'LinkedIn', sub: 'chaitanya-konda', href: profile.linkedin, icon: LinkedinIcon },
    { label: 'GitHub', sub: 'chaitanyakonda3110', href: profile.github, icon: GithubIcon },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900/80 px-6 py-14 sm:px-12 sm:py-20">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(139,156,255,0.18),transparent_70%)]" />
            <div aria-hidden="true" className="grid-bg mask-radial absolute inset-0 opacity-50" />
            <div className="relative mx-auto max-w-3xl text-center">
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title" className="mt-4 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
                Let’s make operations <span className="serif-accent">measurably better</span>.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-zinc-400">
                I’m looking for roles in operations, supply chain and business analytics, where an engineer’s rigour and a builder’s curiosity are useful. If you are hiring, teaching or building something similar, I’d be glad to talk.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <Mail className="h-4 w-4" /> {profile.email}
                </a>
                <button onClick={copy} className="btn-ghost" aria-live="polite">
                  {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>

              <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-white/25 hover:bg-white/[0.05]">
                    <l.icon className="h-5 w-5 text-zinc-300" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-zinc-100">{l.label}</span>
                      <span className="block truncate text-xs text-zinc-500">{l.sub}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                  </a>
                ))}
                <a href={asset(profile.resume)} download className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-white/25 hover:bg-white/[0.05]">
                  <Download className="h-5 w-5 text-zinc-300" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-zinc-100">Resume</span>
                    <span className="block truncate text-xs text-zinc-500">PDF · 2 pages</span>
                  </span>
                </a>
              </div>

              <p className="mt-8 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5" /> {profile.location}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
