import { Link } from 'react-router-dom'
import { navLinks, owner } from '../../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper">
      <div className="container-folio grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-display text-[1.75rem] leading-tight">{owner.name}</p>
          <p className="mt-2 font-mono text-meta uppercase text-ink-inverse">
            {owner.title} · {owner.location}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="font-mono text-meta uppercase text-ink-inverse">Site</p>
          <ul className="mt-3 space-y-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-block py-1 text-paper/90 transition-colors hover:text-signal-light">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="font-mono text-meta uppercase text-ink-inverse">Contact</p>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={`mailto:${owner.email}`} className="inline-block break-all py-1 text-paper/90 transition-colors hover:text-signal-light">
                {owner.email}
              </a>
            </li>
            <li>
              <a href={owner.phoneHref} className="inline-block py-1 text-paper/90 transition-colors hover:text-signal-light">
                {owner.phone}
              </a>
            </li>
            <li>
              <a
                href={owner.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-paper/90 transition-colors hover:text-signal-light"
              >
                GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-folio flex flex-col gap-2 py-5 font-mono text-meta uppercase text-ink-inverse sm:flex-row sm:justify-between">
          <span>&copy; {year} {owner.name}</span>
          <span>Designed and engineered in Lagos</span>
        </div>
      </div>
    </footer>
  )
}
