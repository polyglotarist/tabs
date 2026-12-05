import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { vi } from 'vitest'
import { routes } from '../App'
import { saveSession } from '../lib/session'

/** Renders the real app routes at `path` with a fresh query cache. */
export function renderAt(path: string) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <QueryClientProvider client={qc}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
  return router
}

type Handler = (url: string, init?: RequestInit) => { status?: number; body?: unknown }

/** Replaces fetch with a tiny fake API. Returns the mock to inspect calls. */
export function mockApi(handler: Handler) {
  const fn = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const { status = 200, body } = handler(String(input), init)
    return new Response(status === 204 ? null : JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })
  })
  vi.stubGlobal('fetch', fn)
  return fn
}

/** Starts the test signed in as a demo user. */
export function signIn(token = 'test-token') {
  saveSession({ token, expiresInSeconds: 3600, user: { id: 1, email: 'player@example.com', displayName: 'Test Player' } })
}
