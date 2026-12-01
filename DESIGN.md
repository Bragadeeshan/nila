# Nila Financial Services: Design Language

Version 1.0, approved 2026-11-24. This is the locked visual system for the whole site.
Every page and component follows it. Changes need the owner's approval first.

The values live in `src/styles/tokens.css`. This file explains how to use them.

---

## 1. Brand essence

- **Name:** "Nila" means moon in Tamil. The moon gives a steady light to guide the way.
- **Tagline:** Guiding You Home
- **Feel:** calm, trustworthy, warm, boutique. Evening sky: deep slate and navy with a touch of gold starlight.
- **Voice:** first person from the adviser ("I'll", not "we"), warm, plain language, sentence case. No slogans, no hype, no guarantees, no pressure. If Nila grows to several advisers, switch to "we".

## 2. Colour

| Token | Hex | Role | Rules |
| --- | --- | --- | --- |
| `--color-slate` | #546272 | Logo colour, icons, links, secondary buttons | 6.24:1 on white, OK for text |
| `--color-navy` | #243B55 | Headings, primary buttons, dark bands, footer | 11.46:1 on white |
| `--color-gold` | #DDBB7E | Rules, stars, icon rings, gold button background | **Never text on white or mist** (1.83:1). OK as text on navy (6.27:1) |
| `--color-gold-deep` | #8C6B2E | Gold text on light backgrounds (eyebrow labels) | 4.93:1 on white |
| `--color-mist` | #F5F7F9 | Alternate section background | Background only |
| `--color-cream` | #F8F1E4 | Call-to-action card (warm "next step" moment) | Background only. Navy 10.2:1, charcoal 8.5:1. No gold text on it (Gold Deep is 4.39:1) |
| `--color-charcoal` | #3E4650 | Body text | 9.56:1 on white |
| `--color-silver` | #C7CCD4 | Borders, dividers, body text on navy | Not for text on light backgrounds |
| `--color-white` | #FFFFFF | Main background, text on navy and slate | |

Components use the **semantic tokens** (`--color-text`, `--color-heading`, `--color-accent`, etc.), not the raw palette names, wherever a semantic token exists.

**Section rhythm:** alternate white and mist sections. Cream is reserved for the call-to-action card. Navy is used for the footer, small accent cards and guide card panels.

No gradients, no extra tints, no new colours.

## 3. Typography

| Use | Font | Size token | Weight |
| --- | --- | --- | --- |
| H1 (one per page) | Heading serif | `--text-2xl` (36 to 60px) | 400 |
| H2 section titles | Heading serif | `--text-xl` (28 to 40px) | 400 |
| H3 card and step titles | Body sans | `--text-lg` (19 to 21px) | 700 |
| Feature titles (5-up row) | Heading serif | `--text-lg` | 400 |
| Lead paragraph | Body sans | `--text-md` | 400 |
| Body | Body sans | `--text-base` (16px) | 400 |
| Card text, footer | Body sans | `--text-sm` (15px) | 400 |
| Eyebrow label | Body sans, UPPERCASE, `--tracking-eyebrow` | `--text-xs` (13px) | 700, `--color-accent-text` |

- **Heading font:** Libre Caslon Text, self-hosted (`/public/fonts`, SIL Open Font License). One weight (400) only.
- **Body font:** the device's system font. Zero download.
- Body text never smaller than 15px. Line length around 60 to 75 characters for long text.

## 4. Spacing and layout

- Spacing uses the 4px scale `--space-1` to `--space-9`. No other spacing values.
- Sections use `--section-y` for top and bottom padding.
- Content width: `--container-max` (1200px) via `.container`. Long text and the FAQ use `--container-narrow` (860px).
- **Mobile first.** Write the phone layout first, then widen with `min-width` media queries or auto-fit grids.
- Grids: `repeat(auto-fit, minmax(<card min>, 1fr))` so cards reflow without breakpoints.

## 5. Shape

- Buttons: `--radius-sm` (6px). Cards: `--radius-md` (10px). Large media: `--radius-lg`. Tags: `--radius-pill`.
- Borders: 1px `--color-border`.
- **No drop shadows.** Depth comes from background contrast and borders.

## 6. Signature patterns (updated 2026-11-24: "personal, not templated")

The site should feel like it was made for one adviser, not assembled from a template.

- **Left-aligned, sentence-case headings** ("How I can help", not "Our Services"). Centred headings only for the call-to-action card.
- **Eyebrow labels and the gold rule are rare.** Use them in one or two places on a page at most, so they still mean something.
- **Split layout** (`.split`): heading and a short intro on the left, content on the right. Use it for lists and questions.
- **Lists before cards.** Prefer clean bordered lists (services) and text-only cards (guides) over grids of identical icon cards.
- **Few icons.** Icons are for function (menu, phone, calendar, arrows, accordion), not decoration. No icon-in-a-circle grids.
- **Gold is a thin accent**: a line, a marker, a sign-off bar. Never large areas.
- **The adviser is one click away.** The adviser's note (photo, first-person introduction, how I'm paid) sits at the top of the About page; the homepage hero links to it with "Meet your adviser". (Changed 2026-11-24 at the owner's request; it used to sit straight after the hero.)
- **Hero arc:** the hero photo sits beside the text in a curved frame with a gold edge, echoing the crescent moon in the logo.
- **Crescent watermark:** a very faint crescent and stars in a few key places only (hero, page headers, CTA card, footer). Never behind body text in long articles, never stronger than 6% opacity.

## 7. Components (preview at /styleguide/)

| Component | Notes |
| --- | --- |
| Button: primary | Navy background, white text |
| Button: gold | Gold background, **navy** text (never white text on gold). Header only |
| Button: outline | White background, navy text, gold border |
| SectionHeader | Left-aligned by default; `eyebrow` and `rule` are opt-in |
| Hero | Homepage only. Text left (45%), dusk house photo right (55%) in the curved frame with a gold left edge. The photo is very wide, so the crop keeps the glass gable and front door on smaller laptops, and adds the crescent moon from 1280px. Phones: text first, then the photo (3:2, shifted right to keep house and moon) with the curve along its top. Crescent watermark behind the text, bottom left |
| AdviserCard | "A note from your adviser": photo, first-person intro, credentials as plain text, sign-off with gold bar, "How I'm paid" note |
| ServiceList | Bordered list: name, one line, arrow. Whole row is the link |
| Timeline | Numbered steps (serif 01-04) on a thin line with gold markers. No icons |
| TestimonialCard | White card, gold stars (decorative), quote, name. **Real, permitted reviews only** |
| FaqList | Native `<details>` / `<summary>`, plus icon in gold deep. No JavaScript |
| GuideCard | Text only: top rule, category, serif title, summary, "Read the guide" |
| LenderStrip | White logo tiles; logos in full colour (lenders' brand rules don't allow recolouring), each sized by shape so they carry equal visual weight (about 3,600 px² of logo, max 52 px tall, 150 px wide). 2 across on phones, 4 from tablet. Homepage shows the first 8 plus "See all the lenders I work with" (About page, `#lenders`). Logo files trimmed of empty space. Missing logo = name tile. List in `lenders` in site.ts |
| CtaBand | Centred cream card on white, thin gold top edge, navy moon mark, "Book a free chat" + "Call" buttons |
| Header | Logo, nav, gold booking button. Phones and small tablets (below 60rem): pinned to the top while scrolling, slimmer logo (2.5rem), menu behind a button; an open menu scrolls inside itself if taller than the screen, and closes when a link is tapped. Desktop: one row, scrolls away normally. Jump links are offset (scroll-padding-top) so headings land below the pinned bar |
| PageHeader | Inner pages: breadcrumb, the page's one H1, short intro, mist background, no photo |
| LegalPage | Disclosures, Privacy, Complaints: article layout with a "Draft, awaiting compliance review" banner until approved |
| Prose (`.prose`) | Long-form text column (44rem) for guides, service pages and legal pages |
| Placeholder (`.placeholder`) | Dashed box with a label ("Adviser to write", "Compliance to write"). Must all be gone before launch |
| Contact form | Labelled fields, 44px inputs, consent tick box, navy submit button. Netlify Forms, no JavaScript |
| ImageSlot | Photo space: shows the optimised photo once `src/assets/images/<file>` exists, otherwise a dashed "Photo to add" box naming the file |
| Watermark | Faint crescent and two stars (inline SVG, 5 to 6% opacity) behind the hero text, page headers, the CTA card and the footer. Parent needs `.has-watermark` |
| Calculator | Mortgage calculator page only. Form left, cream results panel right (sticky on desktop), big serif repayment figure, navy/gold loan vs interest bar. Units shown inside fields. Frequency as a segmented radio group. Always paired with the "estimates only" disclaimer |
| Footer | Navy, light logo, link columns, legal row with FSP number and dispute scheme |

All buttons and links have a visible focus outline and a touch target of at least 44px.

## 8. Icons

- Simple line icons, 1.6px stroke, rounded ends, defined in `src/config/icons.ts` and rendered with `<Icon name="...">`.
- Only the functional set is kept: arrow-right, calendar, close, mail, map-pin, menu, phone, plus, user, star.
- Marked `aria-hidden="true"` when decorative. No emoji, icon fonts or icon libraries.

## 9. Imagery

- Warm, real New Zealand homes, ideally at dusk with a calm evening sky (ties to the moon theme).
- Real or properly licensed photos only. Photos of the adviser should be real.
- Every image: AVIF/WebP via Astro's `<Image>` or `<Picture>`, correct width and height, descriptive alt text (empty alt for decorative images).
- Only the hero image loads eagerly; everything else lazy-loads.

## 10. Logo

- Use only the supplied logo files in `src/assets/brand/`. Never redraw, recolour (except the supplied light version), stretch or add effects.
- Full logo on light backgrounds; light version on navy.
- Clear space: at least the height of the house roof around the logo.
- Minimum width: 120px for the full logo.
- An SVG version of the logo is preferred when available (sharper, smaller).

## 11. Accessibility (WCAG 2.2 AA baseline)

- Text contrast at least 4.5:1 (3:1 for text 24px and up). The palette table shows which pairs pass.
- One H1 per page, headings in order.
- Real `<a>` and `<button>` elements, labelled form fields, skip link, visible focus.
- Never rely on colour alone to convey meaning.
- Respect `prefers-reduced-motion`.

## 12. Content and compliance

- Plain language. No guarantee-style wording ("guaranteed approval", "best rates").
- Testimonials must be genuine and used with permission.
- Disclosures, complaints process, FSPR number and dispute scheme must be written or reviewed by a compliance professional. Placeholders stay in `[square brackets]` until supplied.
- Lending rules (deposit, DTI, KiwiSaver) change. Date-check any figure before publishing.
