import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { ArtistPage } from './pages/ArtistPage'
import { ArtistsPage } from './pages/ArtistsPage'
import { LibraryPage } from './pages/LibraryPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SongFormPage } from './pages/SongFormPage'
import { SongPage } from './pages/SongPage'

export const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <LibraryPage /> },
      { path: '/songs/new', element: <SongFormPage /> },
      { path: '/songs/:id', element: <SongPage /> },
      { path: '/songs/:id/edit', element: <SongFormPage /> },
      { path: '/artists', element: <ArtistsPage /> },
      { path: '/artists/:id', element: <ArtistPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const router = createBrowserRouter(routes)
