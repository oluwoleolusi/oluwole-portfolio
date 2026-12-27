import { Link } from 'react-router-dom'
import type { FeaturedProject } from '../../types'
import ScreenshotFrame from '../ui/ScreenshotFrame'
import StatusTag from './StatusTag'

interface Props {
  project: FeaturedProject
  index: number
}

function Intro({ project, index, inverse = false }: Props & { inverse?: boolean }) {
  const soft = inverse ? 'text-ink-inverse' : 'text-ink-soft'
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`font-mono text-meta ${inverse ? 'text-signal-light' : 'text-signal'}`}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`font-mono text-meta uppercase ${soft}`}>{project.category}</span>
        <StatusTag label={project.status.label} inverse={inverse} />
      </div>
      <h3 className={`mt-5 text-big ${inverse ? 'text-paper' : ''}`}>
        <Link to={`/work/${project.slug}`} className="transition-colors hover:text-signal">
          {project.title}
        </Link>
      </h3>
      <p className={`mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed ${soft}`}>{project.summary}</p>
      <dl className={`mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[0.9rem] ${soft}`}>
        <dt className={`font-mono text-meta uppercase ${inverse ? 'text-ink-inverse' : 'text-ink-faint'} pt-0.5`}>Role</dt>
        <dd>{project.role}</dd>
        <dt className={`font-mono text-meta uppercase ${inverse ? 'text-ink-inverse' : 'text-ink-faint'} pt-0.5`}>Platform</dt>
        <dd>{project.platform}</dd>
      </dl>
      <Link
        to={`/work/${project.slug}`}
        className={`link-arrow mt-7 ${inverse ? 'text-paper' : 'text-ink'}`}
      >
        Read the case study<span className="sr-only">: {project.title}</span> <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </div>
  )
}

/** Each featured project gets its own composition so the work reads as a sequence, not a grid of cards. */
export default function FeaturedWork({ project, index }: Props) {
  const [preview] = project.previews

  if (project.layout === 'lead') {
    return (
      <article className="container-folio"><div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-8">
          <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="group block">
            <ScreenshotFrame shot={project.cover} className="transition-transform duration-700 ease-folio group-hover:-translate-y-1" />
          </Link>
          {preview && (
            <ScreenshotFrame
              shot={preview}
              className="absolute -bottom-8 right-4 hidden w-[22%] sm:block lg:-right-10"
            />
          )}
        </div>
        <div className="flex flex-col justify-end lg:col-span-4 lg:pl-6">
          <Intro project={project} index={index} />
        </div>
        </div>
      </article>
    )
  }

  if (project.layout === 'phones') {
    const phones = [project.cover, ...project.previews].slice(0, 3)
    return (
      <article className="container-folio"><div className="grid gap-10 border-t border-line py-16 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-4">
          <Intro project={project} index={index} />
        </div>
        <Link
          to={`/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="group grid grid-cols-3 items-start gap-3 rounded-[14px] bg-paper-deep px-4 py-8 sm:gap-6 sm:px-10 sm:py-12 lg:col-span-8"
        >
          {phones.map((shot, i) => (
            <ScreenshotFrame
              key={shot.base}
              shot={shot}
              className={`transition-transform duration-700 ease-folio ${i === 1 ? 'mt-8 group-hover:-translate-y-2' : 'group-hover:-translate-y-1'}`}
            />
          ))}
        </Link>
        </div>
      </article>
    )
  }

  if (project.layout === 'split') {
    return (
      <article className="container-folio"><div className="grid gap-10 border-t border-line py-16 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:order-2 lg:col-span-4">
          <Intro project={project} index={index} />
        </div>
        <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="group block lg:order-1 lg:col-span-8">
          <ScreenshotFrame shot={project.cover} className="transition-transform duration-700 ease-folio group-hover:-translate-y-1" />
        </Link>
        </div>
      </article>
    )
  }

  // 'dark': a full-bleed ink band, for work whose own identity is dark.
  return (
    <article className="bg-ink text-paper">
      <div className="container-folio grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-4">
          <Intro project={project} index={index} inverse />
        </div>
        <div className="grid grid-cols-[1fr_auto] items-end gap-4 lg:col-span-8">
          <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="group block">
            <ScreenshotFrame shot={project.cover} className="ring-paper/10 transition-transform duration-700 ease-folio group-hover:-translate-y-1" />
          </Link>
          {preview && <ScreenshotFrame shot={preview} className="hidden w-[9rem] ring-paper/10 sm:block lg:w-[10.5rem]" />}
        </div>
      </div>
    </article>
  )
}
