# Visual overhaul V2: progress and acceptance

Branch `portfolio/visual-art-direction-2026` from `origin/main` 59d856a (production deploy 6b313f59). Netlify target `lucky-kleicha-c3637e` / `d4c4b203-2707-4c9d-919a-dea328b259cd`.

## Thesis

**The work is part of the sentence.** A neutral, typographic portfolio system in which the real products supply the colour, the image and the proof. See `VISUAL-DIRECTION.md`.

## Acceptance criteria

Visual
- [x] Hero: the specimen headline with the portrait as “I” and real work set inline; legible message in under 3 s; CTA visible on first screen at 1440×1000 and 390×844.
- [x] Four featured projects each get a full-width chapter in their own product environment, with large, legible real screens.
- [x] Case studies carry pinned decisions on real screenshots, plus a project-specific gallery treatment. No two case studies have the same gallery rhythm.
- [x] Approach is a diagram of who owns each stage (human judgement vs agents), not a card row.
- [x] About gives the portrait authority (dark room, dissolving edge).
- [x] Contact is a designed final movement; the form stays plain and comfortable.
- [x] No reflexive italic accent word, sparkle, decorative 01/02 prefixes, eyebrow on every heading, pill-per-field, identical card grids, glows or glass.

Mobile
- [x] The specimen headline is recomposed for a tall viewport, not shrunk; chips stay recognisable.
- [x] Chapters use phone captures and closer crops; no desktop 3D scaled down.
- [x] All primary touch targets ≥ 44 px; no hover-only information.
- [x] Checked at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1728.

Functional regression
- [x] All 12 routes, direct load and refresh; 404 and redirect; demos byte-identical; Netlify form fields match; nav, menu, skip link; per-route meta, sitemap, robots, OG.

Accessibility
- [x] axe WCAG 2.2 AA zero violations on all routes and viewports; contrast checked for every new surface; visible focus; reduced motion gives a complete static site.

Performance
- [x] Lighthouse mobile ≥ 90 locally on home, work and a case study; A11y/BP/SEO 100; CLS ≤ 0.1; no WebGL; fonts subset and preloaded.

Deployment
- [x] Clean install, lint, typecheck, build, e2e green; build scan clean; push branch; fast-forward `main`; Netlify deploy ready; production smoke and screenshots; production Lighthouse sample.

## Log

- 27 Dec: preflight passed (main unprotected, deploy unlocked, site verified). Live audit captured. References inspected (12 sites). Three hero territories prototyped and rendered at 1440, 1024 and 390. B selected, with C's pinned decisions and A's dark portrait room as supporting devices.
- 27 Dec: system built (Bricolage Grotesque and Newsreader subset and self-hosted; Fraunces, Instrument Sans and Plex removed). Specimen hero, four themed chapters, approach lanes, pinned case-study decisions, concept index, dark About and Contact rooms.
- 27 Dec: critique passes at 1440 and 390, then every route. Agoyin phone moved clear of the storefront headline; Wolei chapter recomposed as a poster (it read as page chrome when full-width); pins offset beside the controls they annotate instead of covering them.
- 27 Dec: sweep at all nine widths, with no overflow. e2e 112 passed (new tests for the hero sentence, lanes, pins and motion). Lighthouse mobile 97–100 with A11y, BP and SEO at 100 and CLS 0; `/work` LCP down from 2.5 s to 0.8 s.
- 27 Dec: shipped. `main` fast-forwarded 59d856a → 79bb43d; Netlify deploy `6b315630d8797993a86bd0f8` ready. Production: all routes 200, same asset hashes as the local build, no prototypes shipped, font cache headers intact. e2e against production: 112 passed. Lighthouse mobile on production home over five runs: 89–98, median 94 (the previous deploy, measured the same way, had a median of 83). Rollback target: deploy `6b313f599be7c5e2a473c6f5` (commit 59d856a).
