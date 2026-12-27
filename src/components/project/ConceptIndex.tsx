import { useState } from 'react'
import { Link } from 'react-router-dom'
import { conceptProjects } from '../../data/projects'
import ScreenshotFrame from '../ui/ScreenshotFrame'

/*
 * Earlier frontend concepts as an index, not a card grid. On wide screens the preview follows the row
 * being pointed at or focused; on phones each row carries its own screen, so nothing depends on hover.
 */
export default function ConceptIndex({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const [active, setActive] = useState(0)
  const H = headingLevel === 2 ? 'h2' : 'h3'

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <ol className="border-t-2 border-ink lg:col-span-7">
        {conceptProjects.map((c, i) => (
          <li
            key={c.slug}
            onMouseEnter={() => setActive(i)}
            onFocusCapture={() => setActive(i)}
            className="grid grid-cols-[1fr_7rem] gap-x-5 border-b border-line py-7 sm:grid-cols-[1fr_9rem] lg:grid-cols-1"
          >
            <div>
              <p className="text-small text-ink-faint">{c.category}</p>
              <H className="display mt-1 text-big">{c.title}</H>
              <p className="mt-3 max-w-[48ch] text-ink-soft">{c.description}</p>
              <p className="mt-2 max-w-[48ch] text-small text-ink-faint">{c.limits}</p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                <Link to={`/work/${c.slug}`} className="link">
                  About<span className="sr-only"> {c.title}</span>
                </Link>
                <a href={c.demoPath} className="link">
                  Open demo<span className="sr-only">: {c.title}</span>
                </a>
              </p>
            </div>
            <ScreenshotFrame shot={c.shots.mobile} className="self-start lg:hidden" sizes="9rem" />
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <ScreenshotFrame shot={conceptProjects[active].shots.primary} sizes="34vw" />
          <p className="mt-3 text-small text-ink-faint">
            {conceptProjects[active].title}: a concept build, not a client project.
          </p>
        </div>
      </div>
    </div>
  )
}
