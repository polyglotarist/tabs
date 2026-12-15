import { useDemoInfo } from '../api/hooks'
import { resetsIn } from '../lib/demo'

/** Across the top of every page on the public demo; nothing anywhere else. */
export function DemoBanner() {
  const { data } = useDemoInfo()
  if (!data?.demo) return null
  return (
    <p role="note" className="bg-amber-200 px-4 py-1.5 text-center text-xs text-stone-900 print:hidden">
      Public demo: anyone can see and change these songs, so don't enter real details.
      {data.nextResetAt && ` Resets ${resetsIn(data.nextResetAt)}.`}
    </p>
  )
}
