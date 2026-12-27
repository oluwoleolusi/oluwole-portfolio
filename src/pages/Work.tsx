import { Link } from 'react-router-dom'
import { conceptProjects, featuredProjects } from '../data/projects'
import ScreenshotFrame from '../components/ui/ScreenshotFrame'
import StatusTag from '../components/project/StatusTag'
import ConceptCard from '../components/project/ConceptCard'
import ContactClose from '../components/ui/ContactClose'
import { usePageMeta } from '../lib/usePageMeta'

export default function Work() {
  usePageMeta(
    'Work — Oluwole Olusi',
    'Selected product work by Oluwole Olusi: a live commerce platform, a cross-platform calorie tracker, an inventory system in development and an artist website, plus earlier concept builds.',
    '/work',
  )

  return (
    <>
      <section className="container-folio pb-12 pt-14 sm:pt-20">
        <p className="label-signal">Work</p>
        <h1 className="mt-4 max-w-[18ch] text-huge">Products, from first decision to deployment.</h1>
        <p className="lede mt-6 max-w-[56ch]">
          Four featured projects with their real status, followed by earlier concept builds. Each case study covers the
          problem, the decisions, what was built and how it was verified.
        </p>
      </section>

      <section aria-labelledby="featured-title" className="container-folio">
        <h2 id="featured-title" className="sr-only">
          Featured projects
        </h2>
        <ol className="border-t border-ink">
          {featuredProjects.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                to={`/work/${p.slug}`}
                className="group grid gap-6 py-8 sm:py-10 md:grid-cols-12 md:items-center md:gap-8"
              >
                <span className="font-mono text-meta text-signal md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <div className="md:col-span-5">
                  <h3 className="text-[2rem] leading-tight transition-colors group-hover:text-signal sm:text-[2.5rem]">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[1rem] leading-relaxed text-ink-soft">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <StatusTag label={p.status.label} />
                    <span className="font-mono text-meta uppercase text-ink-faint">{p.category}</span>
                    <span className="font-mono text-meta uppercase text-ink-faint">{p.period}</span>
                  </div>
                </div>
                <div className="md:col-span-6">
                  {p.cover.kind === 'mobile' ? (
                    <div className="grid grid-cols-3 gap-3 rounded-[10px] bg-paper-deep p-4 sm:gap-4 sm:p-6">
                      {[p.cover, ...p.previews].slice(0, 3).map((s) => (
                        <ScreenshotFrame key={s.base} shot={s} />
                      ))}
                    </div>
                  ) : (
                    <ScreenshotFrame
                      shot={p.cover}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="transition-transform duration-500 ease-folio group-hover:-translate-y-1"
                    />
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="concept-title" className="section-pad">
        <div className="container-folio">
          <p className="label">Earlier experiments</p>
          <h2 id="concept-title" className="mt-3 text-[1.9rem] leading-tight sm:text-[2.25rem]">
            Concept builds
          </h2>
          <p className="mt-4 max-w-[60ch] text-[0.98rem] leading-relaxed text-ink-soft">
            Frontend-only demos with sample data. Their forms and checkouts are working demonstrations; nothing is sent,
            charged or stored outside your browser.
          </p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {conceptProjects.map((p) => (
              <ConceptCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <ContactClose />
    </>
  )
}
