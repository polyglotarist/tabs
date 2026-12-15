import { useQueryClient } from '@tanstack/react-query'
import { NavLink, Outlet, Link, useLocation } from 'react-router'
import { clearSession, useSession } from '../lib/session'
import { DemoBanner } from './DemoBanner'

const nav = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
    isActive ? 'bg-stone-800 text-stone-50' : 'text-muted hover:text-stone-100'
  }`

export function Layout() {
  const session = useSession()
  const location = useLocation()
  const qc = useQueryClient()

  return (
    <div className="flex min-h-dvh flex-col">
      <DemoBanner />
      <header className="sticky top-0 z-20 border-b border-line/80 bg-ink/75 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <img src="/favicon.svg" alt="" className="size-7" />
            <span className="hidden text-lg min-[400px]:inline">Tabs</span>
          </Link>
          <nav className="flex gap-1">
            <NavLink to="/" end className={nav}>
              Songs
            </NavLink>
            <NavLink to="/artists" className={nav}>
              Artists
            </NavLink>
          </nav>
          {session ? (
            <div className="ml-auto flex items-center gap-2">
              <Link to="/songs/new" className="btn btn-primary" aria-label="New song">
                <span aria-hidden>＋</span>
                <span className="hidden sm:inline">New song</span>
              </Link>
              <span className="hidden max-w-40 truncate text-sm text-muted md:inline" title={session.user.email}>
                {session.user.displayName}
              </span>
              <button
                className="btn"
                onClick={() => {
                  clearSession()
                  qc.clear()
                }}
              >
                Sign out
              </button>
            </div>
          ) : (
            location.pathname !== '/signin' &&
            location.pathname !== '/register' && (
              <Link to="/signin" state={{ from: location.pathname }} className="btn ml-auto">
                Sign in
              </Link>
            )
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <footer className="border-t border-line/60 py-6 text-center text-xs text-stone-500 print:hidden">
        Tabs · Spring Boot + React ·{' '}
        <a className="underline-offset-2 hover:underline" href="/swagger-ui.html">
          API docs
        </a>
      </footer>
    </div>
  )
}
