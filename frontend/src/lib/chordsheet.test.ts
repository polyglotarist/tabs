import { describe, expect, it } from 'vitest'
import { firstLyric, parseSheet, prefersFlats, uniqueChords } from './chordsheet'

describe('parseSheet', () => {
  it('splits a line into chord/lyric segments', () => {
    const [line] = parseSheet('[G]I want to [Em7]give')
    expect(line).toEqual({
      kind: 'line',
      hasLyrics: true,
      segments: [
        { chord: 'G', text: 'I want to ' },
        { chord: 'Em7', text: 'give' },
      ],
    })
  })

  it('keeps lyrics that come before the first chord', () => {
    const [line] = parseSheet('A[G]mazing grace')
    expect(line.kind === 'line' && line.segments).toEqual([
      { chord: null, text: 'A' },
      { chord: 'G', text: 'mazing grace' },
    ])
  })

  it('recognises section labels and blank lines', () => {
    const lines = parseSheet('[Verse 1]\n\nChorus:\n[Am]x')
    expect(lines.map((l) => l.kind)).toEqual(['section', 'blank', 'section', 'line'])
    expect(lines[0]).toEqual({ kind: 'section', label: 'Verse 1' })
  })

  it('marks chord-only lines as having no lyrics', () => {
    const [line] = parseSheet('[Am] [C] [D]')
    expect(line.kind === 'line' && line.hasLyrics).toBe(false)
  })

  it('handles empty bodies and Windows line endings', () => {
    expect(parseSheet(null)).toEqual([])
    expect(parseSheet('[C]a\r\n[G]b')).toHaveLength(2)
  })
})

describe('uniqueChords', () => {
  it('lists each chord once in order and skips section labels', () => {
    expect(uniqueChords('[Bridge]\n[G]a [D]b [G]c [Em]d')).toEqual(['G', 'D', 'Em'])
  })
})

describe('firstLyric', () => {
  it('returns the first lyric line without chords', () => {
    expect(firstLyric('[Intro]\n[Am] [C]\n[Am]There is a [C]house')).toBe('There is a house')
  })
})

describe('prefersFlats', () => {
  it('uses flats for flat keys only', () => {
    expect(prefersFlats('Bb')).toBe(true)
    expect(prefersFlats('Dm')).toBe(true)
    expect(prefersFlats('G')).toBe(false)
  })
})
