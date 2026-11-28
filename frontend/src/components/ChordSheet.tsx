import { parseSheet } from '../lib/chordsheet'

interface Props {
  body: string | null | undefined
  fontSize?: number
  highlight?: string | null
}

/** Renders "[G]lyrics" text with each chord sitting above the syllable it falls on. */
export function ChordSheet({ body, fontSize = 18, highlight }: Props) {
  const lines = parseSheet(body)
  if (lines.length === 0) {
    return <p className="text-muted italic">No chords or lyrics yet.</p>
  }
  return (
    <div className="font-mono leading-snug" style={{ fontSize }} data-testid="chord-sheet">
      {lines.map((line, i) => {
        if (line.kind === 'blank') return <div key={i} className="h-[1.2em]" />
        if (line.kind === 'section') {
          return (
            <div key={i} className="mt-4 mb-1 font-sans text-[0.7em] font-semibold tracking-[0.2em] text-muted uppercase">
              {line.label}
            </div>
          )
        }
        const withChords = line.segments.some((seg) => seg.chord !== null)
        return (
          <div key={i} className="flex flex-wrap items-end">
            {line.segments.flatMap((seg, j) => {
              // Split lyrics into words so long lines wrap on narrow screens.
              // The first word stays under its chord; the rest get an empty chord row.
              const words = line.hasLyrics ? seg.text.split(/(?<=\s)/) : [seg.text]
              return words.map((word, w) => (
                <span key={`${j}-${w}`} className="inline-flex flex-col">
                  {w === 0 && seg.chord !== null ? (
                    <span
                      className={`pr-[0.6ch] font-bold whitespace-pre transition-colors ${
                        highlight === seg.chord ? 'text-amber-200 [text-shadow:0_0_12px_#fbbf24aa]' : 'text-chord'
                      }`}
                    >
                      {seg.chord}
                    </span>
                  ) : (
                    withChords && <span aria-hidden>&nbsp;</span>
                  )}
                  {line.hasLyrics && <span className="whitespace-pre text-stone-100">{word || ' '}</span>}
                </span>
              ))
            })}
          </div>
        )
      })}
    </div>
  )
}
