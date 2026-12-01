# CLAUDE.md: rules for working on the Nila Financial Services website

Read this file and `DESIGN.md` at the start of every session. These rules are fixed.
If a request conflicts with them, stop and ask the owner before doing anything.

## Workflow (mandatory, no exceptions)

Before creating, changing or generating anything (code, copy, components, structure):
1. Think through the approach.
2. Present a plain-language plan: what changes, why, which files, and any tradeoffs.
3. **Stop and wait** for explicit approval ("go ahead", "yes", "approved", "proceed").
4. Only then make the change.

If the plan changes mid-task, pause and re-confirm. Questions and discussion do not need this cycle.

## Design rules (locked)

- `DESIGN.md` is the design language. `src/styles/tokens.css` holds every value.
- **Never** write a raw colour (`#hex`, `rgb()`, `hsl()`), a font stack or a magic spacing number outside `tokens.css`. Use the CSS variables.
- **Never** add a new colour, font, font weight, shadow style or token without the owner's approval.
- Mellow Gold (`--color-gold`) is never used as text on white or mist. Use `--color-accent-text` for gold text.
- Reuse existing components in `src/components/` before creating new ones. New components need approval.
- Use only the logo files in `src/assets/brand/`.
- `npm run check:design` must pass. It runs automatically before every build. Do not weaken or bypass it.

## Performance rules

- Static output only. No server rendering unless approved.
- **No client-side framework** (React, Vue, Svelte, etc.) and no UI or animation libraries.
- JavaScript only where HTML and CSS cannot do the job. Keep it vanilla, small, and on the page that needs it.
- Every new npm dependency needs approval. Say what it adds to page weight before asking.
- **Never embed** third-party widgets (booking calendars, maps, social feeds, chat). Link out instead.
- Images through Astro `<Image>` / `<Picture>` with width and height set. Only the hero image is eager.
- Budgets per page: under 500 KB total on first load, under 20 KB of JavaScript, at most 2 font files.
- Targets: Lighthouse 95+ (mobile) in all four categories; Core Web Vitals in the "good" range.

## SEO rules

- Every page: unique `title` and `description` via `BaseLayout`, one H1, logical headings.
- Clean URLs with a trailing slash (`/services/first-home-buyers/`).
- Descriptive alt text on meaningful images; empty alt on decorative ones.
- Internal links between related services, guides and FAQs.
- Structured data (JSON-LD) goes in the layout or page head, never hand-copied between pages.
- Holding and thank-you pages use `noindex`.
- `site.launched` in `src/config/site.ts` is `false` until launch: every page is noindex while it is false. Only set it to `true` when the owner confirms launch.

## Content and compliance rules

- Tone: first person from the adviser, warm, plain language, sentence-case headings and buttons. No slogans, overpromising or guarantee language.
- Keep it personal, not templated: follow DESIGN.md section 6 (left-aligned headings, lists before card grids, few icons, rare eyebrows and gold rules).
- Do not write legal disclosures, complaints processes or "how we're paid" wording as if final. Mark them `[Draft for compliance review]` and flag them to the owner.
- Never invent business details (phone, email, FSPR number, reviews, statistics, lender counts). Keep `[placeholders]` from `src/config/site.ts` until real details are supplied.
- Lending figures (deposit rules, DTI, KiwiSaver, Kāinga Ora schemes) change. Check them against official sources before publishing and note the date checked.

## Code rules

- Semantic HTML, accessible markup (WCAG 2.2 AA).
- Mobile-first CSS, scoped `<style>` in each component.
- Clear comments explaining *why*, no dead code, no commented-out blocks left behind.
- Business details, navigation and links live in `src/config/site.ts`.
- Content (services, guides, FAQs) lives in `src/content/` as Markdown.

## Project status

See `nila-design-plan.md` for the full plan, decisions and phase status.
