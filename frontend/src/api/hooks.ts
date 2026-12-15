import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from './client'
import type { ArtistInput, SongInput } from './types'

export const keys = {
  songs: ['songs'] as const,
  song: (id: number) => ['songs', id] as const,
  transpose: (id: number, s: number, flats: boolean) => ['songs', id, 'transpose', s, flats] as const,
  artists: ['artists'] as const,
  artist: (id: number) => ['artists', id] as const,
  artistSongs: (id: number) => ['artists', id, 'songs'] as const,
  chords: (names: string[]) => ['chords', [...names].sort().join(',')] as const,
}

/** Whether this is the public demo. Asked once; a failure just means "not the demo". */
export const useDemoInfo = () =>
  useQuery({ queryKey: ['demo-info'], queryFn: api.demoInfo, staleTime: Infinity, retry: false })

export const useSongs = () => useQuery({ queryKey: keys.songs, queryFn: api.songs })
export const useSong = (id: number) => useQuery({ queryKey: keys.song(id), queryFn: () => api.song(id) })
export const useArtists = () => useQuery({ queryKey: keys.artists, queryFn: api.artists })
export const useArtist = (id: number) => useQuery({ queryKey: keys.artist(id), queryFn: () => api.artist(id) })
export const useArtistSongs = (id: number) =>
  useQuery({ queryKey: keys.artistSongs(id), queryFn: () => api.artistSongs(id) })

/** Server-side transposition. Skipped when nothing would change. */
export const useTranspose = (id: number, semitones: number, useFlats: boolean, enabled: boolean) =>
  useQuery({
    queryKey: keys.transpose(id, semitones, useFlats),
    queryFn: () => api.transpose(id, semitones, useFlats),
    enabled,
    placeholderData: keepPreviousData,
    staleTime: Infinity,
  })

export const useChordShapes = (names: string[]) =>
  useQuery({
    queryKey: keys.chords(names),
    queryFn: () => api.chords(names),
    enabled: names.length > 0,
    placeholderData: keepPreviousData,
    staleTime: Infinity,
  })

export function useSaveSong(id?: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: SongInput) => (id ? api.updateSong(id, input) : api.createSong(input)),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.songs })
      qc.invalidateQueries({ queryKey: keys.artists })
    },
  })
}

export function useDeleteSong() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.deleteSong,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.songs })
      qc.invalidateQueries({ queryKey: keys.artists })
    },
  })
}

export function useSaveArtist(id?: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: ArtistInput) => (id ? api.updateArtist(id, input) : api.createArtist(input)),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.artists })
      qc.invalidateQueries({ queryKey: keys.songs })
    },
  })
}

export function useDeleteArtist() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.deleteArtist,
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.artists }),
  })
}
