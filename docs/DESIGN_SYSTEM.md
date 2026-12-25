# Implemented design system

## Foundations

Pages open on navy, then alternate navy, white, and cyan sections with flat surfaces. `app/globals.css` is the shared source of truth for tokens and primitives.

| Token | Value | Use |
| --- | --- | --- |
| `--sd-bg` | `#08111f` | Page background; text on cyan fills |
| `--sd-bg-secondary` | `#0d1b31` | Section bands, form panels |
| `--sd-accent` | `#31c6ff` | Primary actions, links, closing band |
| `--sd-accent-hover` | `#64d8ff` | Hover on cyan fills |
| `--sd-text` | `#f4f8ff` | Headings and body |
| `--sd-text-muted` | `#a9bad2` | Secondary text |

`.section--light` (white) and `.section--cyan` redefine these tokens for everything inside them, so components need no variants. Never put two cyan sections next to each other; most pages already end on the cyan closing band. Use `--sd-*` tokens inside sections, since literal colours will not adapt. On landing pages add `.seo-band` so the colour reaches the window edges.

The remaining tokens (borders, danger, radii, gutters, header height, section padding, transitions) are declared at the top of `app/globals.css`. Use them instead of literal values.

Do not add glows, decorative gradients, glass cards, labels above headings, arrows on buttons, or numbered sections. Separate content with space, rules, and surface bands; use a panel only for something the visitor operates or compares (forms, price levels).

The recognisable element is the interlocking S from the logo (`BrandMark`), cropped large on the cyan closing band. It also appears in 3D in the homepage hero. Keep it to those places, the about page, and the chat launcher.

## Typography and layout

- Geist, loaded by `next/font/google` in `app/layout.jsx` and exposed as `--font-geist`. The build needs access to Google Fonts.
- Headings use weight 600 with tight tracking and `clamp()` sizes.
- `.container` is 1200 px wide with 48, 32, and 20 px gutters.
- `.split` puts a heading on the left and content on the right, and stacks on narrow screens.
- Pass French headings and questions held in data through `frenchSpacing` from `lib/typography.js`, so `?`, `!`, `:`, and `;` never start a line.

## Shared components

| Component | Role |
| --- | --- |
| `components/ui/PageHero.jsx` | H1, lead, actions, and optional image or custom media |
| `components/ui/ClosingCta.jsx` | Cyan closing band with up to two actions |
| `components/ui/Faq.jsx` | Native `details` accordion |
| `components/ui/BrandMark.jsx` | Logo S as inline SVG |
| `components/hero/HeroLogo.jsx` | 3D logo on the homepage, drawn with `three` and loaded after the page |
| `components/ProjectCard.jsx` | Project image, title, type, and summary |
| `components/SectorTabs.jsx` | Keyboard-operable sector tabs on the homepage |
| `components/ChatbotTrigger.jsx` | Opens the chat, optionally with a prefilled message |

Global primitives include `.btn`, `.btn-primary`, `.text-link`, `.section`, `.section--surface`, `.rows`, `.sd-field`, `.sd-control`, `.sd-error`, and `.sd-check`.

Navigation links and contact details come from `data/navigation.js`; project images and labels come from `data/projectMedia.js`. Landing pages share `app/seo-pages.css`. Quote, chat, and business card styles use CSS Modules.

## Interaction and accessibility

- The homepage logo assembles on load, then moves gently. It has a pause button, stops when off screen, stays still under reduced motion, and falls back to the flat mark without WebGL.
- Hero text enters once on load. There is no scroll-triggered reveal. `prefers-reduced-motion: reduce` is handled globally.
- The services menu is a click-operated disclosure. Escape closes it and returns focus. Below 1024 px the header becomes a full-screen menu.
- Contact and quote forms move focus to the first invalid field and link errors through `aria-describedby`.
- The chat is a labelled dialog. Escape closes it and returns focus to the launcher. The launcher is hidden on small screens while the cookie banner is open.
- Accepting and refusing cookies have equal visual weight.
- The contact map library loads only when the map approaches the viewport.
- A skip link targets `#main-content`, the only `main` element on the page.
- The site is French-only (`lang="fr"`), with no RTL stylesheet or locale router.

## Images and icons

Local assets live under `public/images/` and use `next/image`. Project screenshots are 1536 x 1024. Interface icons come from `react-icons` or inline SVG; do not use emoji as icons.

## Known gaps

- There is no design file, Storybook, or screenshot baseline.
- Breakpoints are written in each stylesheet, clustered around 560, 640, 720, 900, and 1024 px.
- `components/Achievements.*` and `components/Testimonials.*` are not rendered by any route and still use the previous styles.
