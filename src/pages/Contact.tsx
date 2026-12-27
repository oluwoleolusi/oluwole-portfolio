import { owner } from '../data/site'
import ContactForm from '../components/ui/ContactForm'
import { usePageMeta } from '../lib/usePageMeta'

export default function Contact() {
  usePageMeta(
    'Contact — Oluwole Olusi',
    'Tell Oluwole Olusi what you are trying to build: a new product, a business tool, or something half-built that needs finishing.',
    '/contact',
  )

  return (
    <section className="container-folio grid gap-14 pb-24 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <p className="label-signal">Contact</p>
        <h1 className="mt-5 text-huge">Tell me what you are trying to build.</h1>
        <p className="lede mt-6 max-w-[42ch]">
          A few lines on the idea, who it’s for and where it stands is plenty. I’ll reply with next steps.
        </p>

        <dl className="mt-12 space-y-6">
          <div className="border-t border-line pt-4">
            <dt className="label">Email</dt>
            <dd className="mt-2">
              <a href={`mailto:${owner.email}`} className="break-all text-[1.15rem] text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
                {owner.email}
              </a>
            </dd>
          </div>
          <div className="border-t border-line pt-4">
            <dt className="label">Phone</dt>
            <dd className="mt-2">
              <a href={owner.phoneHref} className="text-[1.15rem] text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
                {owner.phone}
              </a>
            </dd>
          </div>
          <div className="border-t border-line pt-4">
            <dt className="label">Based in</dt>
            <dd className="mt-2 text-[1.15rem] text-ink">{owner.location}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-[14px] bg-paper-deep p-6 sm:p-10 lg:col-span-6 lg:col-start-7">
        <ContactForm />
      </div>
    </section>
  )
}
