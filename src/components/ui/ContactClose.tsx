import { Link } from 'react-router-dom'
import { owner } from '../../data/site'

/** The closing movement: the site ends in the dark room, with one clear next step. The footer continues it. */
export default function ContactClose() {
  return (
    <section aria-labelledby="close-title" className="on-dark bg-room text-room-text">
      <div className="wrap pb-20 pt-24 sm:pt-32 lg:pb-28 lg:pt-40">
        <h2 id="close-title" className="display max-w-[13ch] text-huge">
          Tell me what you are trying to build.
        </h2>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12">
          <p className="max-w-[40ch] text-lede text-room-soft lg:col-span-5">
            A new product, a business tool, or something half-built that needs finishing. Send a short note and I will
            reply with next steps.
          </p>
          <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-7 lg:items-end">
            <Link to="/contact" className="btn-solid">
              Start a conversation
            </Link>
            <a href={`mailto:${owner.email}`} className="link break-all text-[1.15rem] sm:text-[1.4rem]">
              {owner.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
