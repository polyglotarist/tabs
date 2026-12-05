import type { ReactNode } from 'react'

/** A labelled form control with an optional hint, or the error the API returned for it. */
export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-stone-500">{hint}</span>}
      {error && (
        <span className="mt-1 block text-xs text-red-300" role="alert">
          {label} {error}
        </span>
      )}
    </label>
  )
}
