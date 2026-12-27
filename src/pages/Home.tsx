import { Link } from 'react-router-dom'
import { featuredProjects, getProjectBySlug } from '../data/projects'
import { capabilities, owner, toolbox } from '../data/site'
import Specimen from '../components/home/Specimen'
import Lanes from '../components/home/Lanes'
import Chapter from '../components/project/Chapter'
import ConceptIndex from '../components/project/ConceptIndex'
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
      {/* Opening: the claim, with the person and the products inside the sentence. */}
      <section className="wrap pb-16 pt-8 sm:pt-12 lg:pb-20 lg:pt-14">
        <p className="mb-6 text-small font-semibold text-ink-soft sm:mb-8">
          {owner.title}, {owner.location}
        </p>
        <Specimen />
        <div className="mt-12 grid gap-8 border-t-2 border-ink pt-6 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-[36ch] text-lede lg:col-span-5">
            I shape the product, design the experience and engineer the system — using AI as leverage, not a substitute
            for judgement.
          </p>
          <p className="max-w-[34ch] text-ink-soft lg:col-span-3">
            Two products live, one in acceptance testing, one in daily private use.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end lg:self-start">
            <Link to="/work" className="btn-solid">
              See the work
            </Link>
            <Link to="/contact" className="btn-line">
              Start a conversation
            </Link>
          </div>
        </div>
      </section>

      {/* Selected work: each project in its own environment. */}
      <section id="work" aria-labelledby="work-title">
        <div className="wrap grid gap-10 pb-14 pt-6 lg:grid-cols-12 lg:pb-20">
          <h2 id="work-title" className="display text-huge lg:col-span-7">
            Four products, each at an honest stage.
          </h2>
          <ol className="self-end lg:col-span-4 lg:col-start-9">
            {featuredProjects.map((p, i) => (
              <li key={p.slug} className="border-b border-line first:border-t-2 first:border-t-ink">
                <a href={`#${p.slug}`} className="flex min-h-[52px] items-center justify-between gap-4 py-2 font-semibold hover:bg-mark">
                  <span>
                    <span className="tabular mr-3 text-ink-faint" aria-hidden="true">
                      {i + 1}
                    </span>
                    {p.title}
                  </span>
                  <span className="text-small font-normal text-ink-soft">{p.status.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        {featuredProjects.map((p, i) => (
          <Chapter key={p.slug} p={p} index={i} total={featuredProjects.length} />
        ))}
      </section>

      {/* Approach: who owns each stage. */}
      <section id="approach" aria-labelledby="approach-title" className="py-24 sm:py-32">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="approach-title" className="display text-huge lg:col-span-7">
              AI gives me leverage. Fundamentals give it direction.
            </h2>
            <div className="prose-col max-w-[52ch] text-ink-soft lg:col-span-4 lg:col-start-9 lg:self-end">
              <p>
                I was already designing interfaces and building with React before AI coding agents became part of
                everyday development. That foundation shapes how I work with them now: I know what to ask for, what to
                question, what to refine, and how to verify the result.
              </p>
              <p className="font-semibold text-ink">
                The agents write a lot of the code. The product decisions, the rules, the review and the final call stay
                with me.
              </p>
            </div>
          </div>
          <div className="mt-16 lg:mt-20">
            <Lanes />
          </div>
        </div>
      </section>

      {/* Capabilities, each tied to the work that proves it. */}
      <section aria-labelledby="bring-title" className="bg-paper-deep py-24 sm:py-28">
        <div className="wrap">
          <h2 id="bring-title" className="display text-big">
            Problems I am good at solving.
          </h2>
          <ul className="mt-12 border-t-2 border-ink">
            {capabilities.map((c) => {
              const proof = getProjectBySlug(c.seen)
              return (
                <li key={c.title} className="grid gap-3 border-b border-ink/15 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                  <h3 className="display text-[2rem] leading-none sm:text-[2.6rem] lg:col-span-5">{c.title}</h3>
                  <p className="max-w-[48ch] text-ink-soft lg:col-span-4">{c.body}</p>
                  {proof && (
                    <Link to={`/work/${proof.slug}`} className="link justify-self-start font-semibold lg:col-span-3 lg:justify-self-end">
                      Seen in {proof.title}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="mt-10 max-w-[80ch] text-small text-ink-soft">
            <span className="font-semibold text-ink">Working with:</span> {toolbox.join(', ')}.
          </p>
        </div>
      </section>

      {/* About: the portrait gets the room it deserves. */}
      <section aria-labelledby="about-title" className="on-dark relative overflow-hidden bg-room text-room-text">
        <div className="wrap grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="-mx-5 sm:-mx-8 lg:col-span-6 lg:mx-0 lg:-ml-12">
            <Portrait className="[mask-image:radial-gradient(75%_75%_at_55%_42%,#000_50%,transparent_100%)]" />
          </div>
          <div className="pb-20 lg:col-span-6 lg:pb-28 lg:pt-28">
            <h2 id="about-title" className="display text-huge">
              Curious first. A designer’s eye, an engineer’s habits.
            </h2>
            <p className="mt-8 max-w-[52ch] text-room-soft">
              I started taking computers apart as a kid, picked up graphic design as a practical skill, and found the two
              were never really separate. Composition and hierarchy made my code better; building real interfaces made my
              design sharper. Now I bring both to products that have to work for real people and real businesses.
            </p>
            <Link to="/about" className="link mt-8 inline-block font-semibold">
              More about me
            </Link>
          </div>
        </div>
      </section>

      {/* Earlier experiments: secondary, honest, intact. */}
      <section aria-labelledby="experiments-title" className="py-24 sm:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 id="experiments-title" className="display text-big lg:col-span-6">
              Earlier experiments
            </h2>
            <p className="max-w-[48ch] text-ink-soft lg:col-span-5 lg:col-start-8">
              Complete frontend demos from before the work above. They run in your browser with demo data; none of them is
              connected to a real backend.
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
