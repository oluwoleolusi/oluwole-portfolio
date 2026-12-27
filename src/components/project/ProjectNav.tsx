import { Link } from 'react-router-dom'
import type { Project } from '../../types'

interface Props {
  previous: Project
  next: Project
}

export default function ProjectNav({ previous, next }: Props) {
  return (
    <nav aria-label="More projects" className="grid border-t border-line sm:grid-cols-2">
      <Link
        to={`/work/${previous.slug}`}
        className="group border-b border-line px-5 py-10 transition-colors hover:bg-paper-deep sm:border-b-0 sm:border-r sm:px-10"
      >
        <span className="label">← Previous</span>
        <span className="mt-3 block font-display text-[1.75rem] leading-tight transition-colors group-hover:text-signal sm:text-[2.25rem]">
          {previous.title}
        </span>
      </Link>
      <Link
        to={`/work/${next.slug}`}
        className="group px-5 py-10 text-right transition-colors hover:bg-paper-deep sm:px-10"
      >
        <span className="label">Next →</span>
        <span className="mt-3 block font-display text-[1.75rem] leading-tight transition-colors group-hover:text-signal sm:text-[2.25rem]">
          {next.title}
        </span>
      </Link>
    </nav>
  )
}
