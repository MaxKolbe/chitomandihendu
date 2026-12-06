# Chitom & Ihendu — Wedding Website Setup

> Status: Initial specification. This is a living document and the source of truth for the project. Update it as requirements are agreed with the owner.

## 1. Objective

Build a beautiful, fast, responsive wedding website using the existing React + Vite project. Prioritize a working, polished website that can be completed today, without unnecessary infrastructure or architectural complexity. Development will be iterative: agree on the shared foundation, then define and implement one page at a time.

## 2. Instructions for the coding agent

- Read this entire document and inspect the existing repository, including its dependencies, configuration, assets, conventions, and Git status, before making changes.
- Work from the existing React + Vite setup. Do not scaffold a replacement project or overwrite unrelated work.
- First create a separate `plan.md` based on this specification. Include the shared foundation and all pages (originally eight, now seven) as distinct implementation milestones with proposed commit messages, dependencies, acceptance criteria, and progress checkboxes.
- Do not implement all pages at once. Present the initial plan for review, then implement the agreed foundation and proceed page by page in collaboration with the owner.
- Before implementing each page, discuss its content, layout, assets, interactions, and responsive behavior with the owner. Record the agreed requirements in the corresponding section of `setup.md` and update `plan.md` before coding.
- Do not invent wedding details, names beyond the project title, dates, venues, bank details, stories, hymns, or finalized copy. Clearly label temporary placeholders.
- Keep each milestone focused. Each page must have its own Git commit; do not combine multiple page implementations into one commit. Shared foundation and final integration work may have separate commits.
- Before committing, review the diff, run available lint/build checks, verify desktop and mobile behavior, and resolve regressions. Do not commit secrets or unrelated changes. Do not push unless requested.
- At the end of each milestone, summarize what changed, verification results, remaining issues, and the proposed next milestone. Update the plan's progress.
- Prefer simple, maintainable solutions and reuse components. Avoid premature abstractions, unnecessary dependencies, and speculative features.

## 3. Technology stack

| Technology | Purpose |
| --- | --- |
| React | UI and component architecture |
| Vite | Development server and production build |
| Tailwind CSS | Styling and responsive layouts |
| Git | Version control and incremental commits |
| Cloudflare Pages | Intended static hosting (confirm before deployment) |
| GuestDrop | External guest photo uploads, gallery and downloads |

Use the existing project's language (TypeScript) and package manager. Inspect the installed Tailwind version and follow its corresponding configuration approach; do not blindly replace working configuration. No custom backend or database is currently planned. Do not migrate to Astro during this build; keep the components and data reasonably portable for a possible future migration.

## 4. Design system

### Color palette

Use wine red, blush pink, ivory, dark olive green, and burgundy. **Confirmed by the owner (2026-12-06)** as the final palette. Adjust centrally if it ever changes.

| Token | Color | Hex | Intended role |
| --- | --- | --- | --- |
| `burgundy` | Burgundy | `#641521` | Primary accents, links, key actions |
| `blush` | Blush pink | `#E8C4C4` | Soft backgrounds and decorative accents |
| `ivory` | Ivory | `#FFFFF0` | Main background |
| `dark-brown` | Dark brown | `#1a1717` | Body text or secondary accents|
| `olive` | Dark olive green | `#3F482B` |  Strong accents and selected states |

**Agreed (2026-12-05):** "Wine red" means `burgundy`; there is no separate wine token. The former `gray` token is renamed `dark-brown` so it doesn't clash with Tailwind's built-in `gray-*` scale.

Define reusable theme tokens in the existing Tailwind/CSS setup. Ensure readable contrast, especially for text on blush or ivory and active navigation states. Avoid scattering hard-coded color values throughout components.

### Typography

- Headings: **Parisienne**, with a cursive fallback.
- Paragraph text (`<p>`) and the countdown: **Raleway**, self-hosted, with a sans-serif fallback (agreed with the owner, 2026-12-06; replaces an earlier Calibri request). Raleway's default numbers vary in height, so the date and countdown use lining figures.
- Other body text (menu and nav links, labels, buttons): **Cormorant Garamond**, with a serif fallback.
- Use a consistent type scale and readable body sizes and line heights, including on mobile. Reserve Parisienne for headings rather than long text or dense navigation.
- Prefer self-hosted, optimized font files if available; otherwise use an efficient font-loading strategy with fallbacks and `font-display: swap`.

### Visual direction

Elegant, romantic, editorial wedding design. Use the selected wedding photography as the primary visual element. Maintain consistent spacing, typography, colors and transitions across all pages. Specific decorations, layouts and animations beyond the shared shell will be agreed incrementally.

## 5. Site structure and navigation

The website has seven named pages/sections in this exact order (originally eight; **Hymns was removed on 2026-12-06** and its hymns moved into Order Of Service):

| # | Label | Proposed section ID |
| --- | --- | --- |
| 1 | Welcome | `welcome` |
| 2 | Our Story | `our-story` |
| 3 | Wedding Program | `wedding-program` |
| 4 | Order Of Service | `order-of-service` |
| 5 | Well wishes | `well-wishes` |
| 6 | Support us | `support-us` |
| 7 | Gallery | `gallery` |

**Initial architecture assumption:** implement these as independently maintained React page/section components in one continuous scrolling experience, rather than separate route transitions. This matches the requested scroll behavior and active-section navigation. Confirm this interpretation with the owner when reviewing the plan. You might have to tweak the project structure a bit. Use stable anchor IDs and support deep links such as `/#gallery`. If separate URL routes are preferred, revise the plan before implementing the navigation; do not add a router unnecessarily.

**Agreed (2026-12-05):** One page with continuous scrolling and anchor deep links (`/#gallery`). Remove the template's `react-router-dom` setup and its pages (Home/About/Contact/NotFound).

Keep navigation labels and IDs in a single shared configuration. Menu links should scroll to the corresponding section, update the active state, and close the menu. Account for sticky header offsets so headings are not obscured.

## 6. Shared responsive layout

### 6.1 Landscape / wide-screen layout

Use a split-screen layout consisting of two panels:

```text
┌──────────────────────────┬──────────────────────────┐
│ ☰                   LOGO │ Welcome                  │
│                          │                          │
│                          │ Our Story                │
│   Five-photo carousel    │                          │
│   (stationary panel)     │ Wedding Program          │
│                          │                          │
│ Chitom & Ihendu          │ ... remaining sections   │
│ We’re honoured to ...    │                          │
│      ● ○ ○ ○ ○           │           Scroll ↓       │
└──────────────────────────┴──────────────────────────┘
```

- Left panel: a carousel containing exactly five wedding photographs selected by the owner (`carousel-01` to `carousel-05`, in that order). The panel remains visible and stationary as the content scrolls; the photographs themselves may change within the carousel.
- Right panel: the complete website content, in the specified order, with normal vertical scrolling.
- Use a 60/40 split (carousel/content), as agreed with the owner. Use a viewport-height sticky left panel and prefer normal document scrolling over an independent nested scroll container unless testing demonstrates a need for the latter.
- Place the hamburger menu at the top-left of the viewport, accessible above the carousel, and keep it available while scrolling.
- Float the wedding logo (`wedding-logo-01.png`) at the top right of the carousel, on an ivory badge like the hamburger's, vertically level with the hamburger. The content panel has no logo, so the first section starts at the top.
- Ensure the carousel and menu do not overlap the right-side content. Avoid horizontal overflow and scroll trapping.

### 6.2 Portrait / narrow-screen layout

```text
┌──────────────────────────┐
│ ☰                   LOGO │
├──────────────────────────┤
│   Five-photo carousel    │
│ Chitom & Ihendu          │
│      ● ○ ○ ○ ○           │
├──────────────────────────┤
│ Welcome                  │
│ Our Story                │
│ Wedding Program          │
│ ...                      │
└──────────────────────────┘
```

- Change to a single-column layout. The carousel becomes a normal full-width, in-flow element at the top of the website and scrolls away with the page.
- Retain the hamburger menu at the top-left. It must remain accessible during scrolling, for example through the sticky header.
- Place the logo at the right of the header, opposite the hamburger.
- Once the visitor scrolls beyond the initial carousel area, display a sticky top navigation bar containing the section links and an obvious active-section indicator.
- On smaller screens, allow the navigation links to scroll horizontally rather than squeezing all the labels into the viewport. Keep the active link visible when practical.
- Track the active section as the user scrolls (for example, via Intersection Observer) and update it when a navigation item is selected. Ensure the final section can become active near the bottom of the document.
- Choose responsive breakpoints based on available viewport width and orientation, not device labels alone. Use the split layout only when there is enough space for both panels; narrow landscape phones may use the single-column fallback.

### 6.3 Carousel behavior

- Accept five local photo assets supplied by the owner, in the agreed order.
- Preserve aspect ratios with intentional cropping and configurable focal positions where necessary.
- **Agreed (2026-12-06):** the owner delegated the alt text and focal points to the coding agent. The values in `src/config/carousel.ts` are final: descriptive alt text for each photo, and focal points that keep the faces in view (`50% 25%`–`50% 35%`).
- Reuse the same carousel component across both layouts.
- **Agreed (2026-12-06):** a fixed text overlay sits at the bottom left of the carousel in both layouts, in white over a dark gradient. **Superseded by M1 (§9.1): the paragraph is removed and only the heading remains, moved down to where the paragraph was.** The heading "Chitom & Ihendu" (Parisienne, the page's `<h1>`) sits above the paragraph "We’re honoured to celebrate our big day with you. Help us capture every moment with Joy." The text stays put while the photos change.
- Proposed controls: subtle previous/next controls, five position indicators, and touch swipe if straightforward to implement.
- **Agreed (2026-12-05):** the carousel crossfades to the next slide on a timer, indefinitely. **There is no pause button**, by the owner's decision. This deliberately departs from the WCAG 2.2.2 recommendation. Under `prefers-reduced-motion` it keeps advancing but swaps slides without the fade. The interval and exact crop are still to be confirmed.
- Prioritize the first visible image and defer loading other images where appropriate without causing blank transitions.

### 6.4 Menu and accessibility

- Hamburger menu opens a navigation panel with all seven destinations. Exact visual treatment is to be agreed.
- Support keyboard navigation, Escape to close, visible focus, descriptive accessible names, and appropriate expanded/active states.
- Use semantic landmarks, one primary page heading, logical section headings, and descriptive photo alt text.
- Respect `prefers-reduced-motion` for decorative animations and smooth scrolling.

## 7. Performance and deployment constraints

- Mobile-first performance: optimize for guests using mobile data and slower connections.
- Resize and compress display photographs before deployment; use WebP/AVIF where suitable, responsive image sizes, explicit dimensions and lazy loading below the fold. Do not lazy-load the primary above-the-fold image.
- Preserve original full-resolution photographs separately. Do not ship unnecessary original-size images in the production build.
- **Agreed (2026-12-05):** The owner converts and optimizes the photos before adding them to `src/assets/images`, and the site uses them as supplied. There is no resize script and no originals folder in the repo. The current exports are full resolution (4480px wide, up to 7 MB each) and need re-exporting at web size before launch. This is tracked as a blocker in `plan.md`.
- Minimize JavaScript, font payloads, large animation libraries and third-party scripts. Avoid fetching all guest-uploaded images into the React application.
- Aim for mobile Lighthouse performance of 90+ (stretch goal 95+), LCP at or below 2.5 seconds, CLS at or below 0.1, and INP at or below 200 ms in real usage where measurable. Treat these as targets, not guarantees; record actual test conditions and results.
- Ensure the production build succeeds using the existing package manager. For a standard Vite project the output directory is `dist`; verify rather than assume if configuration differs.
- Intended deployment: Git-based static deployment on Cloudflare Pages with HTTPS. Confirm domain availability, build settings and hosting choice before release.

## 8. Guest photo sharing

GuestDrop is the intended external service for collecting, browsing and downloading guest photographs and videos. The website's Gallery section will link to the event-specific GuestDrop album, not its generic homepage. Do not build a competing upload service or assume an embedded gallery/API is available.

Before launch, verify the actual free-plan limits, guest access, downloads, gallery expiry and backup capabilities using the configured event. Test the upload/view/download journey on a guest phone without an organizer account. Do not promise unlimited storage or permanent access.

After the wedding, back up the photos and replace the external album destination with the long-term shared archive (Google Drive is the proposed option, subject to available storage and privacy settings). Keep a stable website link for printed QR codes. Confirm whether a dedicated `/gallery` URL or `/#gallery` anchor will be used before printing anything.

Well wishes and Support us are not assumed to require a backend, payment integration or data storage. Determine their actual requirements with the owner first. Never expose private credentials or financial secrets in client-side code.

## 9. Page-specific requirements

The sections below are intentionally empty. Populate each only after the owner provides the requirements for that page. Update the matching milestone in `plan.md` before implementation.

### 9.1 Welcome

**Agreed with the owner (2026-12-06).**

**Carousel overlay change**
- Remove the paragraph from the carousel overlay. Only the heading "Chitom & Ihendu" remains (still the page `<h1>`), moved down to sit where the paragraph was, at the bottom left above the dots.

**Welcome section content, in this order**
1. The section heading "Welcome" (unchanged, from the shared `Section` wrapper).
2. This text, word for word:
   > By God's grace, two hearts have found their home in each other. We invite you to celebrate with us as we begin this beautiful journey together.
3. **The wedding date**, shown as "Saturday, 19th December 2026". The ceremony starts at **3:00 pm West Africa Time (WAT, UTC+1)**, and the countdown targets that exact moment (`2026-12-19T15:00:00+01:00`), so it's correct for visitors in any time zone. The label is fixed text, not formatted per locale, so it never shows a different date for visitors abroad.
4. **A countdown** to the wedding, showing days, hours, minutes and seconds:
   - Each value shows as two digits, laid out as `00   00   00   00`, with the four groups spread across the full width of the section (space between them). Days may need three digits if the date is more than 99 days away.
   - Each number has a small label underneath: Days, Hours, Mins, Secs (short, so four columns fit a 360px phone).
   - It updates every second. It uses lining, tabular figures, so the digits sit on one baseline and don't jitter as they change.
   - Accessibility: screen readers aren't sent an update every second. The countdown has a readable label, e.g. "Countdown to the wedding: 12 days, 4 hours…".
   - Once the moment has passed, the countdown is replaced by the text **"IT'S HAPPENING NOW!"**. This happens live if the page is open at 3:00 pm WAT, and on any later visit.
5. **A "Discover our story" call to action**: a simple, text-style link with no underline, followed by a ▾ (`&#9662;`) glyph, that scrolls to Our Story (`#our-story`). It uses the same smooth scrolling and active-section behaviour as the navigation links.

**Not included:** venue details, RSVP and any other copy. Nothing beyond the items above is added without the owner's approval.


### 9.2 Our Story

**Agreed with the owner (2026-12-06).**

- The real story text isn't available yet. Until it is, the section shows **lorem ipsum placeholder text**.
- Under the "Our Story" section heading there is **one entry**: a small heading followed by one paragraph. Both are lorem ipsum for now. The entry fills the section's space; there is no placeholder box.
- The text is kept in a data file, `src/config/story.ts`, as a list of `{ heading, body }` entries, separate from the layout. To publish the real story, replace the text there. If it arrives as a Q&A, add one entry per question (question → `heading`, answer → `body`). The section renders every entry in order with consistent spacing, and no code changes are needed.
- Small heading style: Raleway, bold, small uppercase with wide letter spacing, in burgundy (matching the Welcome date). Paragraph style: the standard paragraph text (Raleway).
- **Before launch:** replace the lorem ipsum with the real story (tracked as a blocker in `plan.md`).

### 9.3 Wedding Program

<!-- Awaiting owner requirements. -->

### 9.4 Order Of Service

**Agreed with the owner (2026-12-06).** This section also holds the hymns, which replaces the separate Hymns page.

- A list of the order of service, in this order: Opening Prayer; Songs of Worship; Bridal Entry; First Hymn; Sermon; Vows, Joining & Blessing; Signing of Marriage Certificate; Announcement/Closing; Recessional Hymn.
- Each item has a **simple flower icon in burgundy** as its bullet point, followed by the item's name.
- Two items also show their hymn under the name: a small uppercase hymn title (same style as the Our Story headings), then the numbered verses, one line per hymn line. Wrapped lines get a hanging indent so each hymn line stays distinct on phones.
  - **First Hymn: "God, Give Us Christian Homes"**, 4 verses.
  - **Recessional Hymn: "To God Be the Glory"**, 3 verses. The refrain is printed in full (italic) after verse 1, and shown as "Refrain" after verses 2 and 3.
- The item names and hymn texts are exactly as supplied by the owner. They live in `src/config/orderOfService.ts` (a list of items, each with an optional hymn), so changes need no layout code.

### 9.5 Hymns

**Removed (2026-12-06).** The hymns are part of Order Of Service (§9.4). This number is kept so the other sections keep their references.

### 9.6 Well wishes

<!-- Awaiting owner requirements. -->

### 9.7 Support us

**Agreed with the owner (2026-12-06).** An elegant, minimal, centred composition. No payment gateway or backend; it only displays bank details.

- **Heading:** "With Grateful Hearts" in Parisienne, burgundy. It replaces "Support us" as the on-page heading. The menu and nav label stay "Support us". (The section renders its own `<h2 id="support-us-heading">` via `ownHeading` in `config/sections.ts`.)
- **Ornament:** a subtle botanical heart (heart outline with small olive leaves) above the heading.
- **Message** (Cormorant Garamond, olive): "Celebrating with you means the world to us. If you would like to contribute towards the beginning of our forever, we would be incredibly grateful."
- **Divider** below the message: thin blush lines either side of a small flower.
- **Bank details card:** white, subtle blush border, rounded, soft shadow that deepens slightly on hover. A small gift icon above the heading "A Gift of Love" (Parisienne, burgundy). Details:
  - Account Name: Account Holder Name *(placeholder)*
  - Bank: Bank Name *(placeholder)*
  - Account Number: 0000000000 *(placeholder)*, displayed prominently in burgundy. A **Copy** button copies it and shows **"Copied!"** for 2 seconds; the result is announced to screen readers. If the clipboard is unavailable, it falls back to a hidden-text copy, then shows "Copy failed".
- **Sign-off:** *With love and appreciation,* (italic) then **Chitom & Ihendu** (burgundy).
- Placeholder bank details live in `src/config/gift.ts`. They are public by design; no secrets go in client code. **Before launch:** replace them with the real details (blocker in `plan.md`).

### 9.8 Gallery

<!-- Awaiting owner requirements. -->

## 10. Initial implementation plan outline

Use this as the starting sequence for `plan.md`, not as authorization to implement unapproved page requirements. Adjust foundation scope based on the existing repository and update the plan as decisions are made.

| Milestone | Proposed commit message |
| --- | --- |
| Shared theme, shell, carousel and navigation | `feat: establish wedding site layout and design system` |
| Welcome | `feat: implement welcome page` |
| Our Story | `feat: implement our story page` |
| Wedding Program | `feat: implement wedding program page` |
| Order Of Service | `feat: implement order of service page` |
| Well wishes | `feat: implement well wishes page` |
| Support us | `feat: implement support us page` |
| Gallery | `feat: implement gallery page` |
| Final integration, responsive and performance fixes | `fix: polish wedding site for production` |
| Deployment configuration, if needed | `chore: configure static site deployment` |

The initial shell may contain empty, clearly marked section anchors for testing navigation, but actual page content and page-specific functionality belong in their respective commits. If shared functionality changes during page implementation, keep changes minimal and document them.

## 11. Definition of done

A page milestone is complete when its agreed requirements are implemented, it integrates with the shared navigation and theme, it works in landscape and portrait layouts, applicable interactions and accessibility checks pass, the production build passes, and its focused commit is created. Record any unverified behavior or outstanding decisions in `plan.md`.

The website is release-ready when all page milestones are complete, real content and selected photos have replaced placeholders, the carousel and navigation work across viewport sizes, external links and GuestDrop are tested, production hosting and HTTPS are verified, and no unexpected paid dependencies are required.

## 12. Immediate next action

Inspect the current project and create `plan.md` only. Identify existing setup, proposed component organization, foundation tasks, the eight pending page milestones, and any blockers. Flag the continuous-scroll architecture assumption and other provisional design decisions for review. Do not start implementation until the initial plan has been reviewed with the owner.
