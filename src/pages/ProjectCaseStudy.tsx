import { Navigate, useParams, Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { getProjectBySlug, projects } from '../data/projects'
import type { ConceptProject, FeaturedProject, Shot } from '../types'
import ScreenshotFrame from '../components/ui/ScreenshotFrame'
import ProjectNav from '../components/project/ProjectNav'
import Pinned from '../components/project/Pinned'
import { oreniaGrid, themeClass } from '../lib/themes'
import ContactClose from '../components/ui/ContactClose'
import { usePageMeta } from '../lib/usePageMeta'

export default function ProjectCaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProjectBySlug(slug)

  if (!project) return <Navigate to="/work" replace />

  const i = projects.findIndex((p) => p.slug === project.slug)
  const previous = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <>
      <article>{project.kind === 'featured' ? <Featured project={project} /> : <Concept project={project} />}</article>
      <ProjectNav previous={previous} next={next} />
      <ContactClose />
    </>
  )
}

function BackLink() {
  return (
    <Link to="/work" className="link inline-block text-small font-semibold">
      All work
    </Link>
  )
}

/** A titled block on the shared editorial grid: heading in the rail, content in the column. */
function Block({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className="wrap grid gap-6 py-14 sm:py-16 lg:grid-cols-12 lg:gap-10">
      <h2 className="display text-big lg:col-span-4">{title}</h2>
      <div className={wide ? 'lg:col-span-8' : 'max-w-[64ch] lg:col-span-7 lg:col-start-6'}>{children}</div>
    </section>
  )
}

function Paras({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <div className={`prose-col ${className}`}>
      {items.map((t) => (
        <p key={t}>{t}</p>
      ))}
    </div>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="border-t-2 border-ink">
      {items.map((t) => (
        <li key={t} className="tabular border-b border-line py-4 leading-relaxed text-ink-soft">
          {t}
        </li>
      ))}
    </ul>
  )
}

/* ---------- Featured case study ---------- */

function HeroMedia({ p }: { p: FeaturedProject }) {
  const phone = p.previews.find((s) => s.kind === 'mobile')
  if (p.cover.kind === 'mobile') {
    const phones = heroShots(p)
    return (
      <div className={`mx-auto grid gap-3 sm:gap-8 ${phones.length > 2 ? 'grid-cols-3 lg:px-24' : 'max-w-[44rem] grid-cols-2'}`}>
        {phones.map((s, i) => (
          <ScreenshotFrame key={s.base} shot={s} priority={i === 0} className={['', 'mt-10 sm:mt-20', 'mt-20 sm:mt-40'][i]} sizes="(min-width: 1024px) 24vw, 31vw" />
        ))}
      </div>
    )
  }
  return (
    <div className="relative">
      <ScreenshotFrame shot={p.cover} priority sizes="(min-width: 1520px) 1420px, 100vw" className="hidden sm:block" />
      {/* Phones lead with the product's own phone screen rather than a shrunken desktop. */}
      {phone && <ScreenshotFrame shot={phone} priority className="mx-auto w-[74%] max-w-[340px] sm:hidden" sizes="74vw" />}
      {phone && (
        <ScreenshotFrame
          shot={phone}
          className="absolute -bottom-12 right-6 hidden w-[19%] sm:block lg:-right-6"
          sizes="19vw"
        />
      )}
    </div>
  )
}

function Header({ p }: { p: FeaturedProject }) {
  const light = p.theme === 'orenia'
  const soft = light ? 'text-ink-soft' : 'text-white/80'
  return (
    <header className={`relative overflow-x-clip ${themeClass[p.theme]}`}>
      {p.theme === 'wolei' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[30%] h-[80%] w-[110%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(194,71,168,0.32),transparent)]"
        />
      )}
      <div className="wrap relative pb-24 pt-10 sm:pt-14">
        <BackLink />
        <p className={`mt-10 text-small font-semibold ${soft}`}>{p.category}</p>
        <h1 className="display mt-3 text-mega">{p.title}</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <p className={`max-w-[46ch] text-lede lg:col-span-6 ${light ? 'text-ink' : 'text-white'}`}>{p.tagline}</p>
          <dl className={`grid grid-cols-2 gap-x-6 gap-y-4 text-small lg:col-span-5 lg:col-start-8 ${soft}`}>
            {(
              [
                ['Status', p.status.label],
                ['Period', p.period],
                ['Role', p.role],
                ['Platform', p.platform],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="font-semibold">{k}</dt>
                <dd className={`mt-1 ${light ? 'text-ink' : 'text-white'}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-solid mt-10">
            Visit {new URL(p.liveUrl).host}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <div className="mt-16">
          <HeroMedia p={p} />
        </div>
      </div>
    </header>
  )
}

/** Shots shown in the header; the pinned shot is kept for its own section. */
function heroShots(p: FeaturedProject): Shot[] {
  return [p.cover, ...p.previews].filter((s) => s.base !== p.pinned.shot.base).slice(0, 3)
}

/** Every image appears once per page: the gallery skips what the header and the pinned section show. */
function galleryShots(p: FeaturedProject): Shot[] {
  const used = new Set([...heroShots(p), p.pinned.shot].map((s) => s.base))
  return p.gallery.filter((s) => !used.has(s.base))
}

/** Desktop shots stand alone; consecutive phone shots sit together. */
function groupShots(shots: Shot[]): Shot[][] {
  const groups: Shot[][] = []
  for (const s of shots) {
    const last = groups[groups.length - 1]
    if (s.kind === 'mobile' && last?.[0].kind === 'mobile') last.push(s)
    else groups.push([s])
  }
  return groups
}

function Caption({ shot, light }: { shot: Shot; light: boolean }) {
  if (!shot.caption) return null
  return <figcaption className={`mt-3 max-w-[60ch] text-small ${light ? 'text-ink-soft' : 'text-white/80'}`}>{shot.caption}</figcaption>
}

function PhoneRow({ shots, light }: { shots: Shot[]; light: boolean }) {
  return (
    <div className={`mx-auto grid gap-5 sm:gap-10 ${shots.length > 1 ? 'max-w-[46rem] grid-cols-2' : 'max-w-[22rem]'}`}>
      {shots.map((s) => (
        <figure key={s.base}>
          <ScreenshotFrame shot={s} sizes="(min-width: 768px) 22rem, 45vw" />
          <Caption shot={s} light={light} />
        </figure>
      ))}
    </div>
  )
}

/*
 * Each product gets its own gallery rhythm:
 * Agoyin and Wolei lead with an edge-to-edge image (appetite; stage); ORENIA is a measured grid on its
 * gold rules; the calorie tracker is a single phone study set against its note.
 */
function Gallery({ p }: { p: FeaturedProject }) {
  const light = p.theme === 'orenia'
  const shots = galleryShots(p)
  const groups = groupShots(shots)
  const [first, ...rest] = groups

  if (p.theme === 'cal') {
    const s = shots[0]
    if (!s) return null
    return (
      <section aria-label="Screens" className={themeClass.cal}>
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="mx-auto w-[70%] max-w-[22rem] lg:col-span-4 lg:col-start-2 lg:w-full">
            <ScreenshotFrame shot={s} sizes="(min-width: 1024px) 22rem, 70vw" />
          </div>
          <p className="display text-big lg:col-span-6 lg:col-start-7">{s.caption}</p>
        </div>
      </section>
    )
  }

  if (p.theme === 'orenia') {
    return (
      <section
        aria-label="Screens"
        className={`${themeClass.orenia} ${oreniaGrid}`}
      >
        <div className="wrap grid gap-x-8 gap-y-14 py-20 md:grid-cols-2 lg:py-28">
          {groups.map((g) =>
            g[0].kind === 'mobile' ? (
              <div key={g[0].base} className="md:col-span-2">
                <PhoneRow shots={g} light />
              </div>
            ) : (
              <figure key={g[0].base}>
                <ScreenshotFrame shot={g[0]} sizes="(min-width: 768px) 46vw, 100vw" />
                <Caption shot={g[0]} light />
              </figure>
            ),
          )}
        </div>
      </section>
    )
  }

  return (
    <section aria-label="Screens" className={`relative overflow-x-clip ${themeClass[p.theme]}`}>
      {first?.[0].kind === 'desktop' && (
        <figure className="pt-0">
          <ScreenshotFrame shot={first[0]} bare imgClassName="h-auto w-full" sizes="100vw" />
          <div className="wrap">
            <Caption shot={first[0]} light={light} />
          </div>
        </figure>
      )}
      <div className="wrap space-y-16 py-16 lg:space-y-24 lg:py-24">
        {(first?.[0].kind === 'mobile' ? groups : rest).map((g, i) =>
          g[0].kind === 'mobile' ? (
            <PhoneRow key={g[0].base} shots={g} light={light} />
          ) : (
            <figure key={g[0].base} className={`lg:w-[78%] ${i % 2 ? 'lg:ml-auto' : ''}`}>
              <ScreenshotFrame shot={g[0]} sizes="(min-width: 1024px) 78vw, 100vw" />
              <Caption shot={g[0]} light={light} />
            </figure>
          ),
        )}
      </div>
    </section>
  )
}

function Featured({ project: p }: { project: FeaturedProject }) {
  usePageMeta(`${p.title} — Case study — Oluwole Olusi`, p.tagline, `/work/${p.slug}`)
  const [lead, ...challengeRest] = p.challenge

  return (
    <>
      <Header p={p} />

      <div className="border-b-2 border-ink bg-paper">
        <p className="wrap py-6 leading-relaxed text-ink-soft">
          <strong className="mr-2 bg-mark px-1.5 font-semibold text-ink">{p.status.label}</strong>
          {p.status.note}
        </p>
      </div>

      {/* The problem: context in prose, the core challenge stated large. */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="lg:col-span-5">
          <h2 className="text-small font-semibold text-ink-soft">Context</h2>
          <Paras items={p.context} className="mt-4 text-lede" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-small font-semibold text-ink-soft">Challenge</h2>
          <p className="display mt-4 text-big">{lead}</p>
          {challengeRest.length > 0 && <Paras items={challengeRest} className="mt-6 text-ink-soft" />}
        </div>
      </section>

      {/* Signature: the decisions, pinned to the interface they shaped. */}
      <section aria-labelledby="pinned-title" className="border-t-2 border-ink py-20 lg:py-28">
        <div className="wrap">
          <h2 id="pinned-title" className="display max-w-[18ch] text-huge">
            Decisions, pinned to the interface.
          </h2>
          <div className="mt-14">
            <Pinned pinned={p.pinned} />
          </div>
          <h3 className="mt-24 text-small font-semibold text-ink-soft">The calls that shaped it</h3>
          <ul className="mt-6 grid gap-x-10 border-t-2 border-ink md:grid-cols-2">
            {p.decisions.map((dcs) => (
              <li key={dcs.title} className="border-b border-line py-7">
                <h4 className="text-[1.3rem] font-semibold leading-tight">{dcs.title}</h4>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-ink-soft">{dcs.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Gallery p={p} />

      <div className="py-8">
        <Block title="What was built">
          <List items={p.built} />
        </Block>
        <Block title="Design">
          <List items={p.design} />
        </Block>
        <Block title="Engineering">
          <List items={p.engineering} />
          <p className="mt-6 text-small text-ink-faint">{p.stack.join(', ')}</p>
        </Block>
      </div>

      {/* Who did what, in the same three-part model as the homepage approach. */}
      <section aria-labelledby="who-title" className="wrap py-16 lg:py-24">
        <h2 id="who-title" className="display text-huge">
          Who did what
        </h2>
        <dl className="mt-12 grid gap-3 lg:grid-cols-3">
          <div className="bg-mark p-7">
            <dt className="text-small font-semibold">I owned</dt>
            <dd className="mt-3 text-[1.15rem] leading-snug">{p.ai.owned}</dd>
          </div>
          <div className="border-2 border-ink p-7">
            <dt className="text-small font-semibold">AI agents helped with</dt>
            <dd className="mt-3 text-[1.15rem] leading-snug">{p.ai.assisted}</dd>
          </div>
          <div className="on-dark bg-room p-7 text-room-text">
            <dt className="text-small font-semibold text-room-soft">How it was verified</dt>
            <dd className="mt-3 text-[1.15rem] leading-snug">{p.ai.verified}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="outcome-title" className="wrap grid gap-8 pb-24 pt-8 lg:grid-cols-12 lg:gap-10 lg:pb-32">
        <h2 id="outcome-title" className="display text-big lg:col-span-4">
          Outcome
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="space-y-4">
            {p.outcome.map((o) => (
              <li key={o} className="display text-[1.7rem] leading-[1.08] sm:text-[2.1rem]">
                {o}
              </li>
            ))}
          </ul>
          {p.liveUrl ? (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link mt-10 inline-block text-[1.15rem] font-semibold">
              {new URL(p.liveUrl).host}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <p className="mt-10 text-ink-soft">
              This is a private application, so there is no public link or source. All screenshots use synthetic data.
            </p>
          )}
        </div>
      </section>
    </>
  )
}

/* ---------- Concept build ---------- */

function Concept({ project: p }: { project: ConceptProject }) {
  usePageMeta(`${p.title} — Concept build — Oluwole Olusi`, p.description, `/work/${p.slug}`)
  return (
    <>
      <header className="wrap pb-14 pt-10 sm:pt-14">
        <BackLink />
        <p className="mt-10 text-small font-semibold text-ink-soft">{p.category}</p>
        <h1 className="display mt-3 text-mega">{p.title}</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-[46ch] text-lede lg:col-span-6">{p.description}</p>
          <p className="max-w-[52ch] text-ink-soft lg:col-span-5 lg:col-start-8">
            <strong className="mr-2 bg-mark px-1.5 font-semibold text-ink">Concept build</strong>
            {p.limits}
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={p.demoPath} className="btn-solid">
            Open the demo
          </a>
          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold">
            View source on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </header>

      <div className="wrap">
        <ScreenshotFrame shot={p.shots.primary} priority sizes="(min-width: 1520px) 1420px, 100vw" />
      </div>

      <div className="py-8">
        <Block title="Objective">
          <Paras items={[p.objective]} className="text-lede" />
        </Block>
        <Block title="What was built">
          <Paras items={[p.whatWasBuilt]} />
        </Block>
      </div>

      <div className="wrap grid gap-6 sm:grid-cols-2">
        <ScreenshotFrame shot={p.shots.secondary} sizes="(min-width: 640px) 50vw, 100vw" />
        <ScreenshotFrame shot={p.shots.interaction} sizes="(min-width: 640px) 50vw, 100vw" />
      </div>

      <Block title="Practised" wide>
        <div className="grid gap-10 sm:grid-cols-[1fr_12rem]">
          <div>
            <List items={p.capabilities} />
            <p className="mt-6 text-small text-ink-faint">{p.technologies.join(', ')}</p>
          </div>
          <ScreenshotFrame shot={p.shots.mobile} className="mx-auto w-[12rem]" sizes="12rem" />
        </div>
      </Block>
    </>
  )
}
