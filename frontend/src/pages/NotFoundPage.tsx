import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <p className="font-mono text-7xl font-bold text-chord">404</p>
      <p className="mt-4 text-lg">That page is out of tune.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to songbook
      </Link>
    </div>
  )
}
