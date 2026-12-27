import { Link } from 'react-router-dom'
import { navLinks, owner } from '../../data/site'

export default function Footer() {
  const year = new Date().getFullYear()
  const item = 'inline-flex min-h-[44px] items-center link no-underline hover:underline'

  return (
    <footer className="on-dark bg-room text-room-text">
      <div className="wrap border-t border-room-line">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="display text-[2.4rem] leading-none sm:text-[3rem]">{owner.name}</p>
            <p className="mt-3 text-room-soft">
              {owner.title}, {owner.location}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="text-room-text">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={item}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="lg:col-span-3">
            <li>
              <a href={`mailto:${owner.email}`} className={`${item} break-all`}>
                {owner.email}
              </a>
            </li>
            <li>
              <a href={owner.phoneHref} className={item}>
                {owner.phone}
              </a>
            </li>
            <li>
              <a href={owner.github} target="_blank" rel="noopener noreferrer" className={item}>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-1 border-t border-room-line py-6 text-small text-room-soft sm:flex-row sm:justify-between">
          <span>
            &copy; {year} {owner.name}
          </span>
          <span>Designed and engineered in Lagos</span>
        </div>
      </div>
    </footer>
  )
}
