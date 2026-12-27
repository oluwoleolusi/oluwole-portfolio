import { Link } from 'react-router-dom'
import { conceptProjects, featuredProjects } from '../data/projects'
import { approachSteps, capabilities, owner, toolbox } from '../data/site'
import FeaturedWork from '../components/project/FeaturedWork'
import ConceptCard from '../components/project/ConceptCard'
import Portrait from '../components/ui/Portrait'
import ContactClose from '../components/ui/ContactClose'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  usePageMeta(
    'Oluwole Olusi — Independent Product Engineer',
    'Oluwole Olusi turns complex ideas into clear, working products: product thinking, design craft and software engineering, using AI as leverage rather than a substitute for judgement.',
    '/',
  )

  return (
    <>
      {/* Hero */}
      <section className="container-folio grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="rise lg:col-span-8">
          <p className="label">
            {owner.title} · {owner.location}
          </p>
          <h1 className="mt-6 max-w-[14ch] text-mega">
            I turn complex ideas into <em className="text-signal">clear, working</em> products.
          </h1>
          <p className="lede mt-8 max-w-[52ch]">
            I shape the product, design the experience and engineer the system — using AI as leverage, not a substitute
            for judgement.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link to="/work" className="btn-primary">
              Explore selected work <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contact" className="btn-secondary">
              Start a conversation
            </Link>
          </div>
        </div>

        <figure className="rise self-end [animation-delay:120ms] lg:col-span-4">
          <Portrait className="max-w-[14rem] sm:max-w-[22rem] lg:max-w-none" priority />
          <figcaption className="mt-4 hidden justify-between gap-4 border-t border-line pt-3 font-mono text-meta uppercase text-ink-faint sm:flex">
            <span>Oluwole Olusi</span>
            <span>Product · Design · Engineering</span>
          </figcaption>
        </figure>
      </section>

      {/* Selected work */}
      <section id="work" aria-labelledby="work-title" className="border-t border-line">
        <div className="container-folio flex flex-col justify-between gap-6 pt-16 sm:flex-row sm:items-end">
          <div>
            <p className="label-signal">Selected work</p>
            <h2 id="work-title" className="mt-4 max-w-[20ch] text-huge">
              Four products, each at an honest stage.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[1rem] leading-relaxed text-ink-soft">
            Live, in development or built for private use. Every label says exactly where the work stands.
          </p>
        </div>
        {featuredProjects.map((project, index) => (
          <FeaturedWork key={project.slug} project={project} index={index} />
        ))}
      </section>

      {/* Approach */}
      <section id="approach" aria-labelledby="approach-title" className="section-pad border-t border-line">
        <div className="container-folio grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label-signal">How I work</p>
            <h2 id="approach-title" className="mt-4 text-huge">
              AI gives me leverage. Fundamentals give it direction.
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p className="body-copy">
              I was already designing interfaces and building with React before AI coding agents became part of everyday
              development. That foundation shapes how I work with them now: I know what to ask for, what to question,
              what to refine, and how to verify the result.
            </p>
            <p className="body-copy">
              The agents write a lot of the code. The product decisions, the rules, the review and the final call stay
              with me.
            </p>
          </div>
        </div>

        <div className="container-folio mt-16">
        <ol className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {approachSteps.map((step, i) => (
            <li key={step.id} className="flex flex-col bg-paper p-6 lg:min-h-[17rem]">
              <span className="font-mono text-meta uppercase text-signal">
                {String(i + 1).padStart(2, '0')} / {step.id}
              </span>
              <h3 className="mt-8 text-[1.4rem] leading-tight">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="bring-title" className="bg-paper-deep">
        <div className="container-folio section-pad grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-signal">What I bring</p>
            <h2 id="bring-title" className="mt-4 text-big">Problems I am good at solving.</h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {capabilities.map((c) => (
                <li key={c.title} className="border-t border-ink/15 py-6">
                  <h3 className="text-[1.35rem] leading-tight">{c.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft">{c.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-meta uppercase leading-loose text-ink-soft">
              <span className="text-ink-faint">Working with — </span>
              {toolbox.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section aria-labelledby="about-title" className="section-pad">
        <div className="container-folio grid gap-10 lg:grid-cols-12">
          <p className="label-signal lg:col-span-4">About</p>
          <div className="lg:col-span-7">
            <h2 id="about-title" className="text-big">
              Curious first. A designer’s eye, an engineer’s habits.
            </h2>
            <p className="body-copy mt-6 max-w-[60ch]">
              I started taking computers apart as a kid, picked up graphic design as a practical skill, and found the two
              were never really separate. Composition and hierarchy made my code better; building real interfaces made my
              design sharper. Now I bring both to products that have to work for real people and real businesses.
            </p>
            <Link to="/about" className="link-arrow mt-8 text-ink">
              More about me <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Earlier experiments */}
      <section aria-labelledby="experiments-title" className="section-pad border-t border-line">
        <div className="container-folio">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="label">Earlier experiments</p>
              <h2 id="experiments-title" className="mt-3 text-[1.9rem] leading-tight sm:text-[2.25rem]">
                Concept builds
              </h2>
            </div>
            <p className="max-w-[46ch] text-[0.95rem] leading-relaxed text-ink-soft">
              Complete frontend demos from before the work above. They run in your browser with demo data; none of them is
              connected to a real backend.
            </p>
          </div>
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
