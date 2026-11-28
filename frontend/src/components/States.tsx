import type { ReactNode } from 'react'
import { Link } from 'react-router'

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-16 text-muted" role="status">
      <span className="size-4 animate-spin rounded-full border-2 border-stone-600 border-t-amber-400" />
      {label}
    </div>
  )
}

export function ErrorState({ error, children }: { error: unknown; children?: ReactNode }) {
  const msg = error instanceof Error ? error.message : 'Something went wrong'
  return (
    <div className="card my-10 p-8 text-center">
      <p className="text-lg font-semibold">Couldn’t load this</p>
      <p className="mt-1 text-sm text-muted">{msg}</p>
      <div className="mt-5 flex justify-center gap-2">
        {children}
        <Link to="/" className="btn">
          Back to songbook
        </Link>
      </div>
    </div>
  )
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="card my-6 flex flex-col items-center gap-3 p-10 text-center">
      <svg viewBox="0 0 48 48" className="size-12 text-stone-600" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path d="M14 8v32M20 8v32M26 8v32M32 8v32M10 16h28M10 24h28M10 32h28" />
      </svg>
      <p className="font-semibold">{title}</p>
      {children}
    </div>
  )
}
