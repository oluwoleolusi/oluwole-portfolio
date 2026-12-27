import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { navLinks, owner } from '../../data/site'

/** Pages that open in the dark room take a dark header. */
const darkRoutes = ['/about', '/contact']

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const panel = useRef<HTMLDivElement>(null)
  const dark = darkRoutes.includes(location.pathname)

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

  // Active page: a marker bar under the word. Hover previews the same bar.
  const linkClass = (to: string) =>
    `relative inline-flex min-h-[44px] items-center font-semibold after:absolute after:inset-x-0 after:bottom-2 after:h-[3px] after:origin-left after:bg-mark after:transition-transform after:duration-200 after:ease-swap ${
      isActive(to) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
    }`

  const tone = dark || open ? 'on-dark bg-room text-room-text' : 'bg-paper text-ink'

  return (
    <>
      <header className={`sticky top-0 ${open ? 'z-[70]' : 'z-50'} ${tone}`}>
        <a
          href="#main"
          className="absolute left-4 top-2 z-[90] -translate-y-24 bg-mark px-4 py-3 font-semibold text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link to="/" className="display text-[1.55rem] leading-none tracking-[-0.01em]">
            {owner.name}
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
            <a href={owner.github} target="_blank" rel="noopener noreferrer" className={linkClass('github')}>
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <button
            type="button"
            className={`relative z-[80] -mr-2 flex min-h-[44px] items-center gap-3 px-2 font-semibold md:hidden`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
            <span aria-hidden="true" className="flex h-5 w-6 flex-col justify-center gap-[5px]">
              <span className={`block h-[2px] w-6 bg-current transition-transform duration-200 ease-swap ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-[2px] w-6 bg-current transition-transform duration-200 ease-swap ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="mobile-nav"
        ref={panel}
        className={`on-dark fixed inset-0 z-[60] bg-room text-room-text transition-[opacity,visibility] duration-300 ease-swap md:hidden ${
          open ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <div className="wrap flex h-full flex-col justify-end gap-1 pb-12 pt-24">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="display py-1 text-[3.6rem] leading-[0.95] hover:text-mark focus-visible:text-mark">
              {link.label}
            </Link>
          ))}
          <div className="mt-10 flex flex-col gap-1 border-t border-room-line pt-6 text-room-soft">
            <a href={`mailto:${owner.email}`} className="inline-flex min-h-[44px] items-center break-all">
              {owner.email}
            </a>
            <a href={owner.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
