import { Lock } from 'lucide-react'

/** AI Vault: guided-creation example from the project README (password masked). */
export function VaultConversation() {
  const turns: { who: 'you' | 'vault'; text: string }[] = [
    { who: 'you', text: 'Can you create a new password entry?' },
    { who: 'vault', text: 'Sure. Please provide title, username and password.' },
    { who: 'you', text: 'Title is Gmail' },
    { who: 'vault', text: 'Got it. I still need username and password.' },
    { who: 'you', text: 'Username is chaitu@example.com' },
    { who: 'vault', text: 'Got it. I still need password.' },
    { who: 'you', text: 'Password is ••••••••' },
    { who: 'vault', text: 'Saved: Gmail Password (chaitu@example.com)' },
  ]
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-950/60">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 text-xs text-zinc-400">
        <Lock className="h-3.5 w-3.5 text-sky-300" /> Offline assistant · example interaction
      </div>
      <div className="space-y-2.5 p-4">
        {turns.map((t, i) => (
          <p
            key={i}
            className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
              t.who === 'you' ? 'ml-auto rounded-br-md bg-sky-400/15 text-sky-100' : 'rounded-bl-md bg-white/[0.05] text-zinc-300'
            }`}
          >
            {t.text}
          </p>
        ))}
      </div>
    </figure>
  )
}

const hypotheses = [
  ['H1', 'On-time and complete order proportions differ across the three platforms.', 'Chi-square'],
  ['H2', 'A missing essential item reduces satisfaction more than a ten-minute delay.', 'Regression'],
  ['H3a', 'Higher additional fees are associated with lower satisfaction.', 'Regression'],
  ['H3b', 'Higher fees strengthen the negative effect of delay on satisfaction.', 'Fee × delay'],
  ['H4', 'Orders from farther stores take longer and leave customers less satisfied.', 'Regression'],
  ['H5', 'Satisfaction with delivery time falls with distance from the store.', 'Distance-decay'],
  ['H6a/b', 'That fall is steeper during peak hours and in rain.', 'Interaction terms'],
  ['H7', 'Platforms differ in effective service reach.', 'Threshold comparison'],
  ['H8', 'Customers beyond the estimated reach report worse outcomes.', 'Group comparison'],
]

export function ResearchHypotheses() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07]">
      <table className="w-full text-left text-[13px]">
        <caption className="sr-only">Research hypotheses and planned tests</caption>
        <thead className="bg-white/[0.03] text-[11px] uppercase tracking-wider text-zinc-500">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-medium">#</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Alternative hypothesis</th>
            <th scope="col" className="hidden px-4 py-2.5 font-medium sm:table-cell">Planned test</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {hypotheses.map(([id, h, t]) => (
            <tr key={id}>
              <td className="px-4 py-2.5 font-mono text-accent-teal">{id}</td>
              <td className="px-4 py-2.5 text-zinc-300">
                {h}
                <span className="mt-0.5 block text-[11px] text-zinc-500 sm:hidden">{t}</span>
              </td>
              <td className="hidden px-4 py-2.5 text-zinc-500 sm:table-cell">{t}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
