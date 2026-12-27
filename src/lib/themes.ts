import type { FeaturedProject } from '../types'

/*
 * Project environments. The portfolio stays neutral; each featured project's chapter and case study
 * borrow that product's own palette. `on-dark` switches focus rings and buttons for dark surfaces.
 */
export const themeClass: Record<FeaturedProject['theme'], string> = {
  agoyin: 'on-dark bg-agoyin text-white',
  cal: 'on-dark bg-cal text-white',
  orenia: 'bg-orenia text-orenia-ink',
  wolei: 'on-dark bg-wolei text-white',
}

// ORENIA's chapter sits on its own architectural grid, drawn in the product's gold.
export const oreniaGrid =
  'bg-[linear-gradient(to_right,rgba(156,122,51,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(156,122,51,0.22)_1px,transparent_1px)] bg-[size:72px_72px]'

