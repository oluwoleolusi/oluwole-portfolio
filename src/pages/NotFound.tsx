import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found — Oluwole Olusi', 'This page does not exist or has moved.', '/404')

  return (
    <section className="wrap flex min-h-[64vh] flex-col justify-center py-24">
      <p className="text-small font-semibold text-ink-soft">404</p>
      <h1 className="display mt-3 max-w-[14ch] text-mega">This page doesn’t exist, or it has moved.</h1>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/" className="btn-solid">
          Back to home
        </Link>
        <Link to="/work" className="btn-line">
          See the work
        </Link>
      </div>
    </section>
  )
}
