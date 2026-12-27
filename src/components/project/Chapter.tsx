import { Link } from 'react-router-dom'
import type { FeaturedProject } from '../../types'
import ScreenshotFrame from '../ui/ScreenshotFrame'
import { oreniaGrid, themeClass } from '../../lib/themes'

/** A featured project as a full-width chapter in its own product environment, with its real screens large. */
function Text({ p, index, total, poster = false }: { p: FeaturedProject; index: number; total: number; poster?: boolean }) {
  const light = p.theme === 'orenia'
  const soft = light ? 'text-ink-soft' : 'text-white/80'
  const title = (
    <h3 className={`display ${poster ? 'text-mega' : 'mt-4 text-huge'}`}>
      <Link to={`/work/${p.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-[0.12em]">
        {p.title}
      </Link>
    </h3>
  )
  return (
    <div className="relative z-10">
      {poster && title}
      <p className={`text-small font-semibold ${soft} ${poster ? 'mt-6' : ''}`}>
        <span className="tabular">
          {index + 1} of {total}
        </span>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        {p.category}
      </p>
      {!poster && title}
      <p className={`mt-6 max-w-[34ch] text-lede ${light ? 'text-ink' : 'text-white'}`}>{p.summary}</p>
      <dl className={`mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-small ${soft}`}>
        <dt className="font-semibold">Status</dt>
        <dd className={light ? 'text-ink' : 'text-white'}>
          <strong className="font-semibold">{p.status.label}</strong>
          {p.liveUrl && <span>, {new URL(p.liveUrl).host}</span>}
        </dd>
        <dt className="font-semibold">Role</dt>
        <dd>{p.role}</dd>
      </dl>
      <Link to={`/work/${p.slug}`} className="btn-solid mt-9">
        Read the case study<span className="sr-only">: {p.title}</span>
      </Link>
    </div>
  )
}

function Lead({ p, index, total }: Props) {
  const phone = p.previews[0]
  return (
    <div className="wrap grid items-center gap-y-14 pb-28 pt-20 lg:grid-cols-12 lg:gap-x-10 lg:pb-48 lg:pt-32">
      <div className="lg:col-span-5">
        <Text p={p} index={index} total={total} />
      </div>
      <div className="relative -mx-5 sm:-mx-8 lg:col-span-7 lg:mx-0 lg:-mr-[14vw]">
        <ScreenshotFrame shot={p.cover} className="drift rounded-none sm:rounded-[6px]" sizes="(min-width: 1024px) 66vw, 100vw" />
        {phone && (
          <ScreenshotFrame
            shot={phone}
            className="absolute -bottom-16 right-5 w-[34%] sm:right-8 lg:-bottom-[30%] lg:left-[34%] lg:right-auto lg:w-[21%]"
            sizes="(min-width: 1024px) 18vw, 36vw"
          />
        )}
      </div>
    </div>
  )
}

function Phones({ p, index, total }: Props) {
  const phones = [p.cover, ...p.previews]
  return (
    <div className="wrap grid gap-y-12 py-20 lg:grid-cols-12 lg:gap-x-10 lg:py-28">
      <div className="lg:col-span-4 lg:pt-10">
        <Text p={p} index={index} total={total} />
      </div>
      {/* Phones: a swipeable row; desktop: three screens stepped like a day of use. */}
      <ul
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:col-span-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0"
        aria-label={`${p.title} screens`}
        tabIndex={0}
      >
        {phones.map((s, i) => (
          <li key={s.base} className={`w-[64vw] max-w-[300px] shrink-0 snap-center lg:w-auto lg:max-w-none ${['', 'lg:mt-16', 'lg:mt-32'][i]}`}>
            <ScreenshotFrame shot={s} sizes="(min-width: 1024px) 20vw, 64vw" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Split({ p, index, total }: Props) {
  const phone = p.previews[0]
  return (
    <div className={oreniaGrid}>
      <div className="wrap grid items-center gap-y-12 py-20 lg:grid-cols-12 lg:gap-x-10 lg:py-28">
        <div className="relative lg:col-span-7">
          {/* Phones get a close crop of the dashboard instead of a shrunken full screen. */}
          <div className="shot aspect-[4/3] sm:aspect-auto">
            <ScreenshotFrame
              shot={p.cover}
              bare
              imgClassName="h-full w-[175%] max-w-none object-cover object-left-top sm:h-auto sm:w-full"
              sizes="(min-width: 1024px) 56vw, 175vw"
            />
          </div>
          {phone && (
            <ScreenshotFrame
              shot={phone}
              className="drift absolute -bottom-12 right-4 w-[34%] [--drift:12%] sm:w-[24%] lg:-right-10"
              sizes="(min-width: 1024px) 14vw, 34vw"
            />
          )}
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Text p={p} index={index} total={total} />
        </div>
      </div>
    </div>
  )
}

function Stage({ p, index, total }: Props) {
  const phone = p.previews[0]
  return (
    <div className="relative overflow-hidden">
      {/* Stage light taken from the artist's own photography. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] right-[-20%] h-[100%] w-[90%] bg-[radial-gradient(closest-side,rgba(194,71,168,0.36),transparent)]"
      />
      {/* A poster: the capture set back on the right, the name set large across its lower edge. */}
      <div className="wrap relative pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="sm:ml-auto sm:w-[86%] lg:w-[72%]">
          <ScreenshotFrame shot={p.cover} className="drift hidden ring-white/15 sm:block" sizes="(min-width: 1024px) 70vw, 86vw" />
          {phone && <ScreenshotFrame shot={phone} className="mx-auto w-[70%] max-w-[300px] ring-white/15 sm:hidden" sizes="70vw" />}
        </div>
        <div className="relative -mt-8 sm:-mt-16 lg:-mt-24 lg:w-[46%]">
          <Text p={p} index={index} total={total} poster />
        </div>
      </div>
    </div>
  )
}

interface Props {
  p: FeaturedProject
  index: number
  total: number
}

const layouts = { lead: Lead, phones: Phones, split: Split, dark: Stage }

export default function Chapter(props: Props) {
  const Layout = layouts[props.p.layout]
  return (
    <article id={props.p.slug} className={`relative overflow-x-clip ${themeClass[props.p.theme]}`}>
      <Layout {...props} />
    </article>
  )
}
