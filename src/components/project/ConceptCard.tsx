import { Link } from 'react-router-dom'
import type { ConceptProject } from '../../types'
import ScreenshotFrame from '../ui/ScreenshotFrame'

export default function ConceptCard({ project }: { project: ConceptProject }) {
  return (
    <article className="group flex flex-col">
      <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block">
        <ScreenshotFrame
          shot={project.shots.primary}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 ease-folio group-hover:-translate-y-1"
        />
      </Link>
      <p className="label mt-5">{project.category}</p>
      <h3 className="mt-2 text-[1.5rem] leading-tight">
        <Link to={`/work/${project.slug}`} className="transition-colors hover:text-signal">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.9rem]">
        <Link to={`/work/${project.slug}`} className="link-arrow text-ink">
          About<span className="sr-only"> {project.title}</span>
        </Link>
        <a href={project.demoPath} className="link-arrow text-ink">
          Open demo<span className="sr-only">: {project.title}</span>
        </a>
      </div>
    </article>
  )
}
