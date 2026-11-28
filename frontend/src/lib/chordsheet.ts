/** One chord with the lyric text that follows it, up to the next chord. */
export interface Segment {
  chord: string | null
  text: string
}

export type SheetLine =
  | { kind: 'blank' }
  | { kind: 'section'; label: string }
  | { kind: 'line'; segments: Segment[]; hasLyrics: boolean }

const CHORD = /\[([^\]]+)]/g
const SECTION = /^\s*\[?(intro|verse|chorus|bridge|outro|pre-chorus|solo|interlude)(\s*\d+)?\]?:?\s*$/i

/** Parses an inline chord chart ("[G]I want to [Em7]give") into lines of chord/lyric segments. */
export function parseSheet(body: string | null | undefined): SheetLine[] {
  if (!body) return []
  return body.replace(/\r\n?/g, '\n').split('\n').map(parseLine)
}

function parseLine(raw: string): SheetLine {
  if (raw.trim() === '') return { kind: 'blank' }
  const section = raw.match(SECTION)
  if (section) return { kind: 'section', label: raw.replace(/[[\]:]/g, '').trim() }

  const segments: Segment[] = []
  let last = 0
  let chord: string | null = null
  for (const m of raw.matchAll(CHORD)) {
    const text = raw.slice(last, m.index)
    if (chord !== null || text !== '') segments.push({ chord, text })
    chord = m[1].trim()
    last = m.index + m[0].length
  }
  segments.push({ chord, text: raw.slice(last) })
  const hasLyrics = segments.some((s) => s.text.trim() !== '')
  return { kind: 'line', segments, hasLyrics }
}

/** Unique chord names in order of first appearance. */
export function uniqueChords(body: string | null | undefined): string[] {
  if (!body) return []
  const seen = new Set<string>()
  for (const m of body.matchAll(CHORD)) {
    const name = m[1].trim()
    if (/^[A-G]/.test(name) && !SECTION.test(name)) seen.add(name)
  }
  return [...seen]
}

/** First line of lyrics with chords stripped, for previews. */
export function firstLyric(body: string | null | undefined): string {
  for (const line of parseSheet(body)) {
    if (line.kind === 'line' && line.hasLyrics) {
      return line.segments.map((s) => s.text).join('').trim()
    }
  }
  return ''
}

export const KEYS = [
  'C', 'C#', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B',
  'Cm', 'C#m', 'Dm', 'Ebm', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'Bbm', 'Bm',
]

/** Prefer flat spelling for keys that are conventionally written with flats. */
export function prefersFlats(key: string): boolean {
  return /^(F|Bb|Eb|Ab|Db|Gb|Dm|Gm|Cm|Fm|Bbm|Ebm)$/.test(key)
}
