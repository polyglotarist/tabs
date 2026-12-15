export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export interface Artist {
  id: number
  name: string
  bio: string | null
}

export interface Song {
  id: number
  title: string
  artistId: number
  artistName: string
  originalKey: string
  capo: number | null
  tempo: number | null
  difficulty: Difficulty | null
  body: string | null
}

export interface SongInput {
  artistId: number | null
  title: string
  originalKey: string
  capo: number | null
  tempo: number | null
  difficulty: Difficulty | null
  body: string
}

export interface ArtistInput {
  name: string
  bio: string
}

export interface Transposed {
  songId: number
  title: string
  originalKey: string
  newKey: string
  semitones: number
  useFlats: boolean
  transposedBody: string
}

export interface ChordShape {
  id: number
  name: string
  instrument: string
  frets: string
  fingers: string | null
}

/** RFC 9457 problem response from the Spring Boot API. */
export interface Problem {
  status: number
  title?: string
  detail?: string
  errors?: Record<string, string>
}

export interface User {
  id: number
  email: string
  displayName: string
}

export interface AuthResponse {
  token: string
  expiresInSeconds: number
  user: User
}

export interface Credentials {
  email: string
  password: string
}

export interface Registration extends Credentials {
  displayName: string
}

export interface DemoInfo {
  demo: boolean
  /** ISO instant; only on the public demo. */
  nextResetAt: string | null
}
