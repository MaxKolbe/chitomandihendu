# Chitom & Ihendu: Implementation Plan

> The spec is [setup.md](setup.md), which wins if the two disagree. This file tracks the milestones and progress. Update it before each milestone starts and after it finishes.

## 1. Existing setup

| Area | Current state |
| --- | --- |
| Package manager | npm (`package-lock.json`) |
| Scripts | `dev`, `build` (`tsc -b && vite build` → `dist/`), `lint` (`eslint .`), `preview` |
| Stack | React 19.2, Vite 8, TypeScript 6, ESLint 10 (flat config) |
| Styling | Tailwind CSS **v4.3** through `@tailwindcss/vite`. There is no `tailwind.config`; `src/index.css` only has `@import "tailwindcss"` and a reset. Theme tokens go in an `@theme` block in `index.css`. |
| Path alias | `@/` → `src/` (in `vite.config.ts` and `tsconfig.app.json`) |
| Routing | `react-router-dom` with template pages `Home`, `About`, `Contact` and `Not Found`, plus `MainLayout`, a placeholder `Navbar`/`Footer`, empty `components/ui/{Button,Modal,Input}.tsx` and a commented-out `services/api.ts`. **All of these get removed in M0.** |
| Hosting | `public/_redirects` has `/* /index.html 200`, an SPA fallback for Cloudflare Pages. Keep it. |
| HTML shell | `index.html` has the title "Chitom & Ihendu", `lang="en"` and the default `favicon.svg` |
| Assets | `src/assets/images/carousel-01…05.webp` at 4480×6720 or 4480×5973, 2.3–7.0 MB each (≈22 MB total). `wedding-logo-01.png` at 2000×2000, 172 KB. |
| Git | The owner initializes the repository and **makes every commit**. Claude never commits or pushes. At the end of each milestone it hands over a summary of the changes and a proposed commit message for the owner to review. |

## 2. Decisions agreed with the owner

1. **One page with continuous scrolling.** The seven sections (Hymns removed 2026-12-06) sit on one page with stable anchor IDs and deep links (`/#gallery`). The router and template pages are removed.
2. **The carousel has five photos**: `carousel-01` to `carousel-05`, in file order. This replaces the spec's original "exactly four".
3. **Photos are used as supplied.** The owner converts and optimizes the images before putting them in `src/assets/images`. There is no resize script and no originals folder in the repo.
4. **Colors.** "Wine red" means `burgundy`. The `gray` token is renamed `dark-brown`. The tokens are `burgundy`, `blush`, `ivory`, `dark-brown` and `olive`.
5. **Carousel motion.** Slides crossfade to the next one on a timer, indefinitely. **There is no pause button.**
6. **Logo.** On wide screens it floats at the **top right of the carousel** on an ivory badge, level with the hamburger. On narrow screens it sits at the **right of the sticky header**.
7. **Split ratio.** The wide layout splits **60/40** (carousel/content).
8. **Carousel overlay.** White text at the bottom left of the carousel: the heading "Chitom & Ihendu" (the page `<h1>`) and the paragraph "We’re honoured to celebrate our big day with you. Help us capture every moment with Joy." (owner-supplied copy).

## 3. Component organization (as built in M0)

```text
src/
  main.tsx
  App.tsx                    // SiteShell + sections rendered from config
  index.css                  // Tailwind import, @theme tokens, fonts, base styles
  config/
    sections.ts              // the 7 { id, label, Component } entries, in spec order (single source)
    carousel.ts              // 5 photos: import, alt text, objectPosition
    story.ts                 // Our Story entries ({ heading, body })
    orderOfService.ts        // order of service items, with the two hymns
    gift.ts                  // Support us bank details (placeholders)
    wedding.ts               // ceremony start (3pm WAT, 19 Dec 2026) and date label
  hooks/
    useActiveSection.ts      // scroll-position tracking (rAF-throttled); the last section activates at the page bottom
  components/
    SiteShell.tsx            // split layout (wide) / single column (narrow)
    Carousel.tsx             // one component used in both layouts
    Menu.tsx                 // hamburger button + native <dialog> panel (focus trap, Esc, focus return)
    SectionNav.tsx           // sticky top nav that scrolls horizontally (narrow layout only)
    Logo.tsx                 // logo image; placed by SiteShell (carousel top right on wide, header right on narrow)
    Section.tsx              // <section id> wrapper with its heading (or ownHeading for custom ones)
    Placeholder.tsx          // clearly marked stand-in for unagreed content
    Countdown.tsx            // live days/hours/mins/secs countdown, then an ended message
    FlowerIcon.tsx           // burgundy flower bullet (Order Of Service)
  sections/
    Welcome.tsx  OurStory.tsx  WeddingProgram.tsx  OrderOfService.tsx
    WellWishes.tsx  SupportUs.tsx  Gallery.tsx
  assets/images/             // owner-supplied photos and logo
```

### Layout behavior (summary of setup.md §6)

- **Wide** (custom variant `wide` = `min-width: 64rem` **and** `orientation: landscape`): the carousel panel takes 60% of the width, is `sticky top-0 h-dvh`, and stays in place. The content panel takes 40% and scrolls with the normal page scroll, with no nested scroll container. The hamburger is fixed at the top left of the carousel and the logo floats at its top right, on the same row. The title overlay sits at the bottom left of the carousel. The content panel starts directly with the first section.
- **Narrow** (everything else, including small landscape phones): a single column. The full-width carousel is the first thing on the page and scrolls away. A sticky header holds the hamburger on the left and the logo on the right. The carousel shows the same title overlay at its bottom left. Once the visitor scrolls past the carousel, a sticky `SectionNav` appears with the 8 links, which scroll horizontally. It highlights the active link and scrolls it into view.
- Clicking a menu or nav link scrolls smoothly to that section (instantly under reduced motion), updates the URL hash and the active state, and closes the menu. `scroll-padding-top` on `<html>` keeps headings clear of the sticky header (7.5rem narrow, 2rem wide).

## 4. Provisional decisions for review

| Topic | Proposal |
| --- | --- |
| Split breakpoint | `@custom-variant wide (@media (min-width: 64rem) and (orientation: landscape))`. Adjust after visual review. |
| Fonts | Self-hosted with `@fontsource/parisienne` (400), `@fontsource/cormorant-garamond` (400, 400 italic, 600) and `@fontsource/raleway` (400, 700), using `font-display: swap`. Paragraphs and the countdown use Raleway. |
| Colors | **Confirmed (2026-12-06):** `burgundy #641521`, `blush #E8C4C4`, `ivory #FFFFF0`, `dark-brown #1a1717`, `olive #3F482B`. |
| Carousel timing | Advances every ~6 s with a ~1.2 s crossfade (both adjustable). Under `prefers-reduced-motion` it keeps advancing but swaps slides without the fade. |
| Carousel controls | Subtle prev/next buttons, 5 dot indicators and swipe using pointer events (no library). Keep or remove these after visual review. |
| Image loading | The first slide loads eagerly with `fetchpriority="high"`. The others are requested once the first has loaded, and autoplay waits until the next photo is ready, so no slide is blank during a transition. The carousel container fixes the size (no layout shift), and the crop uses `object-fit: cover` with a focal point for each photo in `config/carousel.ts`. |
| Logo crop | The logo PNG has about 20% empty margin; `Logo.tsx` crops it with CSS. If the re-export is trimmed, change the `w-[165%]` scale to `w-full`. |
| Accessibility note | WCAG 2.2.2 recommends a pause control for content that moves on its own. The owner chose no pause button, and this is recorded as an accepted decision. |

## 5. Milestones

Each milestone gets its own commit, **made by the owner**. Before handing over: run `npm run lint` and `npm run build`, check desktop and mobile layouts, update this file, then give the owner a change summary and the proposed commit message below.

### M0: Shared foundation

- [x] **M0: Theme, shell, carousel, logo and navigation**
- **Commit:** `feat: establish wedding site layout and design system`
- **Depends on:** git initialized by the owner
- **Scope:**
  - [x] Remove `react-router-dom`, `routes/`, `pages/`, `layouts/`, `Navbar`, `Footer`, `components/ui/*` and `services/api.ts`
  - [x] Add the `@theme` color and font tokens, the self-hosted fonts, base typography and the `wide` custom variant
  - [x] Add `config/sections.ts` and `config/carousel.ts`
  - [x] Build `SiteShell` with the wide and narrow layouts
  - [x] Build `Carousel` (indefinite crossfade, no pause button, prev/next, dots, swipe, reduced-motion handling)
  - [x] Build `Menu` (button + native `<dialog>`: keyboard support, Esc closes, focus returns, visible focus)
  - [x] Build `SectionNav` (sticky on narrow screens, scrolls horizontally, keeps the active link in view)
  - [x] Build `useActiveSection` (scroll-position based, with a fallback for the bottom of the page)
  - [x] Add `Logo` (carousel top right on wide, header right on narrow) and the carousel title overlay
  - [x] Add 8 empty section anchors marked as placeholders
- **Acceptance criteria:**
  - Deep links such as `/#gallery` scroll to the right section on load
  - Menu and nav links scroll to their section, set the active state and close the menu
  - Headings are never hidden under the sticky header
  - The last section (Gallery) can become active at the bottom of the page
  - The carousel stays in place in the wide layout and scrolls away in the narrow layout
  - No horizontal overflow at 360px width; no scroll trapping
  - Esc closes the menu, focus is visible, and ARIA states are correct
  - `npm run lint` and `npm run build` pass

### M1–M8: Pages

Each page milestone depends on **M0** and on the **owner's agreed requirements being written into setup.md §9.x**. The page's content, layout, assets, interactions and responsive behavior are discussed with the owner before any code is written. Each page gets **its own commit**.

| # | Status | Page | Commit | Notes |
| --- | --- | --- | --- | --- |
| M1 | [x] | Welcome | `feat: implement welcome page` | Built 2026-12-06 to setup.md §9.1, awaiting the owner's review and commit. Carousel shows the heading only; welcome text, date, live countdown to 3pm WAT (then "IT'S HAPPENING NOW!"), and a "Discover our story" link to `#our-story`. |
| M2 | [x] | Our Story | `feat: implement our story page` | Built 2026-12-06 to setup.md §9.2, awaiting the owner's review and commit. Data-driven `{ heading, body }` entries in `config/story.ts`; one lorem ipsum entry until the real story arrives (blocker 10). |
| M3 | [ ] | Wedding Program | `feat: implement wedding program page` | Awaiting owner requirements |
| M4 | [x] | Order Of Service | `feat: implement order of service page` | Built 2026-12-06 to setup.md §9.4, awaiting the owner's review and commit. Nine items with burgundy flower bullets; First Hymn and Recessional Hymn show their verses (refrain in full once). Includes removing the Hymns section. |
| M5 | — | ~~Hymns~~ | — | **Removed 2026-12-06:** the hymns live in Order Of Service (M4). |
| M6 | [ ] | Well wishes | `feat: implement well wishes page` | Awaiting owner requirements. Whether it needs a backend or data storage is decided with the owner first. |
| M7 | [x] | Support us | `feat: implement support us page` | Built 2026-12-06 to setup.md §9.7, awaiting the owner's review and commit. "With Grateful Hearts" with heart ornament, olive Cormorant message, divider, white bank card (placeholder details, copy button with "Copied!"), sign-off. No payment integration. Real bank details are blocker 11. |
| M8 | [ ] | Gallery | `feat: implement gallery page` | Awaiting owner requirements. It links to the **event-specific** GuestDrop album (URL needed). It does not pull in guest uploads. |

**Acceptance criteria for every page:** the agreed requirements are implemented; the page uses the shared theme and navigation; it works in both the wide and narrow layouts; any temporary text is clearly marked as a placeholder; the accessibility checks for its interactions pass; `lint` and `build` pass; it has its own commit.

### M9: Polish

- [ ] **M9: Final integration, responsive and performance fixes**
- **Commit:** `fix: polish wedding site for production`
- **Depends on:** M1–M8
- **Acceptance criteria:** real content and photos replace all placeholders; the responsive and accessibility check is done across viewport sizes; a mobile Lighthouse run is done with the test conditions recorded (targets: Performance 90+, LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms); external links and GuestDrop are tested on a guest's phone.

### M10: Deployment (if needed)

- [ ] **M10: Static deployment configuration**
- **Commit:** `chore: configure static site deployment`
- **Depends on:** M9 and the owner confirming the hosting and domain
- **Acceptance criteria:** Cloudflare Pages builds with `npm run build` and serves from `dist/`; HTTPS is confirmed; the deep links and the gallery URL used on printed QR codes work in production.

## 6. Blockers and owner inputs needed

| # | Item | Needed by |
| --- | --- | --- |
| 1 | **Optimized photo exports.** The current carousel files are full resolution (4480px wide, up to 7 MB each). On mobile data they will miss the LCP and Lighthouse targets. Re-export at about 1600–2000px on the long side, aiming for roughly 200–400 KB each. | Before M9 (M0 can use the current files) |
| 2 | **Optimized logo export.** The source is 2000×2000 but it displays small. Export at about 2× its display size. | M0 / M9 |
| 3 | ~~Alt text and focal point for each carousel photo~~. **Resolved 2026-12-06:** the owner delegated these to the coding agent, and the values in `config/carousel.ts` are final. | Done |
| 4 | ~~Sign-off on the color palette~~. **Resolved 2026-12-06:** the current palette is confirmed. | Done |
| 5 | Content and requirements for each of the 7 pages. **M1 recorded in setup.md §9.1.** | Before each of M1–M8 |
| 6 | The event-specific GuestDrop album URL, and a check of its plan limits | M8 |
| 7 | Whether printed QR codes use `/gallery` or `/#gallery` | Before anything is printed |
| 8 | Domain and Cloudflare Pages hosting confirmation | M10 |
| 9 | ~~Wedding date, start time, time zone and the after-the-moment text~~. **Resolved 2026-12-06:** Saturday 19 December 2026, 3:00 pm WAT; afterwards show "IT'S HAPPENING NOW!". | Done |
| 10 | **Real Our Story text** to replace the lorem ipsum in `config/story.ts` (one entry, or one per question if it's a Q&A) | Before launch |
| 11 | **Real bank details** (account name, bank, account number) to replace the placeholders in `config/gift.ts` | Before launch |

## 7. Progress log

| Date | Milestone | What changed | Verification | Open issues | Next |
| --- | --- | --- | --- | --- | --- |
| 2026-12-05 | Planning | Created `plan.md`; recorded the agreed decisions in `setup.md` | n/a | Blockers listed above | M0, once the owner has reviewed this plan |
| 2026-12-05 | M0 | Removed router/template; theme tokens + self-hosted fonts; `SiteShell` (split/single column), `Carousel`, `Menu`, `SectionNav`, `Logo`, `useActiveSection`; 8 placeholder sections | `lint` and `build` pass. 28 automated headless-Chrome checks against `vite preview` pass at 1440×900, 1024×768, 844×390, 390×844 and 360×740: sticky carousel, menu open/Esc/focus return, link navigation + active state + hash, heading clearance, last section active, deep link `/#gallery`, autoplay + next button, no horizontal overflow, reduced motion, no console errors | Not tested on a real phone or in Safari/Firefox. Photos and logo are full resolution (blockers 1–2), so no Lighthouse run yet. Photo alt texts are provisional | M1 Welcome: requirements discussion |
| 2026-12-06 | M1 | Carousel overlay reduced to the `<h1>` title (arrows shown on short viewports again, lighter shade). New `config/wedding.ts` and `Countdown`. `Welcome` section with text, date, countdown and "Discover our story" link. Lining figures for the date and countdown. Follow-up: paragraphs and the countdown set in Raleway, countdown spread across the full width, "Discover our story" without an underline and with a ▾ glyph | `lint` and `build` pass. Headless-Chrome checks (mock clock) pass: countdown value identical in Africa/Lagos, America/New_York and Asia/Tokyo; ticks once per second; switches to "IT'S HAPPENING NOW!" exactly at 3pm WAT and shows it on later visits; CTA scrolls to Our Story clear of the sticky header and sets hash and active state; at 1440×900, 1024×768, 390×844, 360×740 and 844×390 the countdown fits, the title sits above the dots, arrows don't hit the title, and there's no horizontal overflow; no console errors. M0 regression suite still passes | Not tested on a real phone or in Safari/Firefox. Photos and logo are still full resolution (blockers 1–2) | M2 Our Story: requirements discussion |
| 2026-12-06 | M2 | `config/story.ts` with a list of `{ heading, body }` entries (one lorem ipsum entry); `OurStory` renders each entry as a small Raleway heading + paragraph; placeholder box removed | `lint` and `build` pass. Headless Chrome at 1440×900 and 360×740: Raleway heading and paragraph, one entry, no overflow; M0 regression suite passes | Lorem ipsum until the real story arrives (blocker 10) | M3 Wedding Program: requirements discussion |
| 2026-12-06 | M4 | Hymns section removed (config, file, docs: 7 sections now). `config/orderOfService.ts` with 9 items and 2 hymns; `FlowerIcon`; `OrderOfService` renders flower-bulleted items, hymn title, numbered verses, refrain once in full; hanging indent for wrapped hymn lines; Raleway italic added for the refrain | `lint` and `build` pass. Headless Chrome at 1440×900 and 360×740: 9 items / 9 flowers, both hymns, 3 refrain labels, Hymns gone from nav, real italic loaded, no overflow. M0 regression suite passes (retargeted from Hymns to Order Of Service) | M3 Wedding Program still awaiting requirements | M3 Wedding Program, or M6 Well wishes |
| 2026-12-06 | M7 | `Section`/`config/sections.ts` gain `ownHeading`; `config/gift.ts` (placeholders); `SupportUs` with heart ornament, "With Grateful Hearts" `<h2>`, olive Cormorant message, flower divider, white bank card with gift icon and copy button ("Copied!" for 2s, screen-reader status, textarea fallback), sign-off | `lint` and `build` pass. Headless Chrome at 1440×900 and 360×740: single custom `<h2>` labels the section, Cormorant olive message, white/blush card, nav label unchanged, no overflow; clipboard holds `0000000000`, "Copied!" shown and announced, reverts after 2s; menu link lands on the heading with Support us active; no console errors. M0 regression suite passes | Placeholder bank details (blocker 11) | M3 Wedding Program, M6 Well wishes or M8 Gallery |
