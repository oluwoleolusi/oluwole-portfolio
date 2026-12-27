import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found — Oluwole Olusi', 'This page does not exist or has moved.', '/404')

  return (
    <section className="container-folio flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label-signal">404 / Not found</p>
      <h1 className="mt-5 max-w-[16ch] text-huge">This page doesn’t exist, or it has moved.</h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          Back to home
        </Link>
        <Link to="/work" className="btn-secondary">
          See the work
        </Link>
      </div>
    </section>
  )
}
