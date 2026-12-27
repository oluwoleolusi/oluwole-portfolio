import { Link } from 'react-router-dom'

/*
 * The signature: the claim and its proof in one sentence. The portrait stands in for “I”, and the real
 * products sit beside the words they prove. Screen readers get the plain sentence; the composition is
 * decorative, and each chip is only a pointer shortcut to work that is linked properly further down.
 */
type Chip = { src: string; w: number; h: number; to?: string; label?: string }

const me: Chip = { src: '/images/chips/me.webp', w: 360, h: 447 }
const chips: Record<string, Chip> = {
  complex: { src: '/images/chips/orenia.webp', w: 560, h: 294, to: '/work/orenia', label: 'ORENIA' },
  ideas: { src: '/images/chips/wolei.webp', w: 420, h: 468, to: '/work/wolei-sway', label: 'Wolei Sway' },
  'clear,': { src: '/images/chips/cal.webp', w: 300, h: 325, to: '/work/calorie-tracker', label: 'Calorie Tracker' },
  working: { src: '/images/chips/agoyin.webp', w: 480, h: 372, to: '/work/agoyin-sauce-special', label: 'Agoyin Sauce Special' },
}

const words = ['turn', 'complex', 'ideas', 'into', 'clear,', 'working', 'products.']

function ChipImage({ chip, i }: { chip: Chip; i: number }) {
  return (
    <img
      src={chip.src}
      alt=""
      width={chip.w}
      height={chip.h}
      decoding="async"
      style={{ ['--i' as string]: i, aspectRatio: `${chip.w} / ${chip.h}` }}
      className="settle inline-block h-[0.76em] w-auto rounded-[0.07em] object-cover align-baseline shadow-[0_0.06em_0.16em_rgba(0,0,0,0.25)]"
    />
  )
}

export default function Specimen() {
  let n = 0
  return (
    <h1 className="display text-mega">
      <span className="sr-only">I turn complex ideas into clear, working products.</span>
      <span aria-hidden="true" className="block">
        <ChipImage chip={me} i={n++} />{' '}
        {words.map((word) => {
          const chip = chips[word]
          return (
            <span key={word}>
              {word}{' '}
              {chip && (
                <>
                  <Link
                    to={chip.to!}
                    tabIndex={-1}
                    className="group relative inline-block transition-transform duration-300 ease-settle hover:-translate-y-[0.04em] hover:rotate-[-1.5deg]"
                  >
                    <ChipImage chip={chip} i={n++} />
                    <span className="pointer-events-none absolute left-0 top-full mt-2 hidden whitespace-nowrap bg-ink px-2 py-1 text-[0.95rem] font-semibold tracking-normal text-paper [font-stretch:100%] group-hover:block lg:text-[1rem]">
                      {chip.label}
                    </span>
                  </Link>{' '}
                </>
              )}
            </span>
          )
        })}
      </span>
    </h1>
  )
}
