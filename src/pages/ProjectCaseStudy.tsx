import { Navigate, useParams, Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { getProjectBySlug, projects } from '../data/projects'
import type { ConceptProject, FeaturedProject, Shot } from '../types'
import ScreenshotFrame from '../components/ui/ScreenshotFrame'
import ProjectNav from '../components/project/ProjectNav'
import StatusTag from '../components/project/StatusTag'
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
    <Link to="/work" className="link-arrow text-[0.95rem] text-ink-soft">
      <span className="arrow" aria-hidden="true">←</span> All work
    </Link>
  )
}

/** A numbered section: mono label in the left rail, content on the right. */
function Section({ n, label, title, children }: { n: number; label: string; title?: string; children: ReactNode }) {
  return (
    <section className="container-folio grid gap-6 border-t border-line py-14 sm:py-16 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-3">
        <p className="font-mono text-meta uppercase text-signal lg:sticky lg:top-24">
          {String(n).padStart(2, '0')} / {label}
        </p>
      </div>
      <div className="lg:col-span-8 lg:col-start-5">
        {title && <h2 className="mb-6 text-big">{title}</h2>}
        {children}
      </div>
    </section>
  )
}

function Paras({ items }: { items: string[] }) {
  return (
    <div className="max-w-[64ch] space-y-5">
      {items.map((t) => (
        <p key={t} className="body-copy">
          {t}
        </p>
      ))}
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[64ch] divide-y divide-line border-y border-line">
      {items.map((t) => (
        <li key={t} className="py-4 text-[1.02rem] leading-relaxed text-ink-soft">
          {t}
        </li>
      ))}
    </ul>
  )
}

/** Desktop shots stand alone; consecutive phone shots are grouped to sit side by side. */
function groupShots(shots: Shot[]): Shot[][] {
  const groups: Shot[][] = []
  for (const s of shots) {
    const last = groups[groups.length - 1]
    if (s.kind === 'mobile' && last?.[0].kind === 'mobile') last.push(s)
    else groups.push([s])
  }
  return groups
}

const phoneCols = ['', 'max-w-[20rem] grid-cols-1', 'max-w-[44rem] grid-cols-2', 'grid-cols-2 sm:grid-cols-3']

function Gallery({ groups }: { groups: Shot[][] }) {
  return (
    <div className="container-folio space-y-10 py-6 sm:space-y-14">
      {groups.map((g) =>
        g[0].kind === 'mobile' ? (
          <div key={g[0].base} className="rounded-[14px] bg-paper-deep p-5 sm:p-10">
            <div className={`mx-auto grid gap-4 sm:gap-8 ${phoneCols[Math.min(g.length, 3)]}`}>
            {g.map((s) => (
              <figure key={s.base}>
                <ScreenshotFrame shot={s} />
                {s.caption && <figcaption className="mt-3 text-[0.85rem] leading-snug text-ink-soft">{s.caption}</figcaption>}
              </figure>
            ))}
            </div>
          </div>
        ) : (
          <figure key={g[0].base}>
            <ScreenshotFrame shot={g[0]} sizes="(min-width: 1360px) 1280px, 100vw" />
            {g[0].caption && (
              <figcaption className="mt-3 max-w-[70ch] font-mono text-meta uppercase text-ink-faint">{g[0].caption}</figcaption>
            )}
          </figure>
        ),
      )}
    </div>
  )
}

function Featured({ project: p }: { project: FeaturedProject }) {
  usePageMeta(`${p.title} — Case study — Oluwole Olusi`, p.tagline, `/work/${p.slug}`)
  const meta: [string, ReactNode][] = [
    ['Role', p.role],
    ['Platform', p.platform],
    ['Period', p.period],
    ['Stack', p.stack.join(' · ')],
  ]
  const heroPhones = p.cover.kind === 'mobile'
  const phoneHero = !heroPhones ? p.previews.find((s) => s.kind === 'mobile') : undefined
  const groups = groupShots(p.gallery)
  const half = Math.ceil(groups.length / 2)

  return (
    <>
      <header className="container-folio pb-12 pt-12 sm:pt-16">
        <BackLink />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label">{p.category}</span>
              <StatusTag label={p.status.label} />
            </div>
            <h1 className="mt-5 text-mega">{p.title}</h1>
            <p className="lede mt-6 max-w-[58ch]">{p.tagline}</p>
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                Visit the live site ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          <dl className="grid content-end gap-5 text-[0.95rem] lg:col-span-4">
            {meta.map(([k, v]) => (
              <div key={k} className="border-t border-line pt-3">
                <dt className="label">{k}</dt>
                <dd className="mt-1 leading-relaxed text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-folio">
        {heroPhones ? (
          <div className="grid grid-cols-3 gap-3 rounded-[14px] bg-paper-deep p-4 sm:gap-8 sm:p-12 lg:px-32">
            {[p.cover, ...p.previews].slice(0, 3).map((s, i) => (
              <ScreenshotFrame key={s.base} shot={s} priority={i === 0} className={i === 1 ? 'mt-10' : ''} />
            ))}
          </div>
        ) : (
          <>
            <ScreenshotFrame
              shot={p.cover}
              priority
              sizes="(min-width: 1360px) 1280px, 100vw"
              className={phoneHero ? 'hidden sm:block' : ''}
            />
            {/* Phones get the product's own phone composition instead of a shrunken desktop screen. */}
            {phoneHero && (
              <div className="rounded-[14px] bg-paper-deep px-12 py-8 sm:hidden">
                <ScreenshotFrame shot={phoneHero} />
              </div>
            )}
          </>
        )}
      </div>

      <div className="container-folio mt-10">
        <div className="flex flex-col gap-2 rounded-[10px] border border-ink/15 p-5 sm:flex-row sm:items-start sm:gap-6">
          <p className="label shrink-0 pt-0.5">Status · {p.status.label}</p>
          <p className="text-[0.98rem] leading-relaxed text-ink-soft">{p.status.note}</p>
        </div>
      </div>

      <div className="mt-16">
        <Section n={1} label="Context">
          <Paras items={p.context} />
        </Section>
        <Section n={2} label="Challenge">
          <Paras items={p.challenge} />
        </Section>
        <Section n={3} label="Decisions" title="The calls that shaped it">
          <div className="grid gap-px overflow-hidden rounded-[14px] bg-line sm:grid-cols-2">
            {p.decisions.map((dcs) => (
              <div key={dcs.title} className="bg-paper p-6">
                <h3 className="text-[1.3rem] leading-tight">{dcs.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{dcs.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Gallery groups={groups.slice(0, half)} />

        <Section n={4} label="What was built">
          <Bullets items={p.built} />
        </Section>
        <Section n={5} label="Design">
          <Bullets items={p.design} />
        </Section>

        <Gallery groups={groups.slice(half)} />

        <Section n={6} label="Engineering">
          <Bullets items={p.engineering} />
        </Section>
        <Section n={7} label="AI-assisted workflow" title="Who did what">
          <dl className="grid gap-px overflow-hidden rounded-[14px] bg-line md:grid-cols-3">
            {(
              [
                ['Agents helped with', p.ai.assisted],
                ['I owned', p.ai.owned],
                ['How it was verified', p.ai.verified],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="bg-paper p-6">
                <dt className="label">{k}</dt>
                <dd className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section n={8} label="Outcome">
          <Bullets items={p.outcome} />
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link-arrow mt-8 text-ink">
              {p.liveUrl.replace('https://', '')} ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {!p.liveUrl && (
            <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-faint">
              This is a private application, so there is no public link or source. All screenshots use synthetic data.
            </p>
          )}
        </Section>
      </div>
    </>
  )
}

function Concept({ project: p }: { project: ConceptProject }) {
  usePageMeta(`${p.title} — Concept build — Oluwole Olusi`, p.description, `/work/${p.slug}`)
  return (
    <>
      <header className="container-folio pb-12 pt-12 sm:pt-16">
        <BackLink />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="label">{p.category}</span>
          <StatusTag label="Concept" />
        </div>
        <h1 className="mt-5 text-huge">{p.title}</h1>
        <p className="lede mt-6 max-w-[58ch]">{p.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={p.demoPath} className="btn-primary">
            Open the demo
          </a>
          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link-arrow text-ink">
            View source ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="mt-8 max-w-[64ch] rounded-[10px] border border-ink/15 p-5 text-[0.95rem] leading-relaxed text-ink-soft">
          <span className="label mr-2">Concept build</span>
          {p.limits}
        </p>
      </header>

      <div className="container-folio">
        <ScreenshotFrame shot={p.shots.primary} priority sizes="(min-width: 1360px) 1280px, 100vw" />
      </div>

      <div className="mt-16">
        <Section n={1} label="Objective">
          <Paras items={[p.objective]} />
        </Section>
        <Section n={2} label="What was built">
          <Paras items={[p.whatWasBuilt]} />
        </Section>
      </div>

      <div className="container-folio grid gap-6 py-6 sm:grid-cols-2">
        <ScreenshotFrame shot={p.shots.secondary} sizes="(min-width: 640px) 50vw, 100vw" />
        <ScreenshotFrame shot={p.shots.interaction} sizes="(min-width: 640px) 50vw, 100vw" />
      </div>

      <Section n={3} label="Practised">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto]">
          <div className="space-y-8">
            <Bullets items={p.capabilities} />
            <p className="font-mono text-meta uppercase text-ink-faint">{p.technologies.join(' · ')}</p>
          </div>
          <ScreenshotFrame shot={p.shots.mobile} className="mx-auto w-[12rem]" />
        </div>
      </Section>
    </>
  )
}
