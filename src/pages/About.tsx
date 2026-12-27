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
      <section className="container-folio grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="label-signal">About</p>
          <h1 className="mt-5 text-huge">
            Curiosity first. <em className="text-signal">Everything else followed.</em>
          </h1>
          <p className="lede mt-8 max-w-[54ch]">
            I’m an independent product engineer based in {owner.location}. I shape products, design their interfaces and
            engineer the systems behind them.
          </p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Portrait priority />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-folio grid gap-6 py-16 lg:grid-cols-12 lg:gap-10">
          <p className="label lg:col-span-3">01 / The story</p>
          <div className="max-w-[62ch] space-y-5 lg:col-span-8 lg:col-start-5">
            <p className="body-copy">
              There wasn’t a career plan behind any of this. I started experimenting with computers young, mostly because I
              liked taking things apart to see how they worked, and web development turned out to be the thing that stuck.
              Most of what I know came from building things independently — trying something, breaking it, and figuring
              out why.
            </p>
            <p className="body-copy">
              Graphic design came in alongside that, first as a practical skill rather than an artistic pursuit. Over time
              it became clear the two weren’t really separate: understanding composition, hierarchy and typography made my
              development work better, and building real interfaces made my design instincts sharper.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-folio grid gap-6 py-16 lg:grid-cols-12 lg:gap-10">
          <p className="label lg:col-span-3">02 / Working with AI</p>
          <div className="max-w-[62ch] space-y-5 lg:col-span-8 lg:col-start-5">
            <p className="body-copy">
              I was already designing interfaces and building with React before AI coding agents became part of everyday
              development. That foundation shapes how I work with them now: I know what to ask for, what to question, what
              to refine, and how to verify the result.
            </p>
            <p className="body-copy">
              In practice, the agents write a large share of the code. I write the plan, the business rules and the
              decision log they work from, review what they produce, and decide what ships. The advantage isn’t generating
              code. It is knowing what to keep, what to change and how to prove it works.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep">
        <div className="container-folio section-pad">
          <p className="label">03 / How I hold the work</p>
          <ul className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="border-t border-ink/15 py-6">
                <h2 className="text-[1.5rem] leading-tight">{p.title}</h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-mono text-meta uppercase leading-loose text-ink-soft">
            <span className="text-ink-faint">Working with — </span>
            {toolbox.join(' · ')}
          </p>
          <a href={owner.github} target="_blank" rel="noopener noreferrer" className="link-arrow mt-8 text-ink">
            Public repositories on GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <ContactClose />
    </>
  )
}
