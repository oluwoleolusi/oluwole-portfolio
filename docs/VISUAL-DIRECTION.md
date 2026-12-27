# Visual direction: “The work is part of the sentence”

Decided 27 Dec 2026, after an audit of the previous live site, a study of twelve reference sites and three prototyped territories.

## 1. What was wrong before

The previous design was tidy but interchangeable: an italic accent word in the headline, mono eyebrow labels on every section, dot status pills, five equal `01–05` approach cards and equal card grids for capabilities and concepts. The products, which are the strongest evidence, sat inside the same neutral frames as everything else.

## 2. Territories explored

Each was built as a static prototype and rendered at 1440×1000, 1024×768 and 390×844.

| Territory | Idea | Why it was or was not chosen |
| --- | --- | --- |
| A. Darkroom | Wide grotesque on black; the portrait dissolving into darkness; a tilted light table of screens | Atmospheric, but the screens became texture rather than evidence, and the mobile headline fell below the fold |
| **B. Specimen** | A condensed grotesque headline in which the portrait stands in for “I” and real product screens are set inline as words | **Chosen.** The only one where the first screen is itself proof. Most memorable, and it recomposes on a phone instead of shrinking |
| C. Annotated proof | Real screens on a grey bench with handwritten-style pinned notes | Best at explaining decisions, too calm as a first impression |

The final system is B, with C's pins as the case-study device and A's dark portrait room for About.

## 3. Principles

1. **The products supply the colour.** The system itself is paper, ink and one marker yellow. Each featured project brings its own environment: Agoyin red, a calorie-tracker green, ORENIA ivory on a gold 72px grid, Wolei Sway aubergine with stage light taken from the artist's photography.
2. **Evidence is set at a size you can read.** Real screens are shown large, bleeding off the edge where it helps. Nothing is a thumbnail of a thumbnail.
3. **Decisions are pinned to the interface.** Case studies mark the exact control a decision lives in, with the note beside it.
4. **One bold gesture per view.** The hero specimen; the chapter colour; the pinned screen. Everything around it stays quiet.
5. **Honest stage, stated plainly.** Status is a word with a marker highlight, not a coloured dot.

## 4. System

- **Type:** Bricolage Grotesque (variable: opsz 12–96, wght 400–780, wdth 75–100), subset and self-hosted, 113 KB, preloaded. Display settings: `font-stretch: 76%`, weight 740. Newsreader italic (static, 22 KB) is used only for pinned notes, where it reads as the annotation hand.
- **Scale:** `mega` clamp(3.3rem, 9.4vw, 10.75rem) at 0.88 line height, `huge`, `big`, `lede`, `small`.
- **Colour:** paper `#F3F2EE`, ink `#131210` (16.7:1), ink-soft `#4D4B46` (7.8:1), ink-faint `#66635C` (5.4:1), room `#121110` with text `#EEEBE4`, marker `#FFDD33` (pins, highlights, focus and hover only), error `#A3241C` (6.6:1). Project colours as in `tailwind.config.js`. ORENIA gold (3.2:1) and the Wolei glow are used only for rules, lighting and large type.
- **Scopes:** `.on-dark` and `.on-light` switch focus colour and the solid button, so any component works in any room.
- **Focus:** 3px outline in the scope's focus colour, always visible.

## 5. Signature components

| Component | Where | What it does |
| --- | --- | --- |
| `Specimen` | Home hero | The headline as a typographic specimen. Screen-reader text is the plain sentence; the composed version with portrait and product chips is `aria-hidden`. Chips link to their case study for pointer users only (`tabIndex -1`); the same links exist in the work index below. |
| `Chapter` | Home | One full-width chapter per featured project, each with its own layout: Lead (desktop with overlapping phone), Phones (stepped phone row, swipeable on mobile), Split (dashboard and phone on the gold grid), Stage (a poster: the site set back, the name across its lower edge). |
| `Lanes` | Home approach | A two-lane diagram of each stage: my judgement on marker yellow across all five; agent work boxed from stage three onwards, “Not delegated.” in dashed cells before it. |
| `Pinned` | Case studies | A real screen with numbered pins at the exact control, and the notes as an ordered list beside it. Pins are decorative; the list carries the meaning. |
| `ConceptIndex` | Home and Work | The four earlier concepts as a typographic index with a sticky preview that follows hover and focus on large screens, and inline thumbnails on small ones. |

## 6. Mobile

Mobile is composed separately:

- The specimen headline re-breaks into four or five lines, with chips at 0.76em of the type size so they stay recognisable.
- Chapters switch to phone captures or close crops of the desktop screen.
- The calorie phones become a snap-scroll row.
- The menu is a full-screen dark room with display-size links.

Primary targets are at least 44px, and nothing depends on hover.

## 7. Motion

Only two motions, both disabled under `prefers-reduced-motion`:

- **`settle`:** the hero chips settle into place once, on load.
- **`drift`:** a small scroll-linked parallax on chapter images via `animation-timeline: view()`, which is CSS-only and absent in browsers that lack it.

No content is ever hidden waiting for animation, and there is no WebGL.

## 8. Not done, deliberately

- No 3D. The tilted light table of territory A turned evidence into decoration.
- No loaders, cursor effects or page transitions.
- No per-project fonts. The products already carry their own type inside their screenshots.
