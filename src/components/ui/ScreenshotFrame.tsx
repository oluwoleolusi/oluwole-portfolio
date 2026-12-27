import type { Shot } from '../../types'

interface Props {
  shot: Shot
  className?: string
  priority?: boolean
  /** Rendered width hint for the browser's srcset choice. */
  sizes?: string
}

/** A real product screenshot: WebP with a JPEG fallback, dimensions reserved to avoid layout shift. */
export default function ScreenshotFrame({ shot, className = '', priority = false, sizes = '(min-width: 1024px) 60vw, 100vw' }: Props) {
  const mobile = shot.kind === 'mobile'
  const [w, h] = mobile ? [780, 1688] : [1600, 1000]

  return (
    <div className={`${mobile ? 'shot-phone' : 'shot'} ${className}`}>
      <picture>
        <source
          type="image/webp"
          srcSet={mobile ? `${shot.base}.webp 780w` : `${shot.base}-960.webp 960w, ${shot.base}.webp 1600w`}
          sizes={mobile ? '(min-width: 1024px) 22vw, 60vw' : sizes}
        />
        <img
          src={`${shot.base}.jpg`}
          alt={shot.alt}
          width={w}
          height={h}
          className="block h-auto w-full"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchpriority: 'high' } : {})}
        />
      </picture>
    </div>
  )
}
