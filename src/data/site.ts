export const owner = {
  name: 'Oluwole Olusi',
  title: 'Independent Product Engineer',
  location: 'Lagos, Nigeria',
  email: 'oluwole.olusi@gmail.com',
  phone: '+234 814 416 9992',
  phoneHref: 'tel:+2348144169992',
  github: 'https://github.com/oluwoleolusi',
}

export const siteUrl = 'https://oluwoleolusi.live'

export const navLinks = [
  { to: '/work', label: 'Work' },
  { to: '/#approach', label: 'Approach' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// Keep in sync with the hidden Netlify form in index.html.
export const projectTypes = [
  'Website',
  'Web application',
  'E-commerce',
  'Mobile or cross-platform app',
  'Internal business tool',
  'Something else',
]

export const approachSteps = [
  {
    id: 'Problem',
    title: 'Frame the problem',
    body: 'Who it is for, what has to be true on day one, and what can wait. Written down before anything is drawn or built.',
  },
  {
    id: 'Decision',
    title: 'Shape the product',
    body: 'Flows, hierarchy, empty and error states, and the business rules behind them, recorded as decisions with reasons.',
  },
  {
    id: 'Architecture',
    title: 'Put rules where they belong',
    body: 'Prices, permissions and stock live on the server. Secrets never reach the browser. Data survives a bad connection.',
  },
  {
    id: 'Build',
    title: 'Direct the agents',
    body: 'AI coding agents implement against the plan and the decision log. I review the changes, push back, and refine.',
  },
  {
    id: 'Verify',
    title: 'Prove it works',
    body: 'Automated tests, real devices and a written status that separates what was tested from what is still assumed.',
  },
]

export const capabilities = [
  {
    title: 'Commerce that holds up',
    body: 'Storefronts, checkout, payments and delivery rules, plus the admin and stock control behind them.',
  },
  {
    title: 'Tools for running a business',
    body: 'Inventory, sales, costing, permissions and reporting for teams that have outgrown spreadsheets.',
  },
  {
    title: 'Apps people open every day',
    body: 'Cross-platform, installable and offline-capable, with storage designed so nothing gets lost.',
  },
  {
    title: 'Identity-led websites',
    body: 'Editorial presentation, a clear content model and an asset pipeline that respects the original work.',
  },
]

export const toolbox = [
  'React',
  'TypeScript',
  'Supabase / PostgreSQL',
  'Expo / React Native',
  'Astro',
  'Tailwind CSS',
  'Playwright',
  'Netlify',
  'Cloudflare Pages',
  'Figma',
  'Claude Code',
]
