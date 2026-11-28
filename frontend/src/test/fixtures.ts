import type { Artist, Song } from '../api/types'

export const traditional: Artist = { id: 4, name: 'Traditional', bio: 'Public-domain folk songs' }

export const amazingGrace: Song = {
  id: 4,
  title: 'Amazing Grace',
  artistId: 4,
  artistName: 'Traditional',
  originalKey: 'G',
  capo: 0,
  tempo: 80,
  difficulty: 'Beginner',
  body: '[Verse 1]\nA[G]mazing grace, how [G7]sweet the [C]sound',
}

export const risingSun: Song = {
  id: 5,
  title: 'House of the Rising Sun',
  artistId: 4,
  artistName: 'Traditional',
  originalKey: 'Am',
  capo: 0,
  tempo: 76,
  difficulty: 'Intermediate',
  body: 'There [Am]is a [C]house',
}
