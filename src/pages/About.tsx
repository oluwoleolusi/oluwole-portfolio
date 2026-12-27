import { Link } from 'react-router-dom'
import { owner, toolbox } from '../data/site'
import Portrait from '../components/ui/Portrait'
import ContactClose from '../components/ui/ContactClose'
import { usePageMeta } from '../lib/usePageMeta'

const principles = [
  {
    title: 'Ownership end to end',
    body: 'A polished interface is only one part of a good product. The workflows, the data, reliability and the details behind it matter just as much, and I stay responsible for all of it.',
  },
  {
    title: 'Rules before screens',
    body: 'I write down what has to be true — who pays what, who can see what, what happens when something fails — before anything is designed or built.',
  },
  {
    title: 'Honest status',
    body: 'Built, tested locally, deployed and in production are different states. I say which one a piece of work is in.',
  },
]

export default function About() {
  usePageMeta(
    'About — Oluwole Olusi',
    'Oluwole Olusi is an independent product engineer in Lagos with a foundation in visual design and conventional software development, now building with AI coding agents.',
    '/about',
  )

  return (
    <>
      {/* The dark room: the portrait's own wall becomes the page. */}
      <section className="on-dark relative overflow-hidden bg-room text-room-text">
        <div className="wrap grid lg:grid-cols-12 lg:gap-10">
          <div className="-mx-5 sm:-mx-8 lg:order-2 lg:col-span-6 lg:col-start-7 lg:mx-0 lg:-mr-12">
            <Portrait
              priority
              className="[mask-image:radial-gradient(72%_72%_at_52%_42%,#000_48%,transparent_100%)] lg:[mask-image:radial-gradient(70%_80%_at_55%_45%,#000_45%,transparent_100%)]"
            />
          </div>
          <div className="relative -mt-24 pb-20 sm:-mt-40 lg:order-1 lg:col-span-6 lg:mt-0 lg:self-end lg:pb-28 lg:pt-32">
            <h1 className="display text-mega">Curiosity first. Everything else followed.</h1>
            <p className="mt-8 max-w-[44ch] text-lede text-room-soft">
              I’m an independent product engineer based in {owner.location}. I shape products, design their interfaces and
              engineer the systems behind them.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="wrap grid gap-8 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <h2 id="story-title" className="display text-big lg:col-span-4">
          The story
        </h2>
        <div className="prose-col max-w-[60ch] text-lede lg:col-span-7 lg:col-start-6">
          <p>
            There wasn’t a career plan behind any of this. I started experimenting with computers young, mostly because I
            liked taking things apart to see how they worked, and web development turned out to be the thing that stuck.
            Most of what I know came from building things independently — trying something, breaking it, and figuring out
            why.
          </p>
          <p className="text-ink-soft">
            Graphic design came in alongside that, first as a practical skill rather than an artistic pursuit. Over time it
            became clear the two weren’t really separate: understanding composition, hierarchy and typography made my
            development work better, and building real interfaces made my design instincts sharper.
          </p>
        </div>
      </section>

      <section aria-labelledby="ai-title" className="border-y-2 border-ink bg-paper-deep">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <h2 id="ai-title" className="display text-big lg:col-span-4">
            Working with AI
          </h2>
          <div className="prose-col max-w-[60ch] lg:col-span-7 lg:col-start-6">
            <p className="text-lede">
              I was already designing interfaces and building with React before AI coding agents became part of everyday
              development. That foundation shapes how I work with them now: I know what to ask for, what to question, what
              to refine, and how to verify the result.
            </p>
            <p className="text-ink-soft">
              In practice, the agents write a large share of the code. I write the plan, the business rules and the
              decision log they work from, review what they produce, and decide what ships.{' '}
              <span className="bg-mark px-1 text-ink">
                The advantage isn’t generating code. It is knowing what to keep, what to change and how to prove it works.
              </span>
            </p>
            <Link to="/#approach" className="link inline-block font-semibold">
              See who owns each stage
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="wrap py-20 lg:py-28">
        <h2 id="principles-title" className="display text-big">
          How I hold the work
        </h2>
        <ul className="mt-12 border-t-2 border-ink">
          {principles.map((p) => (
            <li key={p.title} className="grid gap-3 border-b border-line py-8 lg:grid-cols-12 lg:gap-10">
              <h3 className="display text-[2rem] leading-none sm:text-[2.6rem] lg:col-span-5">{p.title}</h3>
              <p className="max-w-[56ch] leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7">{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-[80ch] text-ink-soft lg:col-span-8">
            <span className="font-semibold text-ink">Working with:</span> {toolbox.join(', ')}.
          </p>
          <a
            href={owner.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link justify-self-start font-semibold lg:col-span-4 lg:justify-self-end"
          >
            Public repositories on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <ContactClose />
    </>
  )
}
