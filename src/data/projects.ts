import type { ConceptProject, FeaturedProject, Project, Shot } from '../types'

const d = (base: string, alt: string, caption?: string): Shot => ({ base, alt, kind: 'desktop', caption })
const m = (base: string, alt: string, caption?: string): Shot => ({ base, alt, kind: 'mobile', caption })

const AGOYIN = '/images/projects/agoyin-sauce-special'
const CAL = '/images/projects/calorie-tracker'
const ORENIA = '/images/projects/orenia'
const WOLEI = '/images/projects/wolei-sway'

/*
 * Every claim below is taken from the project's own repository, status documents and
 * public deployment as audited on 27 Dec 2026. See docs/PORTFOLIO.md for the evidence map.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    kind: 'featured',
    slug: 'agoyin-sauce-special',
    title: 'Agoyin Sauce Special',
    tagline:
      'A direct-to-consumer store for a Lagos food brand: Ewa Agoyin sauce by the jar for home kitchens and by the litre for food businesses.',
    summary:
      'Storefront, checkout and the operations behind it. Prices, delivery fees and stock are decided on the server, not trusted from the browser.',
    category: 'Commerce / Operations',
    role: 'Product, UX, engineering and delivery',
    platform: 'Responsive web · admin application',
    period: 'Nov–Dec 2026',
    status: {
      label: 'Live',
      note: 'The public storefront is live and deploys from the main branch. Some launch and growth work (affiliate payouts, owner sign-off items) is still in progress.',
    },
    stack: ['React', 'TypeScript', 'Vite', 'Supabase (PostgreSQL, Auth, Storage, Edge Functions)', 'Paystack', 'Netlify'],
    liveUrl: 'https://agoyinsaucespecial.com',
    layout: 'lead',
    theme: 'agoyin',
    pinned: {
      shot: d(`${AGOYIN}/litre`, 'Agoyin litre ordering page: a tub of sauce, the price per litre, a litre selector set to 4, an estimated price of ₦62,600 and an Add to cart button.'),
      pins: [
        { x: 80, y: 70, note: 'An estimate only. The price charged is quoted by PostgreSQL at checkout.' },
        { x: 69, y: 77, note: 'The cart keeps product IDs and quantities, never prices.' },
        { x: 77, y: 44, note: 'Litre orders are made to order, so they carry no stock count of their own.' },
      ],
    },
    cover: d(`${AGOYIN}/home`, 'Agoyin Sauce Special homepage: a dark hero with a plate of Ewa Agoyin and the headline “The taste of Ewa Agoyin, ready when you are.”'),
    previews: [m(`${AGOYIN}/product-mobile`, 'Agoyin product page on a phone, showing the 800g jar, price and a sticky Add to cart bar.')],
    context: [
      'Agoyin Sauce Special sells a ready-to-eat Ewa Agoyin sauce: an 800g jar for home cooks, a made-to-order litre service for caterers and restaurants, bundles, and wholesale supply.',
      'The business needed one site that could sell to all of those buyers, and an operations side for orders, stock and fulfilment.',
    ],
    challenge: [
      'The commercial rules are specific. Delivery is priced by destination and shipment weight. Pay on Delivery is allowed for some orders and refused for others. Bundles have no stock of their own. Litre orders are made to order.',
      'A storefront that calculated any of this in the browser could be manipulated, and would drift from what the business actually charges.',
    ],
    decisions: [
      {
        title: 'The database is the source of truth for money',
        body: 'Line prices, delivery fees, Pay on Delivery eligibility and stock checks run in PostgreSQL functions inside one transaction. The cart only stores product IDs and quantities; checkout shows the server’s quote.',
      },
      {
        title: 'Secrets stay in two small server functions',
        body: 'Only the checkout and payment-webhook Edge Functions hold the service role and the Paystack secret. The browser and Netlify carry public values only.',
      },
      {
        title: 'Payments are idempotent',
        body: 'Checkout takes an idempotency key, and the Paystack webhook is signature-verified and processed once, so a retry or duplicate notification cannot create a second order or double-count stock.',
      },
      {
        title: 'Record demand that could not be served',
        body: 'When checkout is refused for stock, the attempt is recorded as lost demand for the team to review. No order or stock hold is created.',
      },
    ],
    built: [
      'Storefront: home, shop with categories and filters, product pages with a custom litre selector, persistent cart and guest checkout with a live server quote.',
      'Accounts: Google and email/password sign-in, password reset and branded emails.',
      'A separate admin application: role-based navigation, orders, inventory across Lagos locations, fulfilment steps, finance reports and an audit log.',
      'Seasonal campaign pages and server-side offers, used for a Christmas 2026 campaign.',
    ],
    design: [
      'A warm, appetite-first visual system built around the brand’s own photography and logo, with the product and price always visible above the fold.',
      'On phones, a sticky Add to cart bar keeps the main action within reach while the details scroll.',
      'Admin tables turn into labelled lists on small screens, so staff can work from a phone.',
    ],
    engineering: [
      'Row-level security on every table, with business rules in SQL functions that behave the same whichever client calls them.',
      'Database and Edge Function tests run against PostgreSQL in WebAssembly (PGlite), covering migrations, constraints, RLS policies, pricing and webhook signature checks.',
      'Checkout and webhook were exercised against the development project: a client-sent price was ignored, over-stock orders were refused and a duplicate key returned the original order.',
    ],
    ai: {
      assisted: 'Implementation, migrations, tests and documentation, written by Claude Code against a master plan and a numbered decision log.',
      owned: 'Business rules, delivery pricing, what launches when, the visual direction, and every decision recorded in that log.',
      verified: 'Automated database and function tests, live checks against the development project, and a launch checklist that separates verified items from open ones.',
    },
    outcome: [
      'A live storefront at agoyinsaucespecial.com, deployed from the main branch.',
      'Server-side pricing, delivery and stock rules that the client cannot override.',
      'An admin application for orders, stock, fulfilment and reporting.',
    ],
    gallery: [
      d(`${AGOYIN}/range`, 'Agoyin homepage product range: four product cards with prices and Add to cart buttons.', 'The range: jar, litre service and bundles, with availability from the server.'),
      d(`${AGOYIN}/litre`, 'Kitchen Power litre ordering page with a litre selector and an estimated price for four litres.', 'Litre orders for food businesses. The estimate updates with the quantity; the final price comes from the server at checkout.'),
      m(`${AGOYIN}/home-mobile`, 'Agoyin homepage on a phone, with full-width Shop now and Order sauce by the litre buttons.'),
      m(`${AGOYIN}/product-mobile`, 'Agoyin product page on a phone with the sticky Add to cart bar.', 'On phones the main action stays within reach.'),
      d(`${AGOYIN}/shop`, 'Agoyin shop page listing all products with category filter chips.', 'The shop, with filters for sauce, bundles, and beans and oil.'),
    ],
  },
  {
    kind: 'featured',
    slug: 'calorie-tracker',
    title: 'Personal Calorie Tracker',
    tagline:
      'A calorie and weight tracker built for one person to use every day: fast logging, honest numbers, and data that stays on the device unless sync is switched on.',
    summary:
      'One codebase for an Android app and an installable web app. Local-first storage, optional cloud sync, and logging that takes seconds.',
    category: 'Cross-platform app',
    role: 'Product, design and engineering',
    platform: 'Android · installable web app (PWA)',
    period: 'Nov 2026',
    status: {
      label: 'Private build',
      note: 'Version 1 (0.9.0) was released on 24 Nov 2026 and is in personal use on Android and the web. It is not a public product.',
    },
    stack: ['Expo', 'React Native', 'TypeScript', 'SQLite', 'IndexedDB', 'Workbox', 'Supabase', 'Cloudflare Pages'],
    layout: 'phones',
    theme: 'cal',
    pinned: {
      shot: m(`${CAL}/add-food`, 'Add food sheet: recent foods as chips, Food or meal and Total calories fields, and a Fewer options toggle above time, photo and protein fields.'),
      pins: [
        { x: 4, y: 7, note: 'Recent foods are one tap away.' },
        { x: 62, y: 30, note: 'Two fields are required: a name and calories.' },
        { x: 33, y: 40.5, note: 'Time, photo and protein wait behind More options.' },
      ],
    },
    cover: m(`${CAL}/today`, 'Calorie tracker Today screen showing 1,345 kcal eaten and four synthetic diary entries with times and protein.'),
    previews: [
      m(`${CAL}/add-food`, 'Add food sheet with recent foods as one-tap chips, name and calories fields, and More options open for time, photo and protein.'),
      m(`${CAL}/history`, 'History screen with a month calendar marking logged days and the selected day’s entries.'),
    ],
    context: [
      'The brief was deliberately narrow: log what was eaten quickly, track weight, and see trends without the app inventing numbers.',
      'It had to work on an Android phone and an iPhone, including with no signal.',
    ],
    challenge: [
      'Two platforms with very different storage: SQLite on Android, IndexedDB in the browser. The web version needed to work offline and install like an app.',
      'Health data is personal. The app had to be fully usable without an account, and sync had to be a deliberate choice.',
    ],
    decisions: [
      {
        title: 'Local-first, sync second',
        body: 'Records are written to the device first, through shared repositories with separate SQLite and IndexedDB adapters. UUIDs and an outbox make optional cloud sync safe to switch on later.',
      },
      {
        title: 'Two fields, then everything else',
        body: 'Adding food needs a name and calories. Time, photo, protein and saving to Foods sit behind “More options”, and recent foods are one tap away.',
      },
      {
        title: 'No invented numbers',
        body: 'There is no target or “remaining” figure until the user approves one. Days that were not logged are left out of averages instead of being counted as zero.',
      },
      {
        title: 'Offline is designed, not assumed',
        body: 'Expo generates no service worker, so a Workbox precache covers every route chunk, with a controlled prompt when an update is ready.',
      },
    ],
    built: [
      'Today, Add food, History (month and year), Progress and Foods (saved, recent and frequent).',
      'Weigh-ins, calorie targets based on the user’s details, coaching and reminders where the platform supports them.',
      'Optional account and cloud sync with a clear choice on first sign-in: upload this device’s records, or start fresh.',
      'Backup and restore, data export and account deletion.',
    ],
    design: [
      'A quiet, high-contrast interface. The day’s total is the largest thing on screen, and one primary action, Add food, is always at the bottom.',
      'Validation in plain language: a meal time in the future is flagged as “That’s in the future” and can’t be saved.',
      'Every non-tab screen has its own back or close control, because an installed iPhone web app has no browser back button.',
      'System, light and dark appearance.',
    ],
    engineering: [
      '359 automated tests across 30 suites in the latest recorded run, plus SQL tests for the cloud schema and an on-device storage check (34/34) using the phone’s own SQLite driver.',
      'Two-device sync and offline start verified with a synthetic test account; an end-to-end suite against the hosted backend passed 11/11.',
      '27 architecture decision records cover platform, storage, authentication, sync, backup and privacy choices.',
    ],
    ai: {
      assisted: 'Platform research, implementation, tests and the architecture write-ups, produced with Claude Code phase by phase.',
      owned: 'Scope, the product rules (no target until approved, no fabricated weigh-ins), every phase review and all real-device acceptance testing.',
      verified: 'Unit, browser, storage and end-to-end suites, device checks on both phones, and a security review before release.',
    },
    outcome: [
      'Version 1 released and in daily personal use on Android and as an installed web app.',
      'Works fully offline. Cloud sync exists but stays off until the owner chooses to turn it on.',
    ],
    gallery: [
      m(`${CAL}/validation`, 'Add food form showing the message “That’s in the future” under the time, with Save disabled.', 'A future meal time is caught before it is saved.'),
    ],
  },
  {
    kind: 'featured',
    slug: 'orenia',
    title: 'ORENIA',
    tagline:
      'An inventory and business-management application for a jewellery business: catalogue, stock, costing, sales and reporting in one workspace.',
    summary:
      'Business rules enforced in the database, an inventory ledger instead of editable quantities, and permissions down to who can see cost prices.',
    category: 'Business software',
    role: 'Product, data model, UX and engineering',
    platform: 'Responsive web application',
    period: 'Dec 2026',
    status: {
      label: 'In development',
      note: 'The full release is built and deployed for the owner’s acceptance testing. Launch settings (email delivery, sign-up rules, staff invitations) are still outstanding.',
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase (PostgreSQL 17, Auth, Storage)', 'Playwright', 'Vitest'],
    layout: 'split',
    theme: 'orenia',
    pinned: {
      shot: d(`${ORENIA}/receive`, 'ORENIA Receive stock form with nine synthetic jewellery items, quantities, unit prices, allocated cost and landed unit cost columns, and an additional costs section.'),
      pins: [
        { x: 47.5, y: 13, note: 'Receiving posts a ledger movement. On-hand stock is never typed over.' },
        { x: 90, y: 13, note: 'Extra costs are spread across the items, giving each one a landed unit cost.' },
        { x: 41, y: 94, note: 'Transport and customs are capitalised into stock, not lost as expenses.' },
      ],
    },
    cover: d(`${ORENIA}/dashboard`, 'ORENIA dashboard for a synthetic demo business: sales today, this month’s revenue and gross profit, and stock counts including low and out-of-stock items.'),
    previews: [m(`${ORENIA}/mobile`, 'ORENIA dashboard on a phone: New order and Receive stock buttons above sales totals for a synthetic demo business.')],
    context: [
      'A jewellery business needs to know exactly what it holds, what each piece cost and what has been sold. Pieces come in variations, purchases carry extra costs such as transport and customs, and not every member of staff should see cost prices.',
    ],
    challenge: [
      'Inventory numbers have to be trustworthy. If quantities can be typed over, they stop meaning anything.',
      'Money needs care too: weighted-average cost, partial payments, refunds that cannot exceed what was paid, and returns that may or may not go back on the shelf.',
    ],
    decisions: [
      {
        title: 'Quantity is never typed in',
        body: 'Stock is derived from an inventory ledger. Receiving, selling, returning, writing off and counting all post movements, and a reconciliation view flags anything that disagrees.',
      },
      {
        title: 'Rules live in the database',
        body: 'Posting functions, constraints, row-level security and grants enforce the business rules, so nobody can get around them by calling the API directly. RLS is on for all 31 tables.',
      },
      {
        title: 'Cost visibility is a permission',
        body: 'Who may see cost prices is enforced at the database level, not just hidden in the interface, and tested both ways.',
      },
      {
        title: 'Payment status is calculated',
        body: 'Payments are separate records. An order’s payment status is derived from them and cannot be set by hand.',
      },
    ],
    built: [
      'Product catalogue with variations, generated SKUs and private product images served through signed URLs.',
      'Receive Stock with suppliers and capitalised procurement costs; weighted-average costing and cost of goods sold.',
      'Sales, payments, returns and refunds; customers; expenses.',
      'Dashboard, reports and CSV/XLSX exports; roles, permissions, staff invitations and an audit trail.',
    ],
    design: [
      'A calm, dense workspace with its own design system: tokens, an accessible UI kit, and consistent empty, loading and error states.',
      'Navigation that collapses to a phone-friendly shell, so stock and sales can be checked from a phone.',
      'Database errors are translated into plain messages that say what to fix.',
    ],
    engineering: [
      '160 unit and component tests, 58 integration tests against a local Supabase stack (including cost-visibility checks) and 19 Playwright browser journeys, all passing.',
      'Browser journeys fail on any console error. CI runs integration and browser tests on a throwaway local stack, never production credentials.',
      'A build check confirms no service-role credential reaches the bundle; npm audit reports no production vulnerabilities.',
    ],
    ai: {
      assisted: 'Schema, posting functions, interface and test suites, implemented with Claude Code against a staged master plan and written business rules.',
      owned: 'The business rules, the order of work, what “done” means at each stage, and every acceptance decision.',
      verified: 'Unit, integration and browser suites on a local stack, CI on every push, and a handover report that lists exactly what is still manual.',
    },
    outcome: [
      'The planned feature set is implemented and passing every automated suite.',
      'Deployed for acceptance testing; launch configuration remains before real business use.',
    ],
    gallery: [
      d(`${ORENIA}/products`, 'ORENIA product list with SKUs, categories, colours, purchase and selling prices and available stock for synthetic jewellery items.', 'The catalogue. Products with variations show a count and a price range. All data is synthetic.'),
      d(`${ORENIA}/receive`, 'ORENIA Receive stock form with nine items, their quantities and unit prices, and a transport cost allocated across them as a landed unit cost.', 'Receive stock: extra costs such as transport are allocated across the items, giving each a landed unit cost.'),
      d(`${ORENIA}/inventory`, 'ORENIA inventory table with on-hand quantities, minimum levels, stock state badges and retail and cost values.', 'Inventory: quantities come from posted movements, never from a typed number.'),
      m(`${ORENIA}/mobile`, 'ORENIA dashboard on a phone.'),
      m(`${ORENIA}/mobile-products`, 'ORENIA Products screen on a phone with search and filters.'),
      d(`${ORENIA}/variations`, 'ORENIA product page for Tolu Signet Ring with its three size variations, each with its own SKU, prices and stock.', 'Each variation is sold and stocked separately under its own SKU.'),
    ],
  },
  {
    kind: 'featured',
    slug: 'wolei-sway',
    title: 'Wolei Sway',
    tagline:
      'The official website of Wolei Sway, a Lagos-based singer, songwriter and producer: releases, collaborations and a direct line for bookings.',
    summary:
      'An editorial artist site with a real content model: releases, 37 public credits, and a progressive enquiry form, all from structured content.',
    category: 'Artist website',
    role: 'Art direction, content architecture and engineering',
    platform: 'Static website',
    period: 'Nov 2026',
    status: {
      label: 'Live',
      note: 'Live on Netlify from the main branch since 22 Nov 2026. The custom domain is not connected yet.',
    },
    stack: ['Astro', 'React islands', 'TypeScript', 'Custom CSS', 'Content collections', 'Netlify Forms'],
    liveUrl: 'https://woleisway.netlify.app',
    layout: 'dark',
    theme: 'wolei',
    pinned: {
      shot: d(`${WOLEI}/collaborations`, 'Wolei Sway Collaborations page: four featured credits with artwork, roles such as vocals, mixing and mastering, the artist and year, and Apple Music links.'),
      pins: [
        { x: 47.5, y: 69, note: 'Each credit is typed content: role, artist, year and link. A new credit is data, not a new layout.' },
        { x: 62, y: 37, note: 'Artwork on the site is an optimised copy. The originals stay read-only.' },
      ],
    },
    cover: d(`${WOLEI}/home`, 'Wolei Sway homepage: a dark hero with a portrait of the artist in a checked hat and a large script wordmark.'),
    previews: [m(`${WOLEI}/home-mobile`, 'Wolei Sway homepage on a phone, with the portrait above the wordmark and two buttons.')],
    context: [
      'An independent artist needs one place that presents the music properly, gathers credits on other artists’ records and turns interest into bookings.',
    ],
    challenge: [
      'An artist site has to feel like the artist, not like a template, while staying fast and easy to update.',
      'The credits are the proof: 37 collaborations across vocals, writing, mixing and mastering, each needing consistent structure.',
    ],
    decisions: [
      {
        title: 'Content first, code second',
        body: 'Releases, collaborations and services are typed content collections, so a new credit is data, not a new page layout.',
      },
      {
        title: 'Originals are never touched',
        body: 'Original photography and artwork sit in a read-only folder. A script produces optimised copies for the site, and a build check verifies the output.',
      },
      {
        title: 'Static by default, interactive where it earns it',
        body: 'Astro renders static pages; React islands are used only for interactive pieces like the enquiry form.',
      },
      {
        title: 'Form first, no public email',
        body: 'Enquiries start by category and reveal only the fields that category needs, with attachments. Each enquiry arrives with the details its category needs.',
      },
    ],
    built: [
      'Home, Music with individual listen pages per release, Collaborations (37 credits, 4 featured), About, Work With Me and Contact.',
      'A category-first enquiry form on Netlify Forms with attachments, tested by the owner with a real enquiry.',
      'An SEO baseline: titles, descriptions, canonical and social metadata, and a sitemap.',
    ],
    design: [
      'Instrument Serif and Hanken Grotesk, self-hosted, over deep warm blacks that let the photography carry the colour.',
      'Contrast is calculated for every colour token, and reduced-motion preferences are respected.',
      'Separate phone compositions: the portrait leads, the wordmark follows.',
    ],
    engineering: [
      'Static output with an image pipeline and responsive breakpoints; fonts preloaded with metric-matched fallbacks.',
      'Browser QA suites, including WebKit and Firefox smoke tests (202/202), and axe accessibility checks.',
      'A Git-based CMS (Pages CMS) was built and owner-tested on a separate branch. It is not on the live site yet.',
    ],
    ai: {
      assisted: 'Implementation, the asset script, QA suites and documentation, built with Claude Code phase by phase.',
      owned: 'Art direction, copy, which credits to feature, and approval at the end of every phase.',
      verified: 'Automated browser and accessibility suites, plus a QA log that separates owner-tested results from checks the agent ran.',
    },
    outcome: [
      'A live artist website with every release and credit in one place.',
      'The enquiry route works end to end and has received a real enquiry.',
    ],
    gallery: [
      d(`${WOLEI}/music`, 'Wolei Sway Music page with release artwork for “How We Go Do?” and its release date.', 'Music: each release gets its own listen page.'),
      d(`${WOLEI}/collaborations`, 'Wolei Sway Collaborations page with four featured credits, each with artwork, role and an Apple Music link.', 'Featured credits with roles and links.'),
      m(`${WOLEI}/home-mobile`, 'Wolei Sway homepage on a phone: portrait first, then the wordmark and buttons.', 'Phone compositions are designed separately: the portrait leads.'),
      m(`${WOLEI}/music-mobile`, 'Wolei Sway Music page on a phone, with a performance photo behind the heading.'),
      d(`${WOLEI}/release`, 'A Wolei Sway listen page for “How We Go Do?” with artwork, release details and share buttons.'),
    ],
  },
]

const concept = (
  slug: string,
  p: Omit<ConceptProject, 'kind' | 'slug' | 'shots' | 'demoPath' | 'githubUrl'>,
): ConceptProject => {
  const base = `/images/projects/${slug}`
  return {
    kind: 'concept',
    slug,
    ...p,
    shots: {
      primary: d(`${base}/primary`, `${p.title} homepage`),
      secondary: d(`${base}/secondary`, `${p.title} secondary screen`),
      interaction: d(`${base}/interaction`, `${p.title} interaction detail`),
      mobile: m(`${base}/mobile`, `${p.title} on a phone`),
    },
    demoPath: `/demos/${slug}/`,
    githubUrl: `https://github.com/oluwoleolusi/${slug}`,
  }
}

export const conceptProjects: ConceptProject[] = [
  concept('kora', {
    title: 'Kora',
    category: 'Fashion / E-commerce concept',
    description:
      'A fashion storefront concept with product filtering, a working cart and an editorial art direction.',
    objective:
      'Explore what an independent label’s storefront could feel like: considered typography, restrained imagery and shopping mechanics that work end to end on the frontend.',
    whatWasBuilt:
      'Category and price filtering, product pages with size selection, a cart with quantities and totals saved in the browser, and a lookbook section.',
    limits: 'Frontend only. The checkout is a validated demo flow and does not take a real payment.',
    capabilities: ['E-commerce UX', 'Product filtering and sorting', 'Cart flow', 'Editorial art direction'],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'],
  }),
  concept('northstar', {
    title: 'Northstar Creative',
    category: 'Creative studio concept',
    description:
      'A creative-agency concept built around case-study storytelling and deliberately varied editorial layouts.',
    objective:
      'Practise a different register: a studio site that presents case studies, services and process with the discipline an agency would bring to a client.',
    whatWasBuilt:
      'Home, work index, individual case studies, services and studio pages, in a black-and-white system with a single accent colour.',
    limits: 'Frontend only. The contact form validates input but does not send anything.',
    capabilities: ['Case-study storytelling', 'Editorial layout systems', 'Art direction'],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'],
  }),
  concept('taskflow', {
    title: 'TaskFlow',
    category: 'Productivity app concept',
    description:
      'A task and project manager with shared state across Today, Projects, a Kanban board and a calendar.',
    objective:
      'Move from marketing sites to application design: information density, interaction states and state shared across views.',
    whatWasBuilt:
      'Today, My Tasks, Upcoming, Projects, a Kanban board and a calendar, all reading one task model, with filtering, sorting and editing kept consistent across every view.',
    limits: 'No accounts, backend or database. Everything is saved in your own browser.',
    capabilities: ['Application state', 'Filtering, sorting and Kanban', 'Calendar UI', 'Form validation'],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Context API'],
  }),
  concept('lagos-bistro', {
    title: 'Lagos Bistro',
    category: 'Restaurant concept',
    description:
      'A restaurant website concept built around menu discovery, reservations and a calm sense of place.',
    objective:
      'Design a restaurant site where the food and the room do the talking, rather than a template with a menu bolted on.',
    whatWasBuilt:
      'Home, a categorised and filterable menu, about, reservations and contact, with warm neutrals and an editorial serif.',
    limits: 'Frontend only. Reservation and contact requests are validated but not sent anywhere.',
    capabilities: ['Hospitality UX', 'Menu design and filtering', 'Reservation flow', 'Editorial visual design'],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'],
  }),
]

export const projects: Project[] = [...featuredProjects, ...conceptProjects]

export function getProjectBySlug(slug?: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
