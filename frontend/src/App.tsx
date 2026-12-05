import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { RequireAuth } from './components/RequireAuth'
import { ArtistPage } from './pages/ArtistPage'
import { ArtistsPage } from './pages/ArtistsPage'
import { LibraryPage } from './pages/LibraryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SignInPage } from './pages/SignInPage'
import { SongFormPage } from './pages/SongFormPage'
import { SongPage } from './pages/SongPage'

export const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <LibraryPage /> },
      { path: '/songs/new', element: <RequireAuth><SongFormPage /></RequireAuth> },
      { path: '/songs/:id', element: <SongPage /> },
      { path: '/songs/:id/edit', element: <RequireAuth><SongFormPage /></RequireAuth> },
      { path: '/artists', element: <ArtistsPage /> },
      { path: '/artists/:id', element: <ArtistPage /> },
      { path: '/signin', element: <SignInPage /> },
      { path: '/register', element: <SignInPage register /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const router = createBrowserRouter(routes)
