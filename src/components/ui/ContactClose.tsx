import { Link } from 'react-router-dom'
import { owner } from '../../data/site'

export default function ContactClose() {
  return (
    <section aria-labelledby="close-title" className="border-t border-line">
      <div className="container-folio grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
        <h2 id="close-title" className="text-huge lg:col-span-8">
          Tell me what you are trying to build.
        </h2>
        <div className="flex flex-col justify-end gap-5 lg:col-span-4">
          <p className="text-[1rem] leading-relaxed text-ink-soft">
            A new product, a business tool, or something half-built that needs finishing. Send a short note and I will
            reply with next steps.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/contact" className="btn-primary">
              Start a conversation
            </Link>
            <a href={`mailto:${owner.email}`} className="link-arrow text-ink">
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
