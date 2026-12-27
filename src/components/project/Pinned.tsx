import { useState } from 'react'
import type { PinnedShot } from '../../types'
import ScreenshotFrame from '../ui/ScreenshotFrame'

/*
 * Signature device: design decisions pinned to the real interface they shaped.
 * Numbers tie each marker to its note for everyone; pointing at a note also lifts its marker.
 * The image keeps its own alt text; markers are decorative because the list carries the content.
 */
export default function Pinned({ pinned }: { pinned: PinnedShot }) {
  const [active, setActive] = useState<number | null>(null)
  const mobile = pinned.shot.kind === 'mobile'

  return (
    <figure className={`grid gap-10 ${mobile ? 'lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-16' : 'lg:grid-cols-12 lg:gap-12'}`}>
      <div className={`relative ${mobile ? 'mx-auto w-[78%] max-w-[360px] lg:w-full' : 'lg:col-span-8'}`}>
        <ScreenshotFrame shot={pinned.shot} sizes={mobile ? '(min-width: 1024px) 360px, 78vw' : '(min-width: 1024px) 62vw, 100vw'} />
        {pinned.pins.map((pin, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`pin absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-settle ${active === i ? 'scale-125' : ''}`}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <figcaption className={mobile ? '' : 'lg:col-span-4'}>
        <ol className="space-y-6">
          {pinned.pins.map((pin, i) => (
            <li
              key={i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="grid grid-cols-[2rem_1fr] gap-4"
            >
              <span aria-hidden="true" className="pin">
                {i + 1}
              </span>
              <p className="note text-[1.3rem] leading-snug lg:text-[1.45rem]">
                <span className="sr-only">Note {i + 1}: </span>
                {pin.note}
              </p>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}
