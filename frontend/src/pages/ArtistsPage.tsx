import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ApiError } from '../api/client'
import { useArtists, useSaveArtist, useSongs } from '../api/hooks'
import { Empty, ErrorState, Loading } from '../components/States'

export function ArtistsPage() {
  const artists = useArtists()
  const songs = useSongs()
  const save = useSaveArtist()
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [error, setError] = useState<string | null>(null)

  const counts = useMemo(() => {
    const m = new Map<number, number>()
    songs.data?.forEach((s) => m.set(s.artistId, (m.get(s.artistId) ?? 0) + 1))
    return m
  }, [songs.data])

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await save.mutateAsync({ name, bio })
      setName('')
      setBio('')
      setAdding(false)
    } catch (err) {
      setError(err instanceof ApiError && err.fieldErrors.name ? `Name ${err.fieldErrors.name}` : (err as Error).message)
    }
  }

  if (artists.isPending) return <Loading label="Loading artists…" />
  if (artists.error) return <ErrorState error={artists.error} />

  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-chord uppercase">Artists</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Who you play</h1>
        </div>
        {!adding && (
          <button className="btn" onClick={() => setAdding(true)}>
            ＋ Add artist
          </button>
        )}
      </div>

      {adding && (
        <form onSubmit={submit} className="card mb-6 grid grid-cols-1 gap-3 p-5 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
          <label>
            <span className="label">Name</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          </label>
          <label>
            <span className="label">Short bio</span>
            <input className="input" value={bio} onChange={(e) => setBio(e.target.value)} />
          </label>
          <div className="flex gap-2">
            <button type="button" className="btn" onClick={() => setAdding(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" disabled={save.isPending}>
              Save
            </button>
          </div>
          {error && <p className="text-sm text-red-300 sm:col-span-3">{error}</p>}
        </form>
      )}

      {artists.data.length === 0 ? (
        <Empty title="No artists yet" />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {artists.data.map((a) => {
            const n = counts.get(a.id) ?? 0
            return (
              <li key={a.id}>
                <Link to={`/artists/${a.id}`} className="card flex h-full items-start gap-4 p-5 transition hover:border-amber-400/40">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-600 text-lg font-bold text-stone-950">
                    {a.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{a.name}</span>
                    <span className="block text-xs text-muted">
                      {n} song{n === 1 ? '' : 's'}
                    </span>
                    {a.bio && <span className="mt-2 line-clamp-2 block text-sm text-stone-400">{a.bio}</span>}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
