# Nila Financial Services: Design Plan

Status: Design language and build plan APPROVED by owner 2026-11-24. Phases 0 to 3 complete (setup, components, homepage, all page templates). Homepage reworked 2026-11-24 (differs from the client mockup).
Source material: `Nila_Website.docx` (website guide), the two homepage mockups inside it, the lender panel reference, the Ashy Blue and Mellow Gold swatches, and the Nila logo files.

> Instructions for Claude: treat this file as the design reference for the Nila website.
> Do not add colours, fonts, libraries or sections that are not listed here without asking first.
> Follow the project workflow: present a plan, wait for explicit approval, then execute.
> Items marked PENDING are not final. Ask before treating them as decided.

---

## 1. Findings

- **Logo colours are the anchors.** The real logo uses Ashy Blue `#546272` and Mellow Gold `#DDBB7E`. The guide suggested `#7B90A8` and `#C9A45B`; those are replaced so the site matches the logo exactly.
- **Gold text on white fails accessibility.** Mellow Gold on white is 1.83:1 (WCAG AA needs 4.5:1). Use Gold Deep `#8C6B2E` for any gold text on light backgrounds. Mellow Gold is decorative only on light backgrounds.
- **The mockups show a different logo** (an "n" with a crescent). Use only the real Nila logo files.

## 2. Palette (APPROVED 2026-11-24, see DESIGN.md and src/styles/tokens.css)

| Role | Name | Hex | Use | Contrast |
| --- | --- | --- | --- | --- |
| Primary | Nila Slate (from logo) | `#546272` | Logo, icons, secondary buttons, links | 6.24:1 on white |
| Dark | Deep Navy | `#243B55` | Headings, primary buttons, dark CTA band, footer | 11.46:1 on white |
| Accent | Mellow Gold (from logo) | `#DDBB7E` | Stars, dividers, hero arc, gold button with navy text. Never text on white | 1.83:1 (decorative); navy on gold 6.27:1 |
| Accent text | Gold Deep | `#8C6B2E` | Small gold labels on light backgrounds | 4.93:1 on white |
| Section background | Light Mist | `#F5F7F9` | Alternating sections | not for text |
| Body text | Charcoal | `#3E4650` | Body copy | 9.56:1 on white |
| Border | Soft Silver | `#C7CCD4` | Borders and dividers only | not for text |
| Background | Pure White | `#FFFFFF` | Main background | not for text |
| CTA card | Soft Cream (added 2026-11-24) | `#F8F1E4` | Call-to-action card only | navy 10.2:1, charcoal 8.5:1; no gold text |

## 3. Typography (APPROVED 2026-11-24)

- Headings: Libre Caslon Text 400, self-hosted (SIL Open Font License). Matches the mockup. Swappable in tokens.css if the logo typeface is later confirmed.
- Body: system font stack (zero download weight).

## 4. Build files (created in Phase 0, 2026-11-24)

1. `DESIGN.md`: colour roles, type scale, spacing and radius scale, buttons, cards, section header pattern (small gold label, heading, gold rule), icon style, image rules (dusk house with moon motif), logo usage and clear space, tone of voice, trust and compliance placeholders.
2. `styles/tokens.css`: single source of truth. Every colour, font, size and spacing value is a CSS variable. No other file may contain a raw hex value.
3. `CLAUDE.md` at the project root: tokens only; no new colours, fonts or libraries without approval; reuse components; plan, confirm, execute; page weight budget; flag compliance copy (disclosures, FSPR, testimonials) for review.
4. `scripts/check-design.mjs`: fails the build if a raw colour, font stack or external font link appears outside `tokens.css` (Node script instead of .sh so it runs on Windows).
5. A visual style sheet page (swatches, type, buttons).

## 5. Site structure (from the guide)

- Main nav: Home | About Nila | Services | Resources | Contact
- Footer links: Disclosures | Privacy | Complaints
- Future: News tab or social media feed
- Services: First Home Buyers, Investment Property Loans, Refinancing, Construction Loans, Commercial Lending, Business Lending, Debt Consolidation
- Resources: First Home Buyer's Guide, FAQs (accordion), Mortgage Calculator, KiwiSaver for First Homes
- Contact: simple form, phone, email, social links

## 6. Homepage layout (client mockup)

Mockup: https://claude.ai/artifact/8dnWdD9X9CsqoGrmwvQC3G (desktop homepage only).
Based on the second (long) mockup in the guide, plus content sections added after the competitor review (approved 2026-11-23, "middle ground" option):

1. Header: logo, nav links, gold "Book a Free Chat" button
2. Hero: "Guiding You Home", house photo inside a gold-edged arc with a moon, two buttons, three trust points
3. "More than a loan" row of five feature icons
4. Services cards (7 services + "Not sure where to start?" card)
5. NEW: Meet your adviser (photo, name, Nila meaning story, qualification, languages, FSPR chips) with a "How we're paid" box linking to disclosure information
6. "How it works": four numbered steps
7. Testimonials (placeholders)
8. NEW: Common questions, 6-question accordion (native `<details>`, no JS) with "See all questions" link
9. NEW: Guides and insights teaser, 3 cards linking to Resources
10. Lender logo strip (from the guide, not in the mockups)
11. Navy "Ready to take the next step?" band
12. Navy footer, now with office address, FSPR number and dispute resolution scheme placeholders

Kept off the homepage to keep it light (go on the Resources page): calculators/tools, full FAQ list.

### Changes from the mockup to match the guide

| Item | In the mockup | In this design |
| --- | --- | --- |
| Logo | A different "n" logo | The real Nila logo files |
| Nav links | Includes "Why Nila" and "Reviews" | Home, About Nila, Services, Resources, Contact |
| Services | Includes "Insurance" | The 7 services from the guide |
| Footer links | Not shown | Disclosures, Privacy, Complaints |
| Colours | Navy and gold | The palette above |
| Phone, email | Sample details | Placeholders |
| Testimonials | Sample reviews | Placeholders; must be real client reviews before launch |
| "30+ lenders" claim | Stated as fact | Needs confirmation |
| Lender logos | Not shown | Grey tiles until HD logos arrive from the provider |

## 6a. Content research: competitor review (2026-11-23)

Sites reviewed (mortgage content only): mcmastersfinancial.co.nz (fixed vs floating blog post), legendary.co.nz (homepage and first home loans page), lighthousefinancial.co.nz (homepage; mortgage page could not be fetched).

What they have that Nila's design lacked:
- Named adviser profiles with qualifications, languages and banking background (Legendary)
- "Why use a mortgage broker?" explainer; help for self-employed, small deposit and credit issues (Legendary). Nila must not promise approval.
- Calculators: repayments, serviceability (Lighthouse)
- Blog or learning hub with guides such as fixed vs floating (McMasters, Lighthouse)
- Social proof: client statistics, Google review rating, media logos (Lighthouse). Only use real figures.

What all three were missing (Nila can stand out):
- No FAQ on the homepage
- No visible "how we're paid", FSPR, complaints or dispute resolution details on the homepage
- Legendary's first home page still describes the First Home Grant as available; it closed to new applications on 22 May 2024
- No plain-English explanation of LVR and DTI lending rules

### FAQ bank (draft answers, adviser to confirm before launch; rules change)

| Question | Answer note (verified 2026-11-23) |
| --- | --- |
| How much deposit do I need? | Most lenders require 20%. Kāinga Ora First Home Loan: 5% deposit. Since Dec 2025, banks may make up to 25% of new owner-occupier lending at LVR above 80%. |
| How much can I borrow? | Depends on income, expenses, debts. RBNZ DTI: owner-occupier borrowing over 6x gross income minus debt is high-DTI; investors 7x. |
| Can I use my KiwiSaver for my first home? | At least 3 years membership; must leave $1,000. Previous home owners need a Kāinga Ora determination. |
| Is the First Home Grant still available? | No, closed to new applications 22 May 2024. |
| Fixed, floating or split? | Fixed = certainty; floating = moves with market, more flexible for extra repayments; split = both. Depends on goals and plans. |
| Does it cost me anything to use Nila? | Adviser and compliance to write. |
| What is pre-approval, and how long does it last? | Adviser to write (no verified source for typical durations). |
| What happens when my fixed term ends? | Adviser to write. |
| Can I switch banks? Break fees and cashback? | Adviser to write; varies by lender. |
| What documents will I need? | Adviser to confirm list. |
| I'm self-employed or have a small deposit. Can you help? | Adviser to write, no promise of approval. |
| How long does the process take? | Adviser to write. |

Sources: Reserve Bank of NZ (LVR timeline, DTI explainer), Kāinga Ora (First Home Grant, First Home Loan), Inland Revenue (KiwiSaver first home withdrawal), FMA (financial advice provider obligations).

## 7. Compliance flags (needs legal or compliance review, not final)

- Under the Financial Markets Conduct Regulations (reg 229C, Schedule 21A), a Financial Advice Provider with a website must make certain information publicly available on it. Nila needs a disclosure / publicly available information page written or reviewed by a compliance professional.

- Adviser disclosure information, complaints process and FSPR registration details must be supplied and reviewed before launch.
- "Free advice" wording should sit alongside the disclosure of how the adviser is paid.
- Testimonials must be genuine and used with client permission.
- Tone: professional, trustworthy, warm, plain language. No guarantee-style claims.

## 8. Build plan (approved 2026-11-24)

### Stack
| Layer | Choice |
| --- | --- |
| Framework | Astro 7 (current stable; plan originally said 6), static output, Node 22.23.4+ |
| Styling | Plain CSS + tokens.css; no Tailwind, no UI library |
| JavaScript | Native HTML first (FAQ uses `<details>`); vanilla JS only where needed; no client framework |
| Content | Astro content collections (Markdown) for services, guides, FAQs |
| Images | Astro `<Image>`/`<Picture>`: AVIF/WebP, sized, hero eager, rest lazy |
| Fonts | 1 self-hosted heading font file (+ latin-ext only when needed); system body font |
| Hosting | Netlify (forms built in and free on credit plans; free plan 300 credits/month, 15 credits per production deploy, so batch deploys) |
| Booking | External booking app (Calendly or similar), linked from buttons, never embedded |
| Analytics | Lightweight, cookie-free (Cloudflare Web Analytics or Plausible) + Google Search Console |
| CMS | None for now; content edited in Markdown. Decap CMS can be added later with no weight on the live site |

Deliberately excluded: embedded booking widgets, embedded maps, social feed embeds, chat widgets, sliders, animation libraries.

### Performance budget
- Core Web Vitals "good": LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 (Google thresholds)
- Own targets: page under 500 KB, JS under 20 KB per page (0 on most pages), max 2 font files, Lighthouse mobile 95+ in all categories
- Phase 0 holding page measured (local Lighthouse, mobile): Performance 100, Accessibility 100, Best Practices 100, SEO 66 only because the holding page is deliberately noindex; LCP 1.2 s, CLS 0, TBT 0 ms, 58 KB, 0 JS

### SEO plan
- Pre-rendered HTML; unique title + description per page; canonical; one H1; lang en-NZ; sitemap; robots.txt; 404; clean trailing-slash URLs; OG images; alt text; breadcrumbs; internal links
- JSON-LD: FinancialService/LocalBusiness, Person (adviser), Article (guides), BreadcrumbList
- FAQPage markup: Google no longer shows FAQ rich results; keep FAQs for users, markup optional
- One page per service (7), guides hub, full FAQ page
- Local SEO: client to set up Google Business Profile and gather reviews (biggest local lever, outside the site)

### Site map
Home; About Nila; Services hub + 7 service pages; Resources (guides, FAQ, KiwiSaver for first homes, mortgage calculator); Contact + thank-you; Disclosures, Privacy, Complaints (compliance-reviewed); 404.

### Phases (each: plan, approval, build)
| Phase | Scope | Status |
| --- | --- | --- |
| 0. Setup | Astro project, tokens, global CSS, BaseLayout, site config, DESIGN.md, CLAUDE.md, design check, netlify.toml | DONE 2026-11-24 |
| 1. Foundations | Header (mobile menu), footer, buttons, section header, cards, CTA band | DONE 2026-11-24 (style guide at /styleguide/, noindex) |
| 2. Homepage | From approved mockup | DONE 2026-11-24 |
| 3. Inner pages | About, Services hub + 7, Contact form, Resources, FAQ, guides | DONE 2026-11-24 (layout + placeholders) |
| 4. SEO & compliance | Meta, JSON-LD, sitemap, OG images, CSP, compliance page placeholders | Next |
| 5. Testing | Lighthouse, axe, real phones, form spam test, broken links | |
| 6. Launch | Domain, HTTPS, redirects, Search Console, analytics | |
| Calculator | Mortgage calculator (vanilla JS, own page, disclaimer) | DONE 2026-11-24 |

### Phase 1 notes (2026-11-24)
- Components: Header, Footer, Section, SectionHeader, Button (primary/gold/outline), Icon (23 custom line icons in src/config/icons.ts), IconCircle, Feature, ServiceCard, Step, TestimonialCard, FaqList, AdviserCard, LenderStrip, CtaBand.
- Content collections: services (7 Markdown files), faqs.json (6 featured), testimonials.json (empty; section auto-hides; each review requires `permission: true`).
- Mobile menu: 902-byte inline script; menu always shown if JavaScript is off.
- Placeholders are safe: "Book a Free Chat" falls back to /contact/ until the booking link is set; phone/email show as text until real; social links hidden until real.
- Hero photo: owner-supplied Pexels image (pexels-bertellifotografia-2980955), optimised to AVIF/WebP. Confirm licence terms before launch.
- Style guide measured (local Lighthouse, mobile): Performance 100, Accessibility 100, Best Practices 100, SEO 66 (noindex only); LCP 1.0 s, CLS 0, 51 KB.

### Phase 2 notes (2026-11-24)
- Homepage built from the approved mockup: hero, why Nila, services (+ "Not sure where to start?" card), adviser + how we're paid, how it works, testimonials (hidden until real reviews), FAQ (6), guides teaser (3), lenders, CTA band, footer.
- Section backgrounds alternate automatically, so hiding testimonials never puts two same-coloured sections together.
- New components: Hero, GuideCard. Grid helpers moved to global.css.
- Launch switch: `site.launched = false` makes every page noindex until launch day.
- Hero photo pre-cropped to landscape (1717x1430) so phones download less.
- Links to About, Services pages, Resources, guides, FAQ page and Contact go live in Phase 3 (they 404 until then).
- Measured (local Lighthouse): mobile Performance 100, Accessibility 100, Best Practices 100, LCP 1.4 s, CLS 0, TBT 0 ms, 99 KB; desktop all 100 except SEO, LCP 0.3 s, 76 KB. SEO shows 66 only because of the pre-launch noindex switch.

### Phase 3 notes (2026-11-24)
- Owner chose option A: layout plus clearly marked placeholders only (no drafted service copy). Guides are templates with placeholder bodies.
- 22 pages: Home, About, Services hub, 7 service pages (one template), Resources hub, 3 guides (one template), FAQ (grouped by topic, 12 questions, 6 awaiting adviser answers), Contact (Netlify form, honeypot, consent), Thanks (noindex), Disclosures, Privacy, Complaints (one legal template with draft banner), 404, Style guide.
- New: PageHeader (breadcrumb), LegalPage, guides collection, FAQ topics, `.prose` and `.placeholder` styles, shared steps in src/config/content.ts.
- Enquiry email unknown: set in Netlify dashboard at deploy time (README explains). No email stored in code.
- Checks: 0 broken internal links, 1 H1 per page, unique titles. Lighthouse mobile 100/100/100 on every page type; 54 to 65 KB per inner page.

### Content update (2026-11-24)
- Owner approved: general mortgage information on all service pages, guides and FAQs; image spaces; faint crescent watermark (option A); 8th service "Buying your next home"; 3 extra guides.
- Topic checklist from mcmastersfinancial.co.nz, legendary.co.nz, lighthousefinancial.co.nz, moneymen.co.nz. No wording copied; all copy original, first person.
- Facts checked 2026-11-24 against: Reserve Bank (LVR 25% >80% owner-occupier / 10% >70% investor since 1 Dec 2025, kept Aug 2026; DTI 6x / 7x with 20% speed limits; exemptions incl. construction and First Home Loans), Inland Revenue (KiwiSaver 3 years, leave $1,000, Australian super excluded), Kāinga Ora / HUD (First Home Loan 5% deposit with income and price caps; First Home Grant closed 22 May 2024; First Home Partner fully subscribed), Settled.govt.nz (pre-approval usually free, about 3 months; insurance before settlement; LIM, building report), Sorted (loan structures).
- Pages: 8 service pages filled; 6 guides (home buying process, KiwiSaver, fixed vs floating, lending rules, loan structures, jargon); 13 FAQs (12 answered, "Does it cost me anything" left for compliance); About "How I work" filled.
- Still placeholders: adviser name, photo, intro, qualification, languages, FSPR, licence, how paid, cost FAQ, legal pages, phone, email, address, booking link, reply time.
- REVIEW REMINDER: re-check every guide and FAQ with a `checked` date at least every 3 months, and after any Reserve Bank LVR/DTI announcement.
- Image slots: one per service page and guide, homepage "New to buying" band, About "How I work". Expected files listed on each placeholder; see README "Adding photos".
- Watermark is inline SVG (no download). Lighthouse mobile 100/100/100 on tested pages; inner pages about 48 to 59 KB.
- Compliance note for adviser: banks may claw back adviser commission if a client refinances within roughly 2 to 3 years (RNZ, Aug 2025); this belongs in the disclosure wording, which a compliance professional must write.

### Change log
- 2026-12-01: Phone header now pinned to the top while scrolling (below 60rem), logo slightly smaller there (bar about 68 px), menu closes on link tap and scrolls inside itself on short screens, jump links offset so headings aren't hidden. Desktop unchanged. CSS plus about 3 lines of script. Lighthouse mobile 100/100/100.
- 2026-12-01: Hero photo swapped for the owner's enhanced version (3344 x 1274, same framing), so it's sharp on high-resolution screens; added a 2400px size. Hero image downloaded: about 21 KB on a phone, 35 to 51 KB on desktops. Removes the earlier "slightly soft on large screens" caveat.
- 2026-12-01: Hero back to the side-by-side layout (owner felt the photo below the text looked odd), adjusted for the wide dusk photo: text 45% / photo 55%, shorter section, crop framed on the gable and door (plus the moon from 1280px). Phones unchanged in shape: text then photo with a curved top. Watermark no longer cut flat on phones. Lighthouse 100/100/100 on phone and desktop.
- 2026-12-01: Owner-supplied Pexels photos added as stand-ins: table meeting on the homepage "New to buying?" band (name on the framed certificate blurred), couple outside a house on About "How I work". Matched by shape (wide photo to the 3:2 band, tall photo to the 4:5 About slot). Descriptions are neutral so the models are never presented as Nila's adviser (Pexels: no implied endorsement). Lighthouse mobile 100/100/100 on both pages. To do: replace with real adviser photos.
- 2026-12-01: New hero photo (owner supplied): a modern single-storey home at dusk with a crescent moon. Hero layout changed to option B: text on top, photo as a wide arched band underneath (the wide photo didn't suit the old side-by-side arch). Old photo hero-house.jpg kept in the folder but no longer used. Lighthouse 100/100/100 on phone and desktop; homepage 74 KB on a phone (was 99 KB). Photo is 1672 px wide, so slightly soft on large high-resolution monitors; a larger original would fix that.
- 2026-11-24: Lender logos in. Owner downloaded all 34 with `npm run logos:download`. Logos trimmed of empty space (and CFML, Lendr shrunk to 600 px wide), shown in full colour, sized by shape for equal visual weight. The file listed as Bank of China shows the ICBC logo, so Bank of China is a name tile until the client confirms Bank of China, ICBC or both. Files are small (logo content about 140 to 220 px wide), so they look slightly soft on sharp screens; an official logo pack would fix that. Measured on a phone, fully scrolled: home 94 KB, About 141 KB; Lighthouse 99 to 100 performance, 100 accessibility and best practices.
- 2026-11-24: Lender panel added: 34 lenders, matching the Kiwi Adviser Network lending panel (owner confirmed Nila's lenders are the same). Homepage shows ANZ, ASB, BNZ, Westpac, Kiwibank, The Co-operative Bank, TSB and SBS; About shows all 34. Names show as text tiles until logo files are saved in src/assets/lenders/ (checklist: LENDER-LOGOS-TO-ADD.md; owner downloads them from the KAN page for now). Logo lookup accepts any image type; 2x versions for sharp phone screens. Adviser to sign off the list and logo use before launch.
- 2026-11-24: The 14 stock photos are in (owner saved them as AVIF). Photo lookup now accepts any image format (jpg, jpeg, png, webp, avif) for the same name. Service and guide photos sit in the first screen, so they load straight away (`priority`) instead of lazily. Measured (local Lighthouse, mobile): 99 to 100 performance, 100 accessibility and best practices; 66 to 83 KB per page.
- 2026-11-24: 14 Pexels stock photos approved for the service and guide pages (list, links and photographers in PHOTOS-TO-ADD.md). Owner downloads them, since the build workspace cannot reach Pexels. Pexels licence: free use, no credit needed, no implied endorsement by people shown. Known compromises: #3 commercial lending is a US town with readable shop names; #5 debt consolidation shows US banknotes at the edge; none are NZ photos.
- 2026-11-24: Adviser note removed from the homepage (owner request) and kept at the top of About; hero now links "Meet your adviser". Homepage starts with services after the hero. "How I'm paid" no longer on the homepage; disclosures stay linked in every footer (compliance to confirm this is enough). Lender strip: homepage shows 8 plus a link to the full list on About. Owner asked to use the Kiwi Adviser Network lending panel logos; not used because Nila is not a KAN adviser. Waiting on Nila's real lender list and official logos.
- 2026-11-24: Homepage reworked to feel personal rather than templated (owner approved). Adviser note moved up to straight after the hero; "Why Nila" icon row removed; services became a split-layout list; steps became a numbered timeline; FAQ and guides use split/text layouts; headings left-aligned and sentence case; copy rewritten in first person; unused components (Feature, IconCircle, Step, ServiceCard) and icons removed. Lighthouse still 100/100/100 (mobile 98 KB, desktop 75 KB). Note: this departs from the canvas mockup the client saw.
- 2026-11-24: Call-to-action band redesigned (owner approved option B). Was a full-width navy strip that merged into the navy footer; now a centred Soft Cream card on white with a gold top edge, navy moon mark, one-line heading, "Book a Free Chat" + "Call" buttons. New token `--color-cream`. Lighthouse mobile still 100/100/100, 99 KB.

## 9. Open decisions

- [x] Approve the palette (logo colours as anchors, plus Gold Deep for text)
- [x] Fonts: Libre Caslon Text headings, system font body
- [x] Include the design check script
- [x] Mockup scope: desktop homepage only for now (default taken)
- [ ] Photos: sample house photo cropped from the guide mockup; real or licensed photos needed for launch
- [ ] Mobile version of the mockup
- [x] Content additions: middle ground approved (adviser + how we're paid, 6 FAQs, guides teaser, footer details)
- [ ] Adviser details, how Nila is paid, FSPR number, dispute resolution scheme, office address (needed from client)
- [ ] Domain name, and whether an existing site is being replaced (redirects)
- [ ] Netlify account owner (developer or client)
- [ ] Booking app link (Calendly or similar)
- [ ] Email address for contact form enquiries (set in Netlify Forms notifications at deploy)
- [ ] SVG version of the logo (sharper and smaller than PNG)
- [x] Lender list: same as the KAN lending panel (owner, 2026-11-24). Adviser sign-off still needed before launch
- [x] Lender logo files added (from the KAN page); official logo pack later if available
- [ ] Bank of China vs ICBC: the downloaded "Bank of China" logo is ICBC's. Client to confirm which one(s) Nila uses
- [ ] Hero photo source and usage rights (new dusk house photo, 2026-12-01). If AI-generated, keep the alt text descriptive and never present it as a real client's home
- [ ] Real adviser photos to replace the two stand-ins (homepage band, About) and add the adviser portrait
- [ ] Launch date

### Mortgage calculator (2026-11-24)
- Page: /resources/mortgage-calculator/. Repayments (weekly, fortnightly, monthly), loan amount, total interest and total repaid, loan vs interest bar, deposit (LVR) note, optional debt-to-income check against the 6x owner-occupier guide.
- Maths: src/scripts/mortgage.ts (standard amortisation formula, tested against a textbook case). Script is about 3 KB, loaded on that page only. Starting figures are worked out at build time so the page shows real numbers before the script runs.
- Example rate: 5.00%, labelled "Example only, enter your own". Chosen from RBNZ B30 data (Sept 2026: 1-year fixed 4.82%, floating 5.90%). Change it in `calculator.exampleRate` and `calculator.exampleRateChecked` in src/config/site.ts. Review with the guides every 3 months.
- Disclaimer on the page: estimates only, not financial advice; principal-and-interest at one rate; no fees. Adviser to confirm wording before launch.
- Linked from: Resources hub (first card), every service page aside, homepage "New to buying?" band, footer Quick links, and the home-buying, lending-rules, fixed-vs-floating and jargon guides.
- Lighthouse mobile: 100/100/100. Total page weight about 68 KB.
