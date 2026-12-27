import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { navLinks, owner } from '../../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const panel = useRef<HTMLDivElement>(null)

  // Closed menu stays out of the tab order and the accessibility tree.
  useEffect(() => {
    if (panel.current) panel.current.inert = !open
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (to: string) =>
    to.includes('#') ? location.pathname === '/' && location.hash === to.slice(1) : location.pathname.startsWith(to)

  const linkClass = (to: string) =>
    `relative py-2 text-[0.95rem] transition-colors duration-200 hover:text-ink ${
      isActive(to) ? 'text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-signal' : 'text-ink-soft'
    }`

  return (
    <>
      <header className={`sticky top-0 ${open ? 'z-[70]' : 'z-50'} border-b border-line bg-paper/90 backdrop-blur`}>
        <a
          href="#main"
          className="absolute left-4 top-2 z-[90] -translate-y-20 rounded-full bg-ink px-4 py-2 text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <nav aria-label="Main" className="container-folio flex h-[4.5rem] items-center justify-between">
          <Link to="/" className="group flex items-baseline gap-3">
            <span className="font-display text-[1.25rem] leading-none tracking-tight text-ink">{owner.name}</span>
            <span className="hidden font-mono text-meta uppercase text-ink-faint lg:inline">Product Engineer</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) =>
              link.to.includes('#') ? (
                <Link key={link.to} to={link.to} className={linkClass(link.to)}>
                  {link.label}
                </Link>
              ) : (
                <NavLink key={link.to} to={link.to} className={() => linkClass(link.to)}>
                  {link.label}
                </NavLink>
              ),
            )}
            <a
              href={owner.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-meta uppercase text-ink-soft transition-colors hover:text-ink"
            >
              GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <button
            type="button"
            className="relative z-[80] -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`block h-px w-6 bg-ink transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`block h-px w-6 bg-ink transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </nav>
      </header>

      <div
        id="mobile-nav"
        ref={panel}
        className={`fixed inset-0 z-[60] bg-paper transition-[opacity,visibility] duration-300 ease-folio md:hidden ${
          open ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <div className="container-folio flex h-full flex-col justify-center gap-6 pb-16">
          <p className="label">Menu</p>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="font-display text-[2.75rem] leading-none text-ink">
              {link.label}
            </Link>
          ))}
          <a
            href={owner.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-[2.75rem] leading-none text-ink"
          >
            GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${owner.email}`} className="mt-6 text-[1rem] text-ink-soft underline underline-offset-4">
            {owner.email}
          </a>
        </div>
      </div>
    </>
  )
}
