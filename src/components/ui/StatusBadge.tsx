const tones = {
  green: 'border-emerald-400/25 bg-emerald-400/[0.08] text-emerald-300',
  amber: 'border-amber-300/25 bg-amber-300/[0.08] text-amber-200',
  blue: 'border-sky-400/25 bg-sky-400/[0.08] text-sky-300',
  zinc: 'border-white/10 bg-white/[0.04] text-zinc-300',
} as const

export function StatusBadge({ label, tone }: { label: string; tone: keyof typeof tones }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${tones[tone]}`}>
      <span className="relative flex h-1.5 w-1.5">
        {tone === 'amber' && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />}
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {label}
    </span>
  )
}
