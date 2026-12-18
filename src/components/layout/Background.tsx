/** Fixed ambient backdrop: two slow-drifting gradient fields, a faint grid and grain. Pure CSS. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink-950" />
      <div className="absolute -left-[20%] -top-[25%] h-[70vmax] w-[70vmax] animate-drift rounded-full bg-[radial-gradient(circle,rgba(110,124,255,0.16),transparent_60%)] blur-2xl" />
      <div className="absolute -bottom-[30%] -right-[20%] h-[65vmax] w-[65vmax] animate-drift-slow rounded-full bg-[radial-gradient(circle,rgba(70,200,180,0.10),transparent_60%)] blur-2xl" />
      <div className="grid-bg mask-radial absolute inset-0 opacity-60" />
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
