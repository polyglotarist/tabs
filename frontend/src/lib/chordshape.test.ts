import { describe, expect, it } from 'vitest'
import { parseFingering } from './chordshape'

describe('parseFingering', () => {
  it('reads muted, open and fretted strings', () => {
    const f = parseFingering('x32010', '032010')
    expect(f.frets).toEqual([null, 3, 2, 0, 1, 0])
    expect(f.fingers).toEqual([null, 3, 2, null, 1, null])
    expect(f.baseFret).toBe(1)
    expect(f.barre).toBeNull()
  })

  it('detects a barre held by one finger', () => {
    expect(parseFingering('133211', '134211').barre).toEqual({ fret: 1, from: 0, to: 5, finger: 1 })
  })

  it('moves the window up the neck for high chords', () => {
    expect(parseFingering('x,7,9,9,9,7').baseFret).toBe(7)
  })
})
