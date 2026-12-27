import { Link } from 'react-router-dom'
import { featuredProjects } from '../data/projects'
import ScreenshotFrame from '../components/ui/ScreenshotFrame'
import ConceptIndex from '../components/project/ConceptIndex'
import { themeClass } from '../lib/themes'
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
      <section className="wrap pb-14 pt-10 sm:pt-14 lg:pb-20">
        <h1 className="display max-w-[16ch] text-mega">Products, from first decision to deployment.</h1>
        <p className="mt-8 max-w-[56ch] text-lede text-ink-soft">
          Four featured projects with their real status, followed by earlier concept builds. Each case study covers the
          problem, the decisions, what was built and how it was verified.
        </p>
      </section>

      <section aria-labelledby="featured-title">
        <h2 id="featured-title" className="sr-only">
          Featured projects
        </h2>
        <ol className="wrap border-t-2 border-ink">
          {featuredProjects.map((p, i) => {
            const phones = p.cover.kind === 'mobile'
            return (
              <li key={p.slug} className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
                <div className="lg:col-span-5">
                  <p className="text-small font-semibold text-ink-soft">
                    <span className="tabular">{i + 1}</span>
                    <span className="mx-2" aria-hidden="true">
                      /
                    </span>
                    {p.category}, {p.period}
                  </p>
                  <h3 className="display mt-3 text-huge">
                    <Link to={`/work/${p.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-[0.12em]">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-5 max-w-[44ch] text-ink-soft">{p.summary}</p>
                  <p className="mt-5">
                    <strong className="mr-2 bg-mark px-1.5 font-semibold">{p.status.label}</strong>
                    <span className="text-small text-ink-soft">{p.role}</span>
                  </p>
                  <Link to={`/work/${p.slug}`} className="btn-solid mt-8">
                    Read the case study<span className="sr-only">: {p.title}</span>
                  </Link>
                </div>
                {/* The project's own environment as a window: real screens, the product's colour. */}
                <Link
                  to={`/work/${p.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`group block overflow-hidden px-6 pt-8 sm:px-12 sm:pt-12 lg:col-span-7 ${themeClass[p.theme]}`}
                >
                  {phones ? (
                    <div className="mx-auto grid max-w-[34rem] grid-cols-3 gap-3 transition-transform duration-500 ease-settle group-hover:-translate-y-3 sm:gap-5">
                      {[p.cover, ...p.previews].slice(0, 3).map((s) => (
                        <ScreenshotFrame key={s.base} shot={s} className="rounded-b-none" sizes="(min-width: 1024px) 12vw, 28vw" />
                      ))}
                    </div>
                  ) : (
                    <ScreenshotFrame
                      shot={p.cover}
                      className="rounded-b-none transition-transform duration-500 ease-settle group-hover:-translate-y-3"
                      sizes="(min-width: 1024px) 52vw, 100vw"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="concepts-title" className="py-24 sm:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 id="concepts-title" className="display text-big lg:col-span-6">
              Earlier experiments
            </h2>
            <p className="max-w-[48ch] text-ink-soft lg:col-span-5 lg:col-start-8">
              Frontend concept builds made to practise specific kinds of product and interface. They are not client
              projects, and each runs as a self-contained demo.
            </p>
          </div>
          <div className="mt-12">
            <ConceptIndex />
          </div>
        </div>
      </section>

      <ContactClose />
    </>
  )
}
