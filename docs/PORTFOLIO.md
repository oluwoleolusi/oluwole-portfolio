# Portfolio: positioning, system and operations

Internal notes for maintaining oluwoleolusi.live. This repository is public, so nothing here names private repository URLs, backend project identifiers, test accounts or secrets.

Last full overhaul: 27 Dec 2026 (branch `portfolio/autonomous-overhaul-2026`).

## 1. Positioning

- **Identity:** Independent Product Engineer · Lagos, Nigeria. Design foundation, conventional engineering background, AI-native workflow.
- **Hero:** “I turn complex ideas into clear, working products.” Support: “I shape the product, design the experience and engineer the system — using AI as leverage, not a substitute for judgement.”
- **Differentiator line (Approach):** “AI gives me leverage. Fundamentals give it direction.”
- **Conversion line:** “Tell me what you are trying to build.”
- **Rules:** no claim that AI does everything; no metrics, clients or testimonials that aren't in project records; status labels must match reality; no links to private repositories.

## 2. Routes and content model

| Route | Page |
| --- | --- |
| `/` | Hero → Selected work (4) → How I work (`#approach`) → What I bring → About teaser → Earlier experiments (4) → Contact close |
| `/work` | Featured index with status, then concept builds |
| `/work/:slug` | Featured case study (8 numbered sections) or concept page; unknown slug redirects to `/work` |
| `/about`, `/contact` | About; contact form (Netlify Forms) |
| `*` | 404 |

All content is in `src/data/projects.ts` (`FeaturedProject` and `ConceptProject`, see `src/types`) and `src/data/site.ts`. Status labels: `Live`, `In development`, `Private build`, `Concept`, each with a one-sentence note shown on the case study.

Featured layouts (`layout` field) give each project a distinct composition on the homepage: `lead` (large desktop shot with a phone overlay), `phones` (three phone screens), `split` (screen left, text right), `dark` (full-bleed ink band).

### Evidence behind each case study (audited 27 Dec 2026)

| Project | Status shown | Hosting | Evidence used |
| --- | --- | --- | --- |
| Agoyin Sauce Special | Live | Netlify, Git-connected `main`; agoyinsaucespecial.com | Public repo docs (architecture, testing, status, launch checklist, changelog); public storefront |
| Personal Calorie Tracker | Private build | Cloudflare Pages + Android build | Private repo status and architecture docs; release 0.9.0 on 24 Nov 2026 |
| ORENIA | In development | Netlify (CLI deploy for acceptance testing) | Private repo handover and task status; full release on a feature branch, not yet merged |
| Wolei Sway | Live | Netlify, Git-connected `main`; woleisway.netlify.app | Private repo status, QA log and deployment notes; public site |

Deliberately left out: nourisharkfoods.com (a separate site, not built from the Agoyin repository); affiliate payouts and live card payments for Agoyin (not verified live); the Wolei Sway CMS (built on a branch, not on the live site); the calorie tracker's Progress screen and target form (the build carries personal baseline values).

Re-check status labels whenever a project changes stage.

## 3. Design system

- **Type:** Fraunces Variable (display, self-hosted in `public/fonts`, Latin files preloaded), Instrument Sans Variable (body), IBM Plex Mono (metadata labels). Sizes `mega`, `huge`, `big`, `meta` in `tailwind.config.js`.
- **Colour:** paper `#F2EEE5`, paper-deep `#E8E1D3`, ink `#17150F`, ink-soft `#57514A` (6.8:1 on paper), ink-faint `#69625A` (4.6:1, labels only), signal vermilion `#B3361A` (5.1:1), signal-light `#FF8A65` on ink, live green `#2C6E49`.
- **Components:** `.label` / `.label-signal` (mono annotations, `01 / PROBLEM` decision-trace motif), `.btn-primary`, `.btn-secondary`, `.link-arrow`, `.shot` / `.shot-phone` frames, `StatusTag`, `FeaturedWork`, `ConceptCard`, `ScreenshotFrame`, `Portrait`, `ContactClose`.
- **Motion:** a single 700 ms rise on hero entry, hover lifts on images. Everything collapses under `prefers-reduced-motion`. No scroll-driven reveals, so content is never hidden.
- **Accessibility:** skip link, visible focus (vermilion outline), closed mobile menu is `inert` and `visibility: hidden`, Escape closes it, link names include their visible text, form errors move focus to the first invalid field, 24px minimum targets.

## 4. Screenshot inventory

Format: desktop `{name}.webp` 1600×1000 + `{name}-960.webp` + `{name}.jpg`; phone `{name}.webp` 780×1688 + `{name}.jpg`. Captured at 2× from 1440×900 (desktop) and 390×844 (phone) with reduced motion.

| Folder | Images | Source and safety |
| --- | --- | --- |
| `agoyin-sauce-special` | home, range, shop, product, litre, home-mobile, product-mobile | Public storefront, anonymous read-only visit. Every write request blocked (cart tracking, checkout, analytics); the one read-only stock RPC allowed |
| `calorie-tracker` | today, add-food, history, validation | Public web app in a throwaway browser profile, all backend requests blocked, four synthetic meals entered locally. Progress and target screens excluded (personal defaults in the build) |
| `orenia` | dashboard, products, inventory, receive, variations, reports, mobile, mobile-products | Local-only Supabase stack (separate project id and ports), synthetic business “Demo Jewellery Studio”, data entered through the real Receive stock and Sales flows; stack and volumes deleted afterwards |
| `wolei-sway` | home, music, collaborations, release, home-mobile, music-mobile | Public site, read-only |
| `kora`, `lagos-bistro`, `northstar`, `taskflow` | primary, secondary, interaction, mobile | Original JPEGs kept (high quality, accurate); WebP copies added |

Capture scripts were run from a scratch area and are not part of this repository. To recapture: same viewports, `reducedMotion: 'reduce'`, block every non-GET request against live sites, and use synthetic data only.

## 5. Verification (27 Dec 2026)

- `npm ci`, `npm run lint` (no issues), `npm run build` (type-check and build pass).
- `npm run test:e2e`: 84 passed, 4 skipped by design (desktop-only or mobile-only tests), across 1440×1000, 1280×800, 390×844 and 320×640. Covers all 12 routes: one h1, unique title, description and canonical, no horizontal overflow, all visible images load, alt text, no private repo links, axe WCAG 2.2 AA with zero violations, no console errors. Also internal links, 404 and redirects, demo builds served, sitemap, Approach anchor, mobile menu, skip link and focus, contact form validation and an intercepted Netlify submission.
- Lighthouse 13.9.1 lab, local production build (mobile = simulated slow 4G with 4× CPU throttle; desktop preset):

| Route | Mobile P / A / BP / SEO | Mobile LCP · TBT · CLS | Desktop P |
| --- | --- | --- | --- |
| `/` | 94 / 100 / 100 / 100 | 0.8 s · 280 ms · 0 | 100 |
| `/work` | 95–97 / 100 / 100 / 100 | 2.5 s · 120–200 ms · 0 | 100 |
| `/work/orenia` | 97 / 100 / 100 / 100 | 0.8 s · 200 ms · 0 | 100 |
| `/contact` | 100 / 100 / 100 / 100 | 0.8 s · 30 ms · 0 | 100 |

These are lab numbers, not field Core Web Vitals.

- Build output scan: no source maps, `.env` files, keys, JWTs, backend project refs, private repo URLs or test identities.

## 6. Deployment and rollback

- **Netlify site:** `lucky-kleicha-c3637e`, site ID `d4c4b203-2707-4c9d-919a-dea328b259cd`, custom domain `oluwoleolusi.live`. Git-connected; production branch `main`; build `npm run build`; publish `dist`.
- **Deploy:** merge to `main` and push. Netlify builds automatically. Check with `netlify api listSiteDeploys --data '{"site_id":"d4c4b203-2707-4c9d-919a-dea328b259cd","per_page":3}'`.
- **Rollback:** Netlify UI → Deploys → choose the last good deploy → “Publish deploy”. Or with the CLI: `netlify api restoreSiteDeploy --data '{"site_id":"d4c4b203-2707-4c9d-919a-dea328b259cd","deploy_id":"<id>"}'`. Then revert the commit on `main` so the next build doesn't republish it.
- The pre-overhaul production deploy was `6ab48910439b650008e3810b` (commit `c3096ee`).

## 7. Known limitations

- Social previews use one site-wide Open Graph image and description: crawlers don't run JavaScript, so per-route titles reach search engines but not link-preview cards.
- `/work` mobile LCP sits at the 2.5 s lab threshold under simulated slow 4G.
- The four concept demos are compiled builds; `npm run lint` skips `public/demos`.
