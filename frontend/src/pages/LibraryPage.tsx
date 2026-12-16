import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { SignedIn } from '../components/RequireAuth'
import { useSongs } from '../api/hooks'
import type { Difficulty, Song } from '../api/types'
import { DifficultyBadge, KeyBadge } from '../components/DifficultyBadge'
import { Empty, ErrorState, Loading } from '../components/States'
import { firstLyric, uniqueChords } from '../lib/chordsheet'

const LEVELS: (Difficulty | 'All')[] = ['All', 'Beginner', 'Intermediate', 'Advanced']

export function LibraryPage() {
  const { data: songs, isPending, error } = useSongs()
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState<Difficulty | 'All'>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (songs ?? []).filter(
      (s) =>
        (level === 'All' || s.difficulty === level) &&
        (!q || s.title.toLowerCase().includes(q) || s.artistName.toLowerCase().includes(q)),
    )
  }, [songs, query, level])

  return (
    <>
      <section className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-chord uppercase">Songbook</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Play anything, in any key.</h1>
          <p className="mt-3 max-w-xl text-muted">
            Chord charts with diagrams and one-click transposition.
            {songs && ` ${songs.length} song${songs.length === 1 ? '' : 's'} in the library.`}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 md:w-96">
          <label className="relative">
            <span className="sr-only">Search songs or artists</span>
            <svg className="pointer-events-none absolute top-2.5 left-3 size-4 text-stone-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 3.47 9.77l3.63 3.63a.75.75 0 1 0 1.06-1.06l-3.63-3.63A5.5 5.5 0 0 0 9 3.5ZM5 9a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" clipRule="evenodd" />
            </svg>
            <input
              className="input pl-9"
              placeholder="Search songs or artists"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by difficulty">
            {LEVELS.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                aria-pressed={level === l}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  level === l ? 'border-amber-400 bg-amber-400 text-stone-950' : 'border-line text-muted hover:text-stone-100'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </section>

      {isPending ? (
        <Loading label="Loading songs…" />
      ) : error ? (
        <ErrorState error={error} />
      ) : filtered.length === 0 ? (
        <Empty title={songs.length ? 'No songs match' : 'Your songbook is empty'}>
          <SignedIn>
            <Link to="/songs/new" className="btn btn-primary">
              Add a song
            </Link>
          </SignedIn>
        </Empty>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <li key={s.id}>
              <SongCard song={s} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function SongCard({ song }: { song: Song }) {
  const chords = uniqueChords(song.body).slice(0, 6)
  return (
    <Link
      to={`/songs/${song.id}`}
      className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-amber-400/40 hover:shadow-[0_8px_30px_-12px_#fbbf2440]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold group-hover:text-amber-200">{song.title}</h2>
          <p className="truncate text-sm text-muted">{song.artistName}</p>
        </div>
        <KeyBadge k={song.originalKey} />
      </div>
      <p className="mt-4 line-clamp-2 flex-1 text-sm text-stone-400 italic">“{firstLyric(song.body) || '…'}”</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <DifficultyBadge level={song.difficulty} />
        {song.capo ? <span className="text-xs text-muted">Capo {song.capo}</span> : null}
        {song.tempo ? <span className="text-xs text-muted">{song.tempo} bpm</span> : null}
      </div>
      {chords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
          {chords.map((c) => (
            <span key={c} className="rounded bg-stone-800/80 px-1.5 py-0.5 font-mono text-xs text-chord">
              {c}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
