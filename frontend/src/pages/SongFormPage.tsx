import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ApiError } from '../api/client'
import { useArtists, useSaveArtist, useSaveSong, useSong } from '../api/hooks'
import type { Difficulty, Song, SongInput } from '../api/types'
import { ChordSheet } from '../components/ChordSheet'
import { ErrorState, Loading } from '../components/States'
import { KEYS } from '../lib/chordsheet'

const EMPTY: SongInput = {
  artistId: null,
  title: '',
  originalKey: 'G',
  capo: 0,
  tempo: null,
  difficulty: 'Beginner',
  body: '',
}

const SAMPLE = `[Verse 1]
[G]Write your [D]lyrics with [Em]chords in [C]brackets
[G]Each chord sits [D]over the [C]word it [G]starts on

[Chorus]
[C]Try the [G]preview on the [D]right`

const NEW_ARTIST = -1

export function SongFormPage() {
  const params = useParams()
  const id = params.id ? Number(params.id) : undefined
  const existing = useSong(id ?? 0)
  if (id && existing.isPending) return <Loading />
  if (id && existing.error) return <ErrorState error={existing.error} />
  return <SongForm key={id ?? 'new'} id={id} song={id ? existing.data : undefined} />
}

function SongForm({ id, song }: { id?: number; song?: Song }) {
  const navigate = useNavigate()
  const artists = useArtists()
  const save = useSaveSong(id)
  const saveArtist = useSaveArtist()
  const [form, setForm] = useState<SongInput>(() =>
    song
      ? {
          artistId: song.artistId,
          title: song.title,
          originalKey: song.originalKey,
          capo: song.capo,
          tempo: song.tempo,
          difficulty: song.difficulty,
          body: song.body ?? '',
        }
      : EMPTY,
  )
  const [newArtist, setNewArtist] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)

  // New songs default to the first artist until one is picked
  const artistId = form.artistId ?? artists.data?.[0]?.id ?? null

  const set = <K extends keyof SongInput>(k: K, v: SongInput[K]) => setForm((f) => ({ ...f, [k]: v }))
  const busy = save.isPending || saveArtist.isPending

  async function submit(e: FormEvent) {
    e.preventDefault()
    setErrors({})
    setFormError(null)
    try {
      let chosen = artistId
      if (chosen === NEW_ARTIST) {
        if (!newArtist.trim()) {
          setErrors({ artistId: 'enter the new artist’s name' })
          return
        }
        chosen = (await saveArtist.mutateAsync({ name: newArtist.trim(), bio: '' })).id
      }
      const saved = await save.mutateAsync({ ...form, artistId: chosen })
      navigate(`/songs/${saved.id}`)
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length) setErrors(err.fieldErrors)
      else setFormError(err instanceof Error ? err.message : 'Save failed')
    }
  }

  return (
    <>
      <Link to={id ? `/songs/${id}` : '/'} className="text-sm text-muted hover:text-stone-100">
        ← {id ? 'Back to song' : 'All songs'}
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{id ? `Edit “${song?.title}”` : 'New song'}</h1>

      <form onSubmit={submit} className="mt-6 grid gap-6 lg:grid-cols-2" noValidate>
        <div className="card flex flex-col gap-4 p-6">
          <Field label="Title" error={errors.title}>
            <input className="input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Song title" required />
          </Field>

          <Field label="Artist" error={errors.artistId}>
            <select
              className="input"
              value={artistId ?? ''}
              onChange={(e) => set('artistId', Number(e.target.value))}
            >
              {artists.data?.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
              <option value={NEW_ARTIST}>＋ New artist…</option>
            </select>
            {artistId === NEW_ARTIST && (
              <input
                className="input mt-2"
                placeholder="New artist name"
                value={newArtist}
                onChange={(e) => setNewArtist(e.target.value)}
                autoFocus
              />
            )}
          </Field>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Field label="Key" error={errors.originalKey}>
              <select className="input font-mono" value={form.originalKey} onChange={(e) => set('originalKey', e.target.value)}>
                {KEYS.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </Field>
            <Field label="Capo" error={errors.capo}>
              <input
                className="input"
                type="number"
                min={0}
                max={12}
                value={form.capo ?? ''}
                onChange={(e) => set('capo', e.target.value === '' ? null : Number(e.target.value))}
              />
            </Field>
            <Field label="Tempo" error={errors.tempo}>
              <input
                className="input"
                type="number"
                min={20}
                max={300}
                placeholder="bpm"
                value={form.tempo ?? ''}
                onChange={(e) => set('tempo', e.target.value === '' ? null : Number(e.target.value))}
              />
            </Field>
            <Field label="Level" error={errors.difficulty}>
              <select
                className="input"
                value={form.difficulty ?? ''}
                onChange={(e) => set('difficulty', (e.target.value || null) as Difficulty | null)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </Field>
          </div>

          <Field label="Chords & lyrics" error={errors.body} hint="Put each chord in [brackets] right before the word it starts on.">
            <textarea
              className="input min-h-72 font-mono text-sm leading-relaxed"
              value={form.body}
              onChange={(e) => set('body', e.target.value)}
              placeholder={SAMPLE}
              spellCheck={false}
            />
          </Field>

          {formError && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{formError}</p>}
          <div className="flex justify-end gap-2">
            <Link to={id ? `/songs/${id}` : '/'} className="btn">
              Cancel
            </Link>
            <button className="btn btn-primary" disabled={busy}>
              {busy ? 'Saving…' : id ? 'Save changes' : 'Create song'}
            </button>
          </div>
        </div>

        <section className="card p-6" aria-label="Preview">
          <h2 className="label">Live preview</h2>
          <div className="mt-3">
            <ChordSheet body={form.body || SAMPLE} fontSize={16} />
          </div>
        </section>
      </form>
    </>
  )
}

function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-stone-500">{hint}</span>}
      {error && (
        <span className="mt-1 block text-xs text-red-300" role="alert">
          {label} {error}
        </span>
      )}
    </label>
  )
}
