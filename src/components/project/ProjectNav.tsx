import { Link } from 'react-router-dom'
import type { Project } from '../../types'

interface Props {
  previous: Project
  next: Project
}

export default function ProjectNav({ previous, next }: Props) {
  const cell = 'group block px-5 py-10 transition-colors duration-200 ease-swap hover:bg-mark focus-visible:bg-mark sm:px-10 lg:py-14'
  return (
    <nav aria-label="More projects" className="grid border-y-2 border-ink sm:grid-cols-2">
      <Link to={`/work/${previous.slug}`} className={`${cell} border-b border-line sm:border-b-0 sm:border-r`}>
        <span className="text-small font-semibold text-ink-soft group-hover:text-ink">Previous</span>
        <span className="display mt-2 block text-big">{previous.title}</span>
      </Link>
      <Link to={`/work/${next.slug}`} className={`${cell} sm:text-right`}>
        <span className="text-small font-semibold text-ink-soft group-hover:text-ink">Next</span>
        <span className="display mt-2 block text-big">{next.title}</span>
      </Link>
    </nav>
  )
}
