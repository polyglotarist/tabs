import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useArtist, useArtistSongs, useDeleteArtist } from '../api/hooks'
import { SignedIn } from '../components/RequireAuth'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { DifficultyBadge, KeyBadge } from '../components/DifficultyBadge'
import { Empty, ErrorState, Loading } from '../components/States'

export function ArtistPage() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const artist = useArtist(id)
  const songs = useArtistSongs(id)
  const del = useDeleteArtist()
  const [confirm, setConfirm] = useState(false)

  if (artist.isPending) return <Loading />
  if (artist.error) return <ErrorState error={artist.error} />
  const a = artist.data
  const hasSongs = (songs.data?.length ?? 0) > 0

  return (
    <>
      <Link to="/artists" className="text-sm text-muted hover:text-stone-100">
        ← All artists
      </Link>
      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <span className="grid size-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-600 text-3xl font-bold text-stone-950">
          {a.name.charAt(0)}
        </span>
        <div className="flex-1">
          <h1 className="text-4xl font-bold tracking-tight">{a.name}</h1>
          {a.bio && <p className="mt-2 max-w-2xl text-muted">{a.bio}</p>}
        </div>
        <SignedIn>
          <button className="btn btn-danger self-start sm:self-center" onClick={() => setConfirm(true)}>
            Delete artist
          </button>
        </SignedIn>
      </header>

      <h2 className="label mt-10">Songs</h2>
      {songs.isPending ? (
        <Loading />
      ) : !hasSongs ? (
        <Empty title="No songs by this artist yet">
          <SignedIn>
            <Link to="/songs/new" className="btn btn-primary">
              Add a song
            </Link>
          </SignedIn>
        </Empty>
      ) : (
        <ul className="card divide-y divide-line">
          {songs.data!.map((s) => (
            <li key={s.id}>
              <Link to={`/songs/${s.id}`} className="flex items-center gap-4 px-5 py-4 transition hover:bg-stone-800/40">
                <span className="flex-1 font-medium">{s.title}</span>
                <DifficultyBadge level={s.difficulty} />
                <KeyBadge k={s.originalKey} />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={confirm}
        title={`Delete ${a.name}?`}
        message={hasSongs ? 'This artist still has songs. Delete or move them first.' : 'This removes the artist. It can’t be undone.'}
        busy={del.isPending}
        error={del.error ? (del.error as Error & { status?: number }).status === 409 ? 'Delete this artist’s songs first.' : del.error.message : null}
        onCancel={() => {
          setConfirm(false)
          del.reset()
        }}
        onConfirm={() => del.mutate(id, { onSuccess: () => navigate('/artists', { replace: true }) })}
      />
    </>
  )
}
