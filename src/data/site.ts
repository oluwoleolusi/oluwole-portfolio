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

/*
 * The approach as an ownership model: what stays with human judgement and what the agents do.
 * Drawn from the "Who did what" records of the four featured projects.
 */
export const approachSteps = [
  {
    title: 'Frame the problem',
    me: 'Who it is for, what has to be true on day one, and what can wait. Written down before anything is drawn or built.',
    agents: null,
  },
  {
    title: 'Shape the product',
    me: 'Flows, hierarchy, empty and error states, and the business rules behind them, recorded as decisions with reasons.',
    agents: null,
  },
  {
    title: 'Put rules where they belong',
    me: 'Prices, permissions and stock live on the server. Secrets never reach the browser. Data survives a bad connection.',
    agents: 'Draft the schema, functions and migrations against that plan.',
  },
  {
    title: 'Direct the agents',
    me: 'Review every change, push back, and refine.',
    agents: 'Implement against the plan and the decision log.',
  },
  {
    title: 'Prove it works',
    me: 'Real devices, acceptance, and a written status that separates what was tested from what is still assumed.',
    agents: 'Write and run the unit, integration and browser suites.',
  },
]

export const capabilities = [
  {
    title: 'Commerce that holds up',
    body: 'Storefronts, checkout, payments and delivery rules, plus the admin and stock control behind them.',
    seen: 'agoyin-sauce-special',
  },
  {
    title: 'Tools for running a business',
    body: 'Inventory, sales, costing, permissions and reporting for teams that have outgrown spreadsheets.',
    seen: 'orenia',
  },
  {
    title: 'Apps people open every day',
    body: 'Cross-platform, installable and offline-capable, with storage designed so nothing gets lost.',
    seen: 'calorie-tracker',
  },
  {
    title: 'Identity-led websites',
    body: 'Editorial presentation, a clear content model and an asset pipeline that respects the original work.',
    seen: 'wolei-sway',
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
