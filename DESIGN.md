# Karim Voyage — Instructions for development LLMs

## How to use this file

Read this file before creating or modifying any user-facing layout, component, style, copy, or animation. Apply these instructions to every page and all three locales. Use them as implementation constraints, not as marketing copy to display on the website.

Follow the current user request when it changes a design decision. Respect AGENTS.md and the existing project architecture. Reuse existing components and tokens before adding new ones. Keep changes within the requested scope; do not add product features to complete a visual composition.

## Design intent

Build a professional, practical website for Karim Voyage’s parcel transport services. Help visitors understand the services, find an agency, and contact the company. Make the site distinctive through typography, composition, photography, and spacing.

Use clear hierarchy and open layouts. Give each section a purpose. Avoid repeating the same component pattern throughout the page. Use only verified business content from the project’s content sources.

## Required visual constraints

These rules apply to website design and generated website copy:

| Avoid | Implement instead |
| --- | --- |
| Arrows on every button | Use clear text labels. Reserve directional icons for interactions that need direction, such as pagination. |
| Little dots between words | Separate navigation and metadata through spacing, line breaks, or semantic lists. |
| Overusing eyebrows | Start sections with their heading. Add a small label above a heading only when it supplies necessary context. |
| Cream backgrounds | Use white page and section backgrounds, with navy where contrast serves the layout. |
| One italic word in a headline | Use consistent headline typography. Create hierarchy through size, weight, and composition. |
| Sparkle icons | Use meaningful icons only when they clarify an action or information. |
| Everything in a card | Use open text layouts, lists, rows, and dividers. Reserve cards for useful self-contained items such as agency records. |
| The word “quiet” | Use specific language about the service or visitor’s task; omit this word from website copy. |
| Numbered sections | Use descriptive, unnumbered headings. Do not add decorative section numbers or numbered feature blocks. |
| Pulsing green dots | Communicate any verified status with static, labeled text when needed. |
| Blurry glows behind the hero | Use a clean background and purposeful photography. |
| Instrument Serif | Keep Geist and Noto Sans Arabic. |
| Colored left borders | Use spacing, typography, or neutral horizontal dividers for grouping and emphasis. |
| Three icon cards in a row | Present services as open rows, an editorial list, or text paired with one relevant image. |
| Pills above the headline | Begin directly with the headline. |
| The word “real” | Use precise, verifiable descriptions; omit this word from website copy. |
| Made-up statistics | Render approved, sourced figures only. Omit the statistics block when figures are unavailable. |
| Two-word sentences | Write complete, useful sentences in prose. Short navigation labels and button labels are fine. |
| Sections fading in on scroll | Render sections visibly from the start. Limit entrance animation to the minimal hero reveal below. |

Do not reintroduce these patterns through shared components, third-party templates, loading states, or responsive variants.

## Palette and surfaces

The brand palette is navy, off-white, and burnt orange. Do not interpret the off-white brand color as permission to use cream backgrounds.

| Token | Value | Usage |
| --- | --- | --- |
| `brand-navy` | `#08111F` | Default page background, header, footer, and dark sections |
| `brand-cyan` | `#31C6FF` | Primary actions, links, and active indicators; use navy text on filled buttons |
| `brand-cyan-hover` | `#64D8FF` | Primary action and link hover |
| `brand-purple` | `#7C5CFF` | Secondary accent and restrained gradient treatments |
| `brand-orange` | `#FF6A31` | Third accent, complementary to cyan on the color wheel; use sparingly for highlights |
| `surface` | `#0D1B31` | Cards, menus, panels, and secondary sections |
| `text-primary` | `#F4F8FF` | Headings and primary text on dark backgrounds |
| `text-secondary` | `#A9BAD2` | Supporting text on dark backgrounds |
| `border` | `#B7D7FF29` | Subtle dividers and control boundaries |

Keep cyan dominant, purple secondary, and orange occasional. Use navy text on orange fills. Avoid using all three accents within the same component.

Centralize these tokens in the existing global styles and consume them through the project’s styling conventions. Avoid scattered hardcoded colors. Keep orange selective so actions stand out. Do not add decorative gradients, glow layers, or colored borders on the left edge of blocks.

Verify text and interaction-state contrast. Use a minimum 4.5:1 ratio for normal text. Keep focus indicators visible on both white and navy. Never communicate state through color alone.

## Typography

Use the existing Geist font for French and English and Noto Sans Arabic for Arabic. Do not add a decorative serif or italic headline accent.

| Element | Mobile starting size | Desktop starting size | Weight |
| --- | --- | --- | --- |
| Hero heading | 36px | 60px | 700 |
| Page heading | 32px | 48px | 700 |
| Section heading | 28px | 40px | 600–700 |
| Item heading | 20px | 24px | 600 |
| Body | 16px | 18px | 400 |
| Navigation and actions | 16px | 16px | 500–600 |
| Supporting label | 14px | 14px | 400–500 |

Use fluid sizing between breakpoints. Start with body line height of 1.6 and heading line height of 1.15–1.25; allow more room for Arabic. Keep paragraph width near 65 characters. Let translated headings wrap naturally. Avoid fixed-height text containers, forced desktop line breaks, and truncation of essential information.

## Layout and spacing

Use a centered content container with a maximum width of 1200px. Start with horizontal padding of 20px on mobile, 32px on tablet, and 48px on desktop. Use the spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 80, and 96px.

Start with section padding of 48px vertically on mobile and 80px on desktop. Adjust spacing to the content rather than creating oversized empty areas. Use borders and shadows sparingly. Where a card is appropriate, start with 24px padding and a radius of 12–16px; use 10px for controls.

Use the project’s existing breakpoints where available; otherwise start at 768px and 1024px. Support a 320px viewport without horizontal page scrolling. Collapse columns when content becomes cramped. Do not force equal heights on unrelated content.

## Hero and minimal reveal

Build a direct hero with one headline, a concise explanation, a primary contact action, a secondary agency link if useful, and one purposeful photograph when available. Do not place an eyebrow, pill, statistic strip, or status indicator above the headline.

On desktop, start with a text-and-image composition. On mobile, put the headline, explanation, and actions before the image. Keep meaningful content visible in the initial viewport where practical without shrinking text or forcing a fixed viewport-height hero.

Implement a minimal hero reveal:

- Run once on initial page entry; do not replay on scroll or component rerenders.
- Animate the hero text group from at most 8px below its final position with a subtle opacity transition. Keep the photograph static.
- Use 350–450ms with an ease-out curve and no artificial loading delay. Animate the group together rather than staggering individual words or letters.
- Use CSS keyframes on a dedicated wrapper. Do not add an animation library or a client component solely for this effect.
- Keep server-rendered content visible by default. Any initial animation styling must be scoped to the active animation; do not leave content hidden while waiting for JavaScript.
- Under `prefers-reduced-motion: reduce`, remove the reveal and render the final state immediately.
- Animate only transform and opacity. Do not animate layout dimensions, blur, glow, or background effects.

Keep all other sections visible immediately. Do not use scroll observers to hide and reveal content. Use brief 150–200ms hover and focus transitions where useful.

## Navigation and page composition

Use a white header with a subtle neutral divider, the approved logo or working text brand, primary navigation, language switcher, and one contact action. Use Accueil, À propos, Nos agences, and Contact as the primary navigation. Keep services within the home page unless the user explicitly changes the routing scope.

Build an accessible mobile menu with keyboard support, Escape handling, and appropriate focus management. Show language names rather than flags: Français, English, العربية.

Compose the home page around the hero, service information, the verified parcel process, agencies, company introduction, FAQ, and contact invitation. Order or combine supporting sections to suit the available content. Do not render empty sections or force every section into the same layout.

Present services as open rows or an editorial list. Explain the process with descriptive steps and clear spacing rather than decorative numbering. Use agency cards only where they make records easier to compare. Keep FAQ answers in normal document flow with accessible disclosure controls.

For other pages, use the same typography and spacing: an introduction and agency list for Nos agences; address, contacts, supplied hours, and directions for agency details; approved company copy for À propos; verified contact methods for Contact; and a narrow reading column for legal text.

## Actions and agency information

Use orange primary buttons with white text and a darker hover state. Use navy text with a restrained border or an underlined link for secondary actions. Keep button labels clear without appending decorative arrows. Use at least 48px button height and visible keyboard focus.

Use links for navigation, phone calls, directions, and WhatsApp. Use buttons for interface actions such as opening menus and disclosures. Do not nest interactive elements.

Agency records should show the supplied name, city, address, contact details, and opening hours where available. Use “agence” consistently in French. Do not require an image for a record to look complete. Add city filtering only when it helps navigate the available list.

Use verified destinations for directions and WhatsApp. A suggested French WhatsApp label is “Nous contacter sur WhatsApp”. If the number is missing, omit that action and use an available contact or agency destination. Do not add an animated contact badge. Any floating shortcut must avoid covering content and respect device safe areas.

## Images, icons, and copy

Prefer approved company photography of agencies, vehicles, parcels, and staff. Do not present stock imagery as a company facility or team. Use consistent crops, natural colors, explicit image dimensions, and localized alt text. Decorative images need empty alt text.

Use one consistent icon family or simple SVGs. Icons must explain an action or information; omit decorative sparkles and repeated icon grids. Do not install a large dependency for a few icons.

Write concrete, useful copy using confirmed content. Do not invent testimonials, guarantees, delivery times, prices, schedules, agency locations, or statistics. Omit missing optional information rather than filling it with placeholders. Do not add booking, payment, tracking, account, or contact-form functionality without a request.

## Localization and accessibility

Keep copy in the existing French, English, and Arabic message files and use localized navigation helpers. Maintain the same information hierarchy across locales. Use RTL direction and logical CSS properties for Arabic. Mirror directional controls when appropriate, while preserving logos and photographs. Isolate phone numbers and email addresses in LTR where needed.

Target WCAG 2.2 AA. Use semantic landmarks, one clear H1 per page, ordered heading levels, a working skip link, keyboard access, visible focus, and understandable control states. Aim for touch targets of at least 44 × 44px. Ensure menu and FAQ interactions work without a pointer.

## Development and review

Reuse the existing Next.js, Tailwind, and localization setup. Prefer server-rendered content with small interactive components only where needed. Keep business content separate from presentation. Preserve existing SEO requirements and consult project instructions before changing routes or metadata.

Before completing a visual change:

- Check the requested scope and every constraint in this file.
- Review representative widths of 320px, 390px, 768px, 1024px, and 1440px.
- Check French, English, and Arabic, including long headings and agency addresses.
- Check keyboard navigation, focus, contrast, and reduced-motion behavior.
- Confirm hero content remains available without JavaScript and other sections never depend on animation to appear.
- Confirm contact actions use verified destinations and all displayed business claims are supported.
- Run the project checks appropriate to the changes and report any checks that could not be performed.
