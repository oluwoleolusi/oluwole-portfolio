import type { Shot } from '../../types'

interface Props {
  shot: Shot
  className?: string
  /** Classes for the image itself, e.g. a crop with object-position. */
  imgClassName?: string
  priority?: boolean
  /** Rendered width hint for the browser's srcset choice. */
  sizes?: string
  /** Drop the frame styling (for compositions that frame the image themselves). */
  bare?: boolean
}

/** A real product screenshot: WebP with a JPEG fallback, dimensions reserved to avoid layout shift. */
export default function ScreenshotFrame({ shot, className = '', imgClassName = 'h-auto w-full', priority = false, sizes, bare = false }: Props) {
  const mobile = shot.kind === 'mobile'
  const [w, h] = mobile ? [780, 1688] : [1600, 1000]
  const frame = bare ? '' : mobile ? 'shot-phone' : 'shot'

  return (
    <div className={`${frame} ${className}`}>
      <picture>
        <source
          type="image/webp"
          srcSet={mobile ? `${shot.base}.webp 780w` : `${shot.base}-960.webp 960w, ${shot.base}.webp 1600w`}
          sizes={sizes ?? (mobile ? '(min-width: 1024px) 24vw, 70vw' : '(min-width: 1024px) 60vw, 100vw')}
        />
        <img
          src={`${shot.base}.jpg`}
          alt={shot.alt}
          width={w}
          height={h}
          className={`block ${imgClassName}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchpriority: 'high' } : {})}
        />
      </picture>
    </div>
  )
}
