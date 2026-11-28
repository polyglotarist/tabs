import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { amazingGrace, risingSun } from '../test/fixtures'
import { mockApi, renderAt } from '../test/render'

describe('LibraryPage', () => {
  beforeEach(() => {
    mockApi(() => ({ body: [amazingGrace, risingSun] }))
  })

  it('lists songs with their first lyric', async () => {
    renderAt('/')
    expect(await screen.findByText('Amazing Grace')).toBeInTheDocument()
    expect(screen.getByText('House of the Rising Sun')).toBeInTheDocument()
    expect(screen.getByText(/Amazing grace, how sweet the sound/)).toBeInTheDocument()
  })

  it('filters by search text and difficulty', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await screen.findByText('Amazing Grace')

    await user.type(screen.getByPlaceholderText('Search songs or artists'), 'rising')
    expect(screen.queryByText('Amazing Grace')).not.toBeInTheDocument()
    expect(screen.getByText('House of the Rising Sun')).toBeInTheDocument()

    await user.clear(screen.getByPlaceholderText('Search songs or artists'))
    await user.click(screen.getByRole('button', { name: 'Beginner' }))
    expect(screen.getByText('Amazing Grace')).toBeInTheDocument()
    expect(screen.queryByText('House of the Rising Sun')).not.toBeInTheDocument()
  })

  it('shows an empty state when nothing matches', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await screen.findByText('Amazing Grace')
    await user.type(screen.getByPlaceholderText('Search songs or artists'), 'zzz')
    expect(screen.getByText('No songs match')).toBeInTheDocument()
  })
})
