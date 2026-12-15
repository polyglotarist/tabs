import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { getSession } from '../lib/session'
import { amazingGrace, traditional } from '../test/fixtures'
import { mockApi, renderAt, signIn } from '../test/render'

const auth = { token: 'fresh-token', expiresInSeconds: 43200, user: { id: 9, email: 'joni@example.com', displayName: 'Joni' } }

describe('sign-in', () => {
  it('sends a signed-out visitor from New song to sign in, then back to the form', async () => {
    const fetchMock = mockApi((url) => {
      if (url === '/api/auth/login') return { body: auth }
      if (url === '/api/artists') return { body: [traditional] }
      return { body: [] }
    })
    const user = userEvent.setup()
    const router = renderAt('/songs/new')

    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Email'), 'joni@example.com')
    await user.type(screen.getByLabelText('Password'), 'blue-valentine')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('heading', { name: 'New song' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/songs/new')
    expect(getSession()?.user.displayName).toBe('Joni')
    // the token rides along on later API calls
    const artistsCall = fetchMock.mock.calls.find(([u]) => u === '/api/artists')!
    expect((artistsCall[1]!.headers as Record<string, string>).Authorization).toBe('Bearer fresh-token')
  })

  it('shows the server message for a wrong password and stays signed out', async () => {
    mockApi(() => ({ status: 401, body: { status: 401, title: 'Sign-in failed', detail: 'Wrong email or password' } }))
    const user = userEvent.setup()
    renderAt('/signin')

    await user.type(await screen.findByLabelText('Email'), 'joni@example.com')
    await user.type(screen.getByLabelText('Password'), 'nope-nope')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password')
    expect(getSession()).toBeNull()
  })

  it('on the public demo, says so and signs in with one tap', async () => {
    const fetchMock = mockApi((url) => {
      if (url === '/api/demo-info') return { body: { demo: true, nextResetAt: new Date(Date.now() + 5 * 3_600_000).toISOString() } }
      if (url === '/api/auth/login') return { body: auth }
      return { body: [] }
    })
    const user = userEvent.setup()
    renderAt('/signin')

    await user.click(await screen.findByRole('button', { name: 'Try it as a demo player' }))
    await waitFor(() => expect(getSession()?.user.displayName).toBe('Joni'))
    const login = fetchMock.mock.calls.find(([u]) => u === '/api/auth/login')!
    expect(JSON.parse(login[1]!.body as string)).toEqual({ email: 'demo@tabs.test', password: 'strum-along' })
    expect(screen.getByRole('note')).toHaveTextContent('Resets in 5 hours')
  })

  it('outside the demo there is no banner and no demo button', async () => {
    mockApi((url) => ({ body: url === '/api/demo-info' ? { demo: false, nextResetAt: null } : [] }))
    renderAt('/signin')

    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /demo/ })).not.toBeInTheDocument()
  })

  it('creates an account, showing field errors from the API first', async () => {
    let attempts = 0
    mockApi((url) => {
      if (url === '/api/auth/register') {
        attempts++
        return attempts === 1
          ? { status: 400, body: { status: 400, errors: { password: 'must be 8 to 72 characters' } } }
          : { status: 201, body: auth }
      }
      return { body: [] }
    })
    const user = userEvent.setup()
    const router = renderAt('/register')

    await user.type(await screen.findByLabelText('Name'), 'Joni')
    await user.type(screen.getByLabelText('Email'), 'joni@example.com')
    await user.type(screen.getByLabelText(/^Password/), 'short')
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Password must be 8 to 72 characters')

    await user.type(screen.getByLabelText(/^Password/), '-but-longer')
    await user.click(screen.getByRole('button', { name: 'Create account' }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/'))
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  })

  it('hides edit and delete from signed-out readers, but still shows the song', async () => {
    mockApi((url) => (url.startsWith('/api/chords') ? { body: [] } : { body: amazingGrace }))
    renderAt('/songs/4')

    expect(await screen.findByRole('heading', { name: 'Amazing Grace' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Edit' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'New song' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('shows edit and delete once signed in, and signing out hides them again', async () => {
    signIn()
    mockApi((url) => (url.startsWith('/api/chords') ? { body: [] } : { body: amazingGrace }))
    const user = userEvent.setup()
    renderAt('/songs/4')

    expect(await screen.findByRole('link', { name: 'Edit' })).toBeInTheDocument()
    expect(screen.getByText('Test Player')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Sign out' }))
    expect(screen.queryByRole('link', { name: 'Edit' })).not.toBeInTheDocument()
    expect(getSession()).toBeNull()
  })

  it('signs out when the API rejects an expired token', async () => {
    signIn('expired-token')
    mockApi((url, init) => {
      if (init?.method === 'DELETE') return { status: 401, body: { status: 401, title: 'Sign-in required' } }
      return url.startsWith('/api/chords') ? { body: [] } : { body: amazingGrace }
    })
    const user = userEvent.setup()
    renderAt('/songs/4')

    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: /delete/i }))

    await waitFor(() => expect(getSession()).toBeNull())
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('forgets a session that has already expired', () => {
    localStorage.setItem('tabs.session', JSON.stringify({ token: 't', user: auth.user, expiresAt: Date.now() - 1 }))
    expect(getSession()).toBeNull()
    expect(localStorage.getItem('tabs.session')).toBeNull()
  })
})
