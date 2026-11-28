import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { amazingGrace } from '../test/fixtures'
import { mockApi, renderAt } from '../test/render'

const shapes = [{ id: 1, name: 'G', instrument: 'guitar', frets: '320003', fingers: '210004' }]

describe('SongPage', () => {
  it('renders the chart, chord diagrams and transposes via the API', async () => {
    const fetchMock = mockApi((url) => {
      if (url.includes('/transpose?semitones=2')) {
        return {
          body: {
            songId: 4, title: 'Amazing Grace', originalKey: 'G', newKey: 'A', semitones: 2, useFlats: false,
            transposedBody: '[Verse 1]\nA[A]mazing grace, how [A7]sweet the [D]sound',
          },
        }
      }
      if (url.startsWith('/api/chords')) return { body: shapes }
      return { body: amazingGrace }
    })
    const user = userEvent.setup()
    renderAt('/songs/4')

    expect(await screen.findByRole('heading', { name: 'Amazing Grace' })).toBeInTheDocument()
    const chart = screen.getByTestId('chord-sheet')
    expect(within(chart).getByText('G7')).toBeInTheDocument()
    expect(await screen.findByRole('img', { name: 'G chord: 320003' })).toBeInTheDocument()
    expect(screen.getByLabelText('G7: no diagram')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Up a semitone' }))
    await user.click(screen.getByRole('button', { name: 'Up a semitone' }))

    await waitFor(() => expect(screen.getByTestId('current-key')).toHaveTextContent('A'))
    expect(within(screen.getByTestId('chord-sheet')).getByText('A7')).toBeInTheDocument()
    expect(screen.getByLabelText('Semitones')).toHaveTextContent('+2')
    expect(fetchMock.mock.calls.some(([u]) => String(u).includes('semitones=2&useFlats=false'))).toBe(true)
  })

  it('shows a friendly error for a missing song', async () => {
    mockApi(() => ({ status: 404, body: { status: 404, title: 'Not found', detail: 'Song not found: 99' } }))
    renderAt('/songs/99')
    expect(await screen.findByText('Song not found: 99')).toBeInTheDocument()
  })
})
