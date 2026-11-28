/** A parsed chord diagram: per string (low E → high e), null = muted, 0 = open. */
export interface Fingering {
  frets: (number | null)[]
  fingers: (number | null)[]
  baseFret: number
  barre: { fret: number; from: number; to: number; finger: number } | null
}

const split = (s: string) => (/[,\s-]/.test(s) ? s.split(/[,\s-]+/) : s.split(''))

export function parseFingering(frets: string, fingers?: string | null, visibleFrets = 4): Fingering {
  const f = split(frets).map((c) => (c.toLowerCase() === 'x' ? null : Number(c)))
  const fg = fingers ? split(fingers).map((c) => (c === '0' || c.toLowerCase() === 'x' ? null : Number(c))) : f.map(() => null)

  const fretted = f.filter((n): n is number => n !== null && n > 0)
  const max = fretted.length ? Math.max(...fretted) : 0
  const min = fretted.length ? Math.min(...fretted) : 0
  const baseFret = max > visibleFrets ? min : 1

  // Barre: the same finger holding two or more strings on the same fret.
  let barre: Fingering['barre'] = null
  const byFinger = new Map<number, number[]>()
  fg.forEach((finger, i) => {
    if (finger && f[i]) byFinger.set(finger, [...(byFinger.get(finger) ?? []), i])
  })
  for (const [finger, strings] of byFinger) {
    const fretsUsed = new Set(strings.map((i) => f[i]))
    if (strings.length > 1 && fretsUsed.size === 1) {
      barre = { fret: f[strings[0]]!, from: Math.min(...strings), to: Math.max(...strings), finger }
      break
    }
  }
  return { frets: f, fingers: fg, baseFret, barre }
}
