import type { Difficulty } from '../api/types'

const styles: Record<Difficulty, string> = {
  Beginner: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Intermediate: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  Advanced: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
}

export function DifficultyBadge({ level }: { level: Difficulty | null }) {
  if (!level) return null
  return <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${styles[level]}`}>{level}</span>
}

export function KeyBadge({ k, label = 'Key' }: { k: string; label?: string }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 rounded-md border border-chord/30 bg-chord-soft px-2 py-0.5 text-xs">
      <span className="text-muted">{label}</span>
      <span className="font-mono font-bold text-chord">{k}</span>
    </span>
  )
}
