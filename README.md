# Oluwole Olusi — Portfolio

Source for [oluwoleolusi.live](https://oluwoleolusi.live): the portfolio of Oluwole Olusi, independent product engineer.

It presents four featured products (Agoyin Sauce Special, Personal Calorie Tracker, ORENIA, Wolei Sway) as case studies, plus four earlier frontend concept builds (Kora, Northstar Creative, TaskFlow, Lagos Bistro) served as static demos under `/demos/`.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · React Router · Netlify (hosting and Forms) · Playwright and axe (tests)

## Commands

```bash
npm ci               # install from the lockfile
npm run dev          # development server
npm run lint         # ESLint
npm run build        # type-check and production build to dist/
npm run test:e2e     # browser tests against the production build (run `npm run build` first)
npm run check        # lint, build and browser tests
```

The browser tests need Playwright's Chromium once: `npx playwright install chromium`.

## Where things live

| Path | Contents |
| --- | --- |
| `src/data/projects.ts` | All project content: featured case studies and concept builds |
| `src/data/site.ts` | Owner details, navigation, approach steps, capabilities, contact form options |
| `src/pages/` | Home, Work, case study, About, Contact, 404 |
| `src/components/` | Layout, project compositions, screenshot and portrait images, contact form |
| `public/images/projects/<slug>/` | Screenshots: `.webp` (1600w and `-960` for desktop, 780w for phone) with `.jpg` fallbacks |
| `public/demos/` | Compiled concept demo builds. Do not edit; rebuild from each demo's own repository |
| `public/fonts/` | Self-hosted, subset Bricolage Grotesque (preloaded from `index.html`) and Newsreader italic, both SIL OFL |
| `tests/e2e/` | Playwright suite: rendering, accessibility (axe, WCAG 2.2 AA), links, routing, menu, contact form |
| `docs/PORTFOLIO.md` | Positioning, content model, design system, screenshot inventory and deployment notes |

## Contact form

Netlify Forms, with client-side validation and a honeypot. The hidden form in `index.html` must keep the same field names as `src/components/ui/ContactForm.tsx` (a test checks this). The browser tests intercept the submission, so running them never sends a real enquiry.

## Deployment

Netlify builds `main` automatically (`npm run build`, publish `dist`). See `docs/PORTFOLIO.md` for the site identity and rollback steps.
