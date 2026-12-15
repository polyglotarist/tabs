import { clearSession, getSession } from '../lib/session'
import type { Artist, ArtistInput, AuthResponse, ChordShape, Credentials, DemoInfo, Problem, Registration, Song, SongInput, Transposed, User } from './types'

export class ApiError extends Error {
  readonly status: number
  readonly fieldErrors: Record<string, string>

  constructor(problem: Problem) {
    super(problem.detail ?? problem.title ?? `Request failed (${problem.status})`)
    this.status = problem.status
    this.fieldErrors = problem.errors ?? {}
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getSession()?.token
  const res = await fetch(path, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
  // the token expired or was revoked: sign out so the UI asks again
  if (res.status === 401 && token) clearSession()
  if (!res.ok) {
    let problem: Problem = { status: res.status }
    try {
      problem = { ...problem, ...(await res.json()) }
    } catch {
      // not JSON: keep the status only
    }
    throw new ApiError(problem)
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T)
}

const json = (body: unknown) => JSON.stringify(body)

export const api = {
  login: (input: Credentials) => request<AuthResponse>('/api/auth/login', { method: 'POST', body: json(input) }),
  register: (input: Registration) =>
    request<AuthResponse>('/api/auth/register', { method: 'POST', body: json(input) }),
  me: () => request<User>('/api/auth/me'),

  demoInfo: () => request<DemoInfo>('/api/demo-info'),

  songs: () => request<Song[]>('/api/songs'),
  song: (id: number) => request<Song>(`/api/songs/${id}`),
  createSong: (input: SongInput) => request<Song>('/api/songs', { method: 'POST', body: json(input) }),
  updateSong: (id: number, input: SongInput) =>
    request<Song>(`/api/songs/${id}`, { method: 'PUT', body: json(input) }),
  deleteSong: (id: number) => request<void>(`/api/songs/${id}`, { method: 'DELETE' }),
  transpose: (id: number, semitones: number, useFlats: boolean) =>
    request<Transposed>(`/api/songs/${id}/transpose?semitones=${semitones}&useFlats=${useFlats}`),

  artists: () => request<Artist[]>('/api/artists'),
  artist: (id: number) => request<Artist>(`/api/artists/${id}`),
  artistSongs: (id: number) => request<Song[]>(`/api/artists/${id}/songs`),
  createArtist: (input: ArtistInput) => request<Artist>('/api/artists', { method: 'POST', body: json(input) }),
  updateArtist: (id: number, input: ArtistInput) =>
    request<Artist>(`/api/artists/${id}`, { method: 'PUT', body: json(input) }),
  deleteArtist: (id: number) => request<void>(`/api/artists/${id}`, { method: 'DELETE' }),

  chords: (names: string[]) =>
    request<ChordShape[]>(`/api/chords?names=${names.map(encodeURIComponent).join(',')}`),
}
