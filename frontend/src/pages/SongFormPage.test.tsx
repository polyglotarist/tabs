import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { traditional } from '../test/fixtures'
import { mockApi, renderAt, signIn } from '../test/render'

describe('SongFormPage', () => {
  beforeEach(() => signIn())

  it('shows field errors returned by the API', async () => {
    mockApi((url, init) => {
      if (url === '/api/artists') return { body: [traditional] }
      if (url === '/api/songs' && init?.method === 'POST') {
        return { status: 400, body: { status: 400, title: 'Validation failed', errors: { title: 'must not be blank' } } }
      }
      return { body: [] }
    })
    const user = userEvent.setup()
    renderAt('/songs/new')

    await screen.findByRole('option', { name: 'Traditional' })
    await user.click(screen.getByRole('button', { name: 'Create song' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Title must not be blank')
  })

  it('creates the song and opens it', async () => {
    const created = { id: 42, title: 'Wild Mountain Thyme', artistId: 4, artistName: 'Traditional', originalKey: 'D', capo: 0, tempo: null, difficulty: 'Beginner', body: '[D]O the summertime' }
    const fetchMock = mockApi((url, init) => {
      if (url === '/api/artists') return { body: [traditional] }
      if (url === '/api/songs' && init?.method === 'POST') return { status: 201, body: created }
      if (url === '/api/songs/42') return { body: created }
      return { body: [] }
    })
    const user = userEvent.setup()
    const router = renderAt('/songs/new')

    await screen.findByRole('option', { name: 'Traditional' })
    await user.type(screen.getByPlaceholderText('Song title'), 'Wild Mountain Thyme')
    await user.click(screen.getByRole('button', { name: 'Create song' }))

    expect(await screen.findByRole('heading', { name: 'Wild Mountain Thyme' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/songs/42')
    const post = fetchMock.mock.calls.find(([, i]) => i?.method === 'POST')!
    expect(JSON.parse(String(post[1]!.body))).toMatchObject({ artistId: 4, title: 'Wild Mountain Thyme' })
  })
})
