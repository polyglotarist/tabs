import { useSyncExternalStore } from 'react'
import type { AuthResponse, User } from '../api/types'

/** A signed-in user and their bearer token, kept across reloads until it expires or they sign out. */
export interface Session {
  token: string
  user: User
  /** Epoch milliseconds */
  expiresAt: number
}

const KEY = 'tabs.session'
const listeners = new Set<() => void>()
let cached: Session | null | undefined

function read(): Session | null {
  if (cached === undefined) {
    try {
      cached = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Session | null
    } catch {
      cached = null
    }
  }
  if (cached && cached.expiresAt <= Date.now()) {
    clearSession()
  }
  return cached ?? null
}

function write(session: Session | null) {
  cached = session
  if (session) localStorage.setItem(KEY, JSON.stringify(session))
  else localStorage.removeItem(KEY)
  listeners.forEach((l) => l())
}

export const getSession = read

export function saveSession(auth: AuthResponse) {
  write({ token: auth.token, user: auth.user, expiresAt: Date.now() + auth.expiresInSeconds * 1000 })
}

export function clearSession() {
  if (cached !== null || localStorage.getItem(KEY) !== null) write(null)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  // another tab signed in or out
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cached = undefined
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/** The current session, or null when signed out. Re-renders on sign-in and sign-out. */
export function useSession(): Session | null {
  return useSyncExternalStore(subscribe, read)
}

/** For tests: forget the cached value so the next read comes from localStorage. */
export function resetSessionCache() {
  cached = undefined
}
