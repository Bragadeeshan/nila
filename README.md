# Nila Financial Services website

Marketing site for Nila Financial Services, a mortgage advisory business in Auckland.
Built with [Astro](https://astro.build) as a fully static site: plain HTML and CSS, almost no JavaScript.

## Requirements

- Node.js **22.23.4 or newer** (see `.nvmrc`)

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (first time only) |
| `npm run dev` | Start the local dev server at http://localhost:4321 |
| `npm run check:design` | Check that all colours and fonts come from the design tokens |
| `npm run build` | Run the design check, then build the site into `dist/` |
| `npm run preview` | Preview the built site locally |

## Project structure

```
├── CLAUDE.md                 Rules for Claude Code (read first)
├── DESIGN.md                 The locked design language
├── nila-design-plan.md       Full plan, decisions and phase status
├── netlify.toml              Hosting, caching and security headers
├── scripts/check-design.mjs  Design guard (runs before every build)
├── public/                   Files served as-is (fonts, favicons)
└── src/
    ├── assets/brand/         Logo files (optimised at build time)
    ├── components/           Reusable building blocks (Phase 1)
    ├── config/site.ts        Business details, navigation, links
    ├── content/              Services, guides, FAQs as Markdown (Phase 3)
    ├── layouts/              Shared page shell and <head>
    ├── pages/                One file per page
    └── styles/               tokens.css (all design values), global.css
```

## Editing content

| What | Where |
| --- | --- |
| Phone, email, address, booking link, FSPR number, social links | `src/config/site.ts` |
| Adviser name, introduction, qualification, "How I'm paid" | `src/config/site.ts` (`adviser`) |
| Service pages | `src/content/services/*.md` (replace the placeholder blocks) |
| Guides | `src/content/guides/*.md` (add a `checked: YYYY-MM-DD` date when facts are verified) |
| Questions and answers | `src/content/faqs.json` |
| Client reviews | `src/content/testimonials.json` (each needs `"permission": true`) |
| Disclosures, Privacy, Complaints | `src/pages/disclosures.astro`, `privacy.astro`, `complaints.astro` (set `draft={false}` once approved) |

Anything still to write shows on the site as a dashed box labelled "Adviser to write" or "Compliance to write".

The approved stock photos and where to save them are listed in `PHOTOS-TO-ADD.md`.

## Adding lender logos

Put official logo files in `src/assets/lenders/` and list each lender in `lenders` in `src/config/site.ts`, e.g. `{ name: 'ANZ', logo: 'anz.png' }`. The first 8 show on the homepage, all of them on the About page. Only list lenders Nila actually has access to.

To download every logo listed in `LENDER-LOGOS-TO-ADD.md` in one go, run `npm run logos:download` (add `-- --force` to re-download them all). It skips logos you already have and lists any it couldn't fetch.

## Mortgage calculator

The calculator lives at `/resources/mortgage-calculator/`. The maths is in `src/scripts/mortgage.ts`. To change the example interest rate or the starting price, deposit or term, edit `calculator` in `src/config/site.ts`, and update `exampleRateChecked` to the date you checked rates.

## Adding photos

Every photo space on the site shows a dashed "Photo to add" box with a description of the photo and the exact file name it expects, for example `src/assets/images/services/refinancing.jpg`.
To add a photo, save it with that name in that folder and rebuild. It is resized and converted to AVIF/WebP automatically.
Use photos at least 1600px wide. Use only your own photos or ones you are licensed to use.

## Contact form

The form on `/contact/` uses Netlify Forms and only works once the site is deployed on Netlify.
To receive enquiries by email: Netlify dashboard > the site > Forms > Form notifications > Add notification > Email notification, then enter the address.
No email address is stored in the code.

## Deploying

Hosted on Netlify. Connect the repository in Netlify and it reads `netlify.toml` automatically.
Each production deploy uses Netlify credits, so batch changes rather than deploying every small edit.
