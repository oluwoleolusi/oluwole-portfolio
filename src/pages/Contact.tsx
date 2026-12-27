import { owner } from '../data/site'
import ContactForm from '../components/ui/ContactForm'
import { usePageMeta } from '../lib/usePageMeta'

export default function Contact() {
  usePageMeta(
    'Contact — Oluwole Olusi',
    'Tell Oluwole Olusi what you are trying to build: a new product, a business tool, or something half-built that needs finishing.',
    '/contact',
  )

  const item = 'link break-all text-[1.25rem] font-semibold sm:text-[1.4rem]'

  return (
    <section className="on-dark bg-room text-room-text">
      <div className="wrap grid gap-14 pb-24 pt-10 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-32">
        <div className="lg:col-span-6">
          <h1 className="display text-mega">Tell me what you are trying to build.</h1>
          <p className="mt-8 max-w-[40ch] text-lede text-room-soft">
            A few lines on the idea, who it’s for and where it stands is plenty. I’ll reply with next steps.
          </p>

          <dl className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="text-small font-semibold text-room-soft">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${owner.email}`} className={item}>
                  {owner.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small font-semibold text-room-soft">Phone</dt>
              <dd className="mt-2">
                <a href={owner.phoneHref} className={item}>
                  {owner.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small font-semibold text-room-soft">Based in</dt>
              <dd className="mt-2 text-[1.25rem] font-semibold sm:text-[1.4rem]">{owner.location}</dd>
            </div>
          </dl>
        </div>

        {/* The one card on the site: a plain sheet to write on, with its own stable contrast. */}
        <div className="on-light bg-paper p-6 text-ink sm:p-10 lg:col-span-6 lg:-mt-2">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
