import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useChordShapes, useDeleteSong, useSong, useTranspose } from '../api/hooks'
import { SignedIn } from '../components/RequireAuth'
import { ChordDiagram } from '../components/ChordDiagram'
import { ChordSheet } from '../components/ChordSheet'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { DifficultyBadge, KeyBadge } from '../components/DifficultyBadge'
import { ErrorState, Loading } from '../components/States'
import { prefersFlats, uniqueChords } from '../lib/chordsheet'

// 12 semitones = same key, so keep the offset in -5..+6 like a key wheel
const wrap = (n: number) => ((((n + 5) % 12) + 12) % 12) - 5

export function SongPage() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const { data: song, isPending, error } = useSong(id)

  const [semitones, setSemitones] = useState(0)
  const [flats, setFlats] = useState<boolean | null>(null)
  const [fontSize, setFontSize] = useState(() => Number(localStorage.getItem('tabs.fontSize')) || 18)
  const [scrolling, setScrolling] = useState(false)
  const [speed, setSpeed] = useState(2)
  const [hovered, setHovered] = useState<string | null>(null)
  const [confirm, setConfirm] = useState(false)
  const del = useDeleteSong()

  const useFlats = flats ?? (song ? prefersFlats(song.originalKey) : false)
  const changed = semitones !== 0 || useFlats !== (song ? prefersFlats(song.originalKey) : false)
  const transposed = useTranspose(id, semitones, useFlats, !!song && changed)
  const body = changed ? transposed.data?.transposedBody : song?.body
  const currentKey = changed ? transposed.data?.newKey : song?.originalKey
  const chordNames = uniqueChords(body)
  const shapes = useChordShapes(chordNames)

  useEffect(() => localStorage.setItem('tabs.fontSize', String(fontSize)), [fontSize])
  useAutoScroll(scrolling, speed, () => setScrolling(false))

  if (isPending) return <Loading label="Loading song…" />
  if (error) return <ErrorState error={error} />

  const shapeFor = (name: string) => shapes.data?.find((s) => s.name === name)

  return (
    <article>
      <Link to="/" className="text-sm text-muted hover:text-stone-100">
        ← All songs
      </Link>

      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{song.title}</h1>
          <Link to={`/artists/${song.artistId}`} className="mt-1 inline-block text-lg text-muted hover:text-amber-200">
            {song.artistName}
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <KeyBadge k={song.originalKey} label="Original" />
            <DifficultyBadge level={song.difficulty} />
            {song.capo ? <span className="text-sm text-muted">Capo {song.capo}</span> : null}
            {song.tempo ? <span className="text-sm text-muted">· {song.tempo} bpm</span> : null}
          </div>
        </div>
        <div className="flex gap-2 print:hidden">
          <SignedIn>
            <Link to={`/songs/${id}/edit`} className="btn">
              Edit
            </Link>
            <button className="btn btn-danger" onClick={() => setConfirm(true)}>
              Delete
            </button>
          </SignedIn>
        </div>
      </header>

      {/* Toolbar */}
      <div className="card sticky top-16 z-10 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 print:hidden">
        <div className="flex flex-wrap items-center gap-2" aria-label="Transpose">
          <span className="label mb-0">Transpose</span>
          <button className="btn btn-icon" aria-label="Down a semitone" onClick={() => setSemitones((s) => wrap(s - 1))}>
            −
          </button>
          <output className="w-10 text-center font-mono text-sm" aria-live="polite" aria-label="Semitones">
            {semitones > 0 ? `+${semitones}` : semitones}
          </output>
          <button className="btn btn-icon" aria-label="Up a semitone" onClick={() => setSemitones((s) => wrap(s + 1))}>
            +
          </button>
          <span className="ml-1 inline-flex min-w-16 items-baseline gap-1.5 text-sm">
            <span className="text-muted">Key</span>
            <span className={`font-mono text-lg font-bold text-chord ${transposed.isFetching ? 'opacity-50' : ''}`} data-testid="current-key">
              {currentKey ?? '…'}
            </span>
          </span>
          {semitones !== 0 && (
            <button className="text-xs text-muted underline-offset-2 hover:underline" onClick={() => setSemitones(0)}>
              reset
            </button>
          )}
        </div>

        <div className="flex rounded-lg border border-line p-0.5 text-sm" role="group" aria-label="Accidentals">
          {[false, true].map((f) => (
            <button
              key={String(f)}
              onClick={() => setFlats(f)}
              aria-pressed={useFlats === f}
              className={`rounded-md px-2.5 py-1 font-mono ${useFlats === f ? 'bg-stone-700 text-stone-50' : 'text-muted'}`}
            >
              {f ? '♭ flats' : '♯ sharps'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="label mb-0">Text</span>
          <button className="btn btn-icon text-xs" aria-label="Smaller text" onClick={() => setFontSize((s) => Math.max(12, s - 2))}>
            A−
          </button>
          <button className="btn btn-icon" aria-label="Larger text" onClick={() => setFontSize((s) => Math.min(32, s + 2))}>
            A+
          </button>
        </div>

        <div className="flex items-center gap-2 sm:ml-auto">
          <button className={`btn ${scrolling ? 'btn-primary' : ''}`} onClick={() => setScrolling((s) => !s)}>
            {scrolling ? '❚❚ Pause' : '▶ Auto-scroll'}
          </button>
          <input
            type="range"
            min={1}
            max={6}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label="Scroll speed"
            className="w-20 accent-amber-400"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section className="card min-w-0 overflow-x-auto p-5 sm:p-8" aria-label="Chord chart">
          {changed && transposed.isError ? (
            <p className="text-red-300">Couldn’t transpose: {(transposed.error as Error).message}</p>
          ) : (
            <ChordSheet body={body} fontSize={fontSize} highlight={hovered} />
          )}
        </section>

        <aside className="card h-fit p-5 lg:sticky lg:top-36" aria-label="Chord diagrams">
          <h2 className="label">Chords in this song</h2>
          {chordNames.length === 0 ? (
            <p className="text-sm text-muted">No chords.</p>
          ) : (
            <div className="mt-2 grid grid-cols-3 justify-items-center gap-x-2 gap-y-5 sm:grid-cols-4 lg:grid-cols-2">
              {chordNames.map((name) => {
                const s = shapeFor(name)
                return (
                  <div key={name} onMouseEnter={() => setHovered(name)} onMouseLeave={() => setHovered(null)}>
                    <ChordDiagram name={name} frets={s?.frets} fingers={s?.fingers} size={104} />
                  </div>
                )
              })}
            </div>
          )}
        </aside>
      </div>

      <ConfirmDialog
        open={confirm}
        title={`Delete “${song.title}”?`}
        message="This removes the song and its chord chart. It can’t be undone."
        busy={del.isPending}
        error={del.error?.message}
        onCancel={() => setConfirm(false)}
        onConfirm={() => del.mutate(id, { onSuccess: () => navigate('/', { replace: true }) })}
      />
    </article>
  )
}

/** Smoothly scrolls the window while `on`; stops at the bottom. */
function useAutoScroll(on: boolean, speed: number, onEnd: () => void) {
  const endRef = useRef(onEnd)
  useEffect(() => {
    endRef.current = onEnd
  })
  useEffect(() => {
    if (!on) return
    let frame = 0
    let last = performance.now()
    let carry = 0
    const step = (now: number) => {
      carry += ((now - last) / 1000) * speed * 12
      last = now
      const px = Math.floor(carry)
      if (px > 0) {
        carry -= px
        window.scrollBy(0, px)
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        endRef.current()
        return
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [on, speed])
}
