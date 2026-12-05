import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useSession } from '../lib/session'

/** Sends signed-out visitors to the sign-in page, then back here afterwards. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const session = useSession()
  const location = useLocation()
  if (!session) {
    return <Navigate to="/signin" replace state={{ from: location.pathname + location.search }} />
  }
  return children
}

/** Renders its children only for a signed-in user. */
export function SignedIn({ children }: { children: ReactNode }) {
  return useSession() ? children : null
}
