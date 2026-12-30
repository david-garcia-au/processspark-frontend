# ProcessSpark Web Design System — v0.1 review branch

## Launch locally

From this branch run `npm ci`, then `npm run storybook` (http://localhost:6006).
`npm run build-storybook` creates `storybook-static/`; no hosting is configured.
Use `npm run dev` for the website. On this branch every page of the website uses this design system; the live site does not change until the branch is merged.

## Review workflow

- Review the approved foundations, section components and marketing patterns before composing new pages. The previous Homepage and Invoice processing previews were retired. **Page templates / Homepage** now contains the new Phase 3 candidate in English and Spanish; no invoice page preview is currently included. Use the English/Spanish stories or Localized story with the toolbar.
- Use the viewport toolbar for 1440, 1280, 768, 390 and 320 px examples. Brand theme is a toolbar selection.
- Each section has English, Spanish and/or variant stories. The English/Spanish stories expose serializable props in Controls. **Localized** uses curated content, not Controls. Storybook controls alone do not persist changes: save approved values as args or page config.
- Review headings and copy, spacing, keyboard interactions, contrast and layouts. Run the accessibility addon; a pass is not an accessibility certification.
- No Storybook assets are deployed to the live app. Later publish a separate password-protected static Amplify app.

## Rules for coding agents

**Sell the outcome. Show the experience. Explain the technology.**
Avoid duplicated eyebrow labels, large ornamental headings, invented performance claims or screenshots that only show configuration when the user outcome is available.
Approved copy reference: “Send quotations faster and win more business.” Supporting copy explains incoming enquiries, catalogue matching and human review. No guaranteed revenue outcome.
The card grid is another reference: “What can we automate?” followed by concrete examples in one or two sentences.
Use natural local Spanish and Australian English; one H1 per page, nested H2/H3, page-specific intent/metadata, reciprocal hreflang, existing URL and sitemap rules (see seo-page-ownership.md). Keep CTA language consistent. Before composing or revising any page template (including articles), consult the original keyword research workbook, the 27 December intelligence baseline and [SEO page ownership](seo-page-ownership.md). Assign one primary intent per locale, incorporate the verified target terms naturally in headings, supporting copy, FAQs and descriptive links, and keep specific commercial clusters on their designated solution pages. Do not add sections merely to increase word count. Verify both locale variants before approval.
Use genuine existing product assets; do not expose private or identifiable customer data. Do not assert security, compliance, integrations, certifications or savings without validation.
Use brand palette and semantic typography tokens; Manrope for the new layer; restrained orange accent for meaningful emphasis, never body copy. Avoid scroll-linked layout changes; respect reduced motion.
Reuse existing section families instead of inventing a new section for each page. Prefer props/variants if reuse is demonstrable.
The gallery uses original designs inspired by common SaaS patterns, not proprietary UI replicas.

## Component library

Ten families: Hero, FeatureShowcase, TabbedShowcase, ContentGrid, VisualCards, CTABanner, ProcessSteps, TrustEvidence, FAQSection, ContactSection. Foundations: DesignTheme and Actions use scoped .psds styles. The Navigation and Footer stories import the website’s actual Header and Footer via thin locale adapters, with the site’s original CSS and local Manrope font. New page previews should use the same real chrome; the experiment theme applies only to the new page sections. The cookie banner uses the real consent component in footer and full-page previews (no analytics script). Route links retain their production hrefs but Storybook is not a Next.js router or live website; switch language through the Storybook toolbar or explicit English/Spanish stories.
Component props contain content, theme, layout, media and links, not customer-specific APIs. The ContactSection accepts the production ProcessBrief via children; the contact example is a local-only form, never a lead submission. Replace preview anchors with verified destinations during page migration. Existing production header/contact/footer are not changed.
Build new page compositions from the approved marketing patterns instead of reviving the retired templates. Confirm all claims before publishing. Product assets are currently English screenshots for both locales; capture Spanish images after review.
The new theme uses the repository navy/blue/orange palette, scoped separately from legacy CSS. Alternative themes are examples, not client projects. Keep generic components independent of Next router and APIs; first extract to a private versioned package when a second project needs them. Do not create unnecessary monorepo overhead.

## Next

Approve stories and page compositions with David before modifying production. Add browser regression tests and evaluate any required migration adapters. Preserve existing SEO paths, live CTAs, contact submission, and existing sections not yet migrated.

## Marketing illustrations and section patterns (review)

Under **Marketing assets / Section patterns** are fifteen reusable variants: business-area tabs, role-based photo showcase, implementation cards, illustrated CTA, feature with capabilities, illustrated hero, compact solution grid, illustrated feature cards, gradient hero, editorial benefit cards, background CTA, related solution cards, industry people cards, frequently asked questions and statement CTA. They extend existing Hero, TabbedShowcase, VisualCards, CTABanner, FeatureShowcase, ContentGrid and FAQSection families rather than adding one-off page sections. The locale toolbar switches content; the existing ProcessSpark theme and other theme previews are preserved. Candidate copy lives in `marketing-content.ts`, separate from stories; adopt accepted content from there into actual pages on explicit approval, replacing preview anchors with verified routes.

**Marketing assets / Product illustrations** contains editable HTML/CSS product compositions based on existing screenshots in `public/images/homepage-redesign`. The screenshot comparison story shows the actual invoice screenshot alongside the simplified representation. Use the `IllustrationScene` data in `illustration-content.ts`: input, key details, outcome, and source reference; translate the visible copy in each locale. Illustrations are not application screenshots or working application controls. Do not add generic illustrative-data captions to marketing visuals. Retain source references internally and use only verifiable existing capabilities and illustrative/sample data, and avoid sensitive data or invented performance claims. Existing lifestyle photos are reused only for visual context, not as customer testimonials. Prefer this modular approach to generated images of interface text, or use actual screenshots/demos wherever detailed product fidelity matters. No new production pages, data integrations or operational changes are introduced.

### Independent product illustration fragments

**Marketing assets / Illustration fragments** exposes Source card, Detail card and Outcome card separately, each with editable props in Storybook. Fragments are ordinary React components, with no enclosing background, no fixed height and no shared layout dependency. Place any fragment in an existing marketing section, or compose them using the optional `IllustrationCanvas` (transparent by default; framed or photographic when explicitly selected). The default `ProductIllustration` preset uses a compact 340px composition; `layout="stack"` aligns the cards. The Side by side story shows a custom arrangement using the very same fragments; it stacks on narrow screens. Ensure each fragment makes sense in its context; do not imply example data represents actual customer results. Component and copy changes remain review-only until approved for live pages.

### Card accent
Marketing content cards and copy-first visual cards use an inset 3px top gradient by default (soft brand orange, blue and the approved bright-blue endpoint in the ProcessSpark theme). Set `cardAccent="none"` for plain cards, or `cardAccent="gradient"` to opt in on image-first visual cards. The gradient is defined by theme tokens and does not convey status or change UI illustration fragments. In Marketing assets / Section patterns, Implementation options and Solution card grid expose this switch in Controls.

### Heading, subheading and illustrated marketing cards

Every section family has a required `title` (heading) and optional `description` (subheading/supporting paragraph). Omit it when not useful; never reserve an empty heading slot. All Marketing assets / Section patterns stories include a localized subheading and shared showSubheading/subheading controls (toggle or override). Hero supports a bilingual overview of independent UI fragments using `overview` in addition to single-scene `illustration` and real screenshot `image`. The default Hero review shows cross-business examples, not a single connected workflow; the earlier screenshot version remains available. The light hero is a review choice, with dark also retained. The existing VisualCards family now has `variant="illustrated"` for a copy-first card with a distinct tinted visual area and shared CTA; its existing copy-first implementation cards have standard card padding and natural content height to avoid unnecessary blank space; shared rows keep the illustration aligned. The gradient accent can still be disabled.

### Locked typography and spacing scale

Use the actual shared tokens, not one-off CSS per story. One font family (Manrope), with a single heading weight 650 and body weight 400. At desktop / mobile: H1 56 / 36px; H2 48 / 30px; H3 22 / 20px; featured tab title 32 / 24px; section subheading 18 / 16px; body 16px; CTA 15px; small labels 14px. The featured tab title is a deliberate intermediate hierarchy, not another font. All original **Sections** stories and Marketing assets patterns use this same scale, including optional subheadings in both locales. Form labels use the small-label token, typed values use normal body typography, and buttons use the CTA token. **Foundations / Typography and CTAs** displays the complete scale using actual shared styles; the site navigation and footer retain their production CSS. Product illustrations use a separate compact application-style text scale. Section padding 80 / 48px, shared content shell max 1280px with 64 / 20px gutters, heading-to-subheading gap 12px, heading-to-content gap 40 / 24px, grid gap 24 / 16px, normal card padding 32 / 24px, compact four-column cards 24px, CTA margin 24px. Inner CTA panel padding (48 / 24px) is intentional, separate from the shared page gutter. Center standalone showcase headings, left-align split sections and directory grids; do not create arbitrary heading or spacing overrides. Values interpolate responsively between desktop/mobile endpoints.

The Gradient hero is a contained, brand-token pastel panel using the standard H1, subheading, actions and independent product illustration. The Editorial cards variant uses the same standard H3, padding, card grid and optional gradient accent, with concise benefit-led headings and a single detail fragment as the visual focal point. Both variants have localized copy and optional subheadings. Reuse these instead of creating additional section families.

### Stable tabbed showcase dimensions

The pill (Business area tabs) and contextual (Role based showcase) layouts reserve two-thirds of desktop content width for the visual (after the standard split gap). The unified visual stage uses a responsive height token and all tabs share the same grid cell and sizing. Inactive panels remain in the sizing grid but are hidden from sight, keyboard focus and assistive technology. On narrow layouts, copy and visual rows share the tallest content sizing, so changing tabs does not shift the section or the visual. Keep future tab copy and imagery concise; test every tab at small widths.

### Horizontal background CTA

Use `CTABanner variant="background"` for a compact, horizontally composed CTA. It uses the existing H2, subheading, action and inset panel tokens. The product fragments are decorative, non-interactive and hidden from assistive technology; the accessible foreground message and CTA remain unobscured. Choose the scene per page or omit it. The `backgroundPreset` prop selects brand, cool, warm or neutral theme-derived gradients; the Background call to action story exposes both the preset and artwork controls. Mobile places artwork below the copy. Prefer these reusable semantic choices rather than arbitrary per-page hex values.

### Related solution cards

Use `VisualCards variant="media-first"` for a related-solutions section, especially near the end of a solution landing page. A coloured visual band above the copy combines existing illustration detail and outcome fragments (or a supplied image), followed by a standard H3, description and a circular accessible link when provided. The background presets are shared with the background CTA, can vary by card, and are exposed in Controls as mixed or a single preset. The top gradient accent is optional, and equal-height grid rows align image bands and card actions. Three existing localized solution paths are used in the review example; Storybook itself does not implement production route navigation.

### Industry people cards

Use `VisualCards variant="photo-overlay"` for a people-led industry section, with a split heading and optional introduction paragraphs followed by three full-photo cards. A contrast gradient supports the existing H3 and optional subtitle. An accessible plus/minus button opens the individual card details without changing the photo dimensions, with an optional destination link. The industry story uses existing contextual imagery to represent roles, not actual employees or customers. Replace with approved photography and verified names/experience before using for a real team biography section.

### Frequently asked questions

Use the shared `FAQSection` near the end of commercial pages, normally before the final CTA. Select questions relevant to the specific audience and purpose of the page, rather than repeating a generic set everywhere. Articles only need an FAQ if it adds useful information. The default marketing story demonstrates centered and left-aligned layouts, light and tinted surfaces, optional subheading and general or quotation-specific EN/ES copy. Native details/summary keeps the answers in the HTML even when collapsed and supports keyboard interaction without additional JavaScript. Do not promise rich search results or add misleading claims.

### Phase 3 homepage candidate

The new homepage is built from existing approved section families only: full-width navy Hero with the modular quotation workflow, white compact solution directory, two-line statement CTA, soft-blue pill TabbedShowcase, three industry image cards, cool-neutral service-option comparison cards, centered FAQ, light illustrated quotation background CTA and a locally simulated contact form. Page-specific EN/ES content lives in `homepage-content.ts`; composition lives in `homepage-template.tsx`. Existing route destinations and actual site chrome are retained; the new page is not deployed or connected to the lead API. Review content, ordering and layout before creating further templates.

### Statement CTA and stronger brand surfaces

The statement CTA is a reusable `CTABanner variant="statement"` with a single semantic H2 split over two lines, optional orange accent, optional subheading and primary/secondary actions. Review it under Marketing assets / Section patterns / Statement call to action. It uses the locked H2 scale (not another display font). The `wash` section tone, dark gradient Hero and optional `visualBackground="vivid"` for TabbedShowcase derive colour from the active brand tokens; existing light and soft defaults remain unchanged. The standalone experimental asset variants remain available, but the homepage follows the incumbent website’s visual grammar: full-width navy engineering-grid hero, white content canvas, the same soft-blue visual stage, cool-neutral implementation section, and light illustrated closing CTA. Homepage ProcessSpark colors reference the actual site tokens from app/home.css; no production styles or routes have changed. The approved card accent and statement CTA are retained. The scope is intentionally page composition, not a new brand or palette.

### Colourful workflow illustrations and concrete homepage messaging

The reusable product scenes now have fragment accent palettes (blue, peach, aqua, violet and mint) for small icons, dots, chips and very lightly tinted detail headers. Keep the UI surfaces white; canvas colour is independent of the fragment accent palette. Row-level semantic tones are independent of workflow palette: amber flags attention, green indicates a verified/successful state and blue highlights information. The colour does not replace the text label. Standalone fragments remain free of a required canvas; change a scene's palette, panel tone or row tone via its React props, and use `presentation="floating"` for a transparent composition. Full scenes default to framed; compact scenes remain floating. Photographic backgrounds are not recoloured. The existing contextual demo photos are used selectively in reviewer cards, with no implication that they are real staff or customer testimonials; compact cards and full-photo showcases omit these small portraits.

The homepage still follows the existing website's navy hero, blue primary CTA, white content surfaces and orange statement. It now names the actual workflows in its H1, explains the input/output and human review in its subheading, and uses more specific solution headings in both English and Spanish. No production routes or live styles are changed.

### Multicolour workflow vignettes and AI email automation

Keep the eight-card homepage directory. Combine document and business-data questions in one AI knowledge search card (preserve both existing solution routes); add email classification, team routing, knowledge-based draft replies and request tracking as the new card and Customer service tab. This is a proposed workflow; confirm end-to-end capabilities before migrating to production. The old email-processing use-case does not have a dedicated routed page, so its preview CTA points to the local contact section until a dedicated page is approved.

Illustration canvases use the shared brand-derived blue-to-cool-neutral wash (`--ds-illustration-surface`); no saturated or workflow-specific backdrop colours. Source, detail and outcome cards retain white surfaces and navy text; use colour selectively in icon tiles, dots, value chips, status edges, and small role labels. Detail headers may have a very light tint. Use the active brand tokens for backgrounds, not independent illustration hues. Explicit warm and neutral media-first presets remain available as restrained brand-derived alternatives. Status colours remain consistent even when the canvas changes. Industry cards use the reusable `IndustryIllustration` composition with contextual portrait, compact product details and a status fragment, replacing full-width photography only on the homepage. Existing assets represent roles, not testimonials. The email dashboard counts are illustrative layout values, not actual performance. Product illustrations / Email Automation and Industry Vignettes allow review in both languages.

### Implementation comparison and heading hierarchy

Use the shared VisualCards service-options variant for implementation choices. Each outer card has its existing service heading and description, followed by a plain two-row responsibility comparison with restrained owner labels; do not simulate software interfaces or nest cards for services. The homepage and Implementation options story share the same content and variant. The shared H2 token is now fluid 30–48px, retaining Manrope 650 and the H1/H3 roles. The homepage uses the existing light Background call to action quotation artwork, including its reviewer portrait on mobile as well as desktop; the copy and destinations stay unchanged.

### Platform positioning, implementation ownership and industry icons

Homepage messaging identifies ProcessSpark as one business process automation platform for SMEs while retaining the concrete workflow hero headline. The business-area showcase reinforces connected processes in one place. Implementation options compare the same three activities (platform configuration, data migration, rollout and guidance) across self-service, joint and managed models. The responsibility labels describe proposed service ownership, not a promise of unlimited migration or support; scope should be confirmed with the customer. Industry Outline Cards uses the single-line, unfilled pictogram artwork with AI-generated fictional character portraits (Adrian, Anna and Olivia); these are contextual marketing illustrations, not actual product UI, staff or customer testimonials. Keep the original modular Industry Vignettes story available as an alternate asset. The three web-optimised standalone image assets use contain fitting to retain complete icons and portraits in the existing image-first cards. Set `image.background="illustration"` for the shared brand-derived gradient canvas, with the near-white raster art blended into the canvas; standard photos and the card copy surfaces remain unchanged.

### Varied illustration canvases

Use an explicit illustration gradient preset (blue, navy, peach, blue-navy, peach-blue, navy-blue, soft-navy, blue-grey) for independent canvas colour and direction. ProcessSpark decorative surfaces must use only navy, electric blue, spark orange and white/cool neutrals; never promote semantic or fragment colours (including green/mint) into marketing backgrounds, gradients, heading accents or ownership badges. Semantic success indicators in product UI remain independent. Hero accepts visualGradient; ImageAsset accepts gradient with background="illustration"; TabbedShowcase accepts visualBackground="varied" to use each tab's gradient. The original soft and vivid modes remain available. The homepage uses a distinct hero canvas and per-tab gradients, with a blue, lighter navy-grey and blue-to-grey trio for its industry cards. Keep the approved closing CTA gradient composition, with its former mint endpoint replaced by approved bright blue. Keep neutral card bodies and semantic fragment colours unchanged. Headings lead with tangible outcomes rather than generic solution categories; the eight solution destinations remain unchanged.

The compact solution grid, image-first cards and service-option comparison cards share the same navy-tinted elevation. Compact solution cards and image-first industry cards scale to 1.025 on fine-pointer hover, without reflow; reduced-motion users receive the shadow only.

The ProcessSpark implementation comparison uses the existing spark wash/deep tokens for Your team, neutral for Together and blue for ProcessSpark. On desktop (1001px and above), the homepage hero gains viewport-relative top and bottom padding only; illustration dimensions, typography and the mobile layout remain unchanged.

Business-area tabs reuse only the approved industry-card blue, light navy-grey and blue-to-grey backgrounds. The optional gradientDirection reverses or vertically rotates the same colour stops. Training uses a modular competency-check illustration grounded in the existing manufacturing workstation training gate and links to the manufacturing competency section. All tabs retain the same panel height and the tab bar wraps when necessary.

General marketing CTAs use the shared localized action labels Book a free discovery call / See it in action (Reserva una llamada gratuita / Ver cómo funciona). Preserve each section’s existing destination, button hierarchy and styles; specific product/industry navigation and the header retain their own functional labels.

All CTA banner variants have a distinct background: the light statement uses a full-width, very pale spark-orange-to-white gradient running left to right; the standard light variant uses the neutral tint; illustrated, background and dark variants retain their existing canvases. The statement preserves its semantic H2, spacing and CTA hierarchy.

### Information architecture review
Use the approved Platform / Solutions / Services / Resources / About review navigation on all new Storybook page templates. The Platform overview candidate has twelve module areas; no duplicate module pages. Use the approved twelve module labels in architecture.ts, with Employee portal, Training and skills, Time and attendance, and Project management distinct. Use the incumbent blue outline navigation icons for Platform, Solutions, Services and Resources. Solutions retain the existing URLs and familiar names with business-function grouping; Industries appear under Solutions. Existing problems and articles remain discoverable. The review-only header/footer data lives in `architecture.ts`; use the real header/footer components rather than designing new chrome. New Platform preview links are Storybook-only; Services uses the existing implementation/contact section while its own page scope is prepared. See `seo-page-ownership.md` for migration/intent rules.

The Services dropdown is anchored immediately below the Services trigger, with the existing outline icons. Separate the four core services from the three supporting services (data and analytics, cloud infrastructure, web development) into two desktop columns, with concise localized descriptions like the Resources menu. Keep the dropdown anchored beneath Services; stack groups on mobile. These use approved contact/implementation destinations during the review. Resource descriptions must not hard-code the current number of downloadable guides.

### Cybersecurity resource
Resources includes a bilingual Cybersecurity / Ciberseguridad entry with a shield icon and short description. Its preview links to the dedicated Storybook page, not a live route. The page recovers the existing homepage trust panel's data handling and access-control themes and uses the 18 December 2026 user-supplied security marketing document's Live claims: individual accounts, external-user two-step sign-in, SSO for administration of our systems, database-level separation, encryption at rest/in transit, AWS hosting, core-table deletion protection and manual on-request point-in-time recovery for up to 35 days. Exclude planned locked vault, WAF, self-service restores, workspace-specific recovery automation, administrator MFA and immutable audits; site restriction is omitted because the document contains inconsistent status language. Confirm control status, coverage, hosting region and recovery capabilities with the technical owner before publishing; no guarantees or implied certifications.

### Interactive Demo Showcase
Use `DemoShowcase` with an ordered list of existing gallery IDs from `demo-placement.ts`. It mounts a single native player using the existing bilingual script and existing character assets. Workflow selection stops the previous playback; no autoplay, duplicate scripts, or new simulated product screens. The home candidate places the showcase immediately after the platform's business-area tabs: quote (default), invoice verification, shop-floor traceability. The platform candidate features purchase-to-invoice, lead-to-project, workstation traceability and training. General See it in action CTAs on these two templates target the inline player. A secondary link goes to the existing locale demo library. For future page templates use the contextual mapping (including six older solution pages already containing native demos, which should replace rather than duplicate those sections at migration). The Full Catalogue story makes all 15 demos selectable. Do not represent adjacent workflows as proof of unsupported capabilities, e.g. leave approval is not attendance tracking; no dedicated AI-email routing demo is currently listed. Keep demo skins independent of marketing typography and the approved palette.

### Contextual demos on incumbent page layouts (review branch)
The `ContextualDemo` adapter now inserts the approved showcase into existing solution, industry and article layouts on the review branch. Seven directly relevant solution pages replace their older single-player blocks at the same `#demo` anchor; digital forms is the exception with three genuinely related workflows (NCR, inspections, hazards). Do not add tangential demos to portal, estimating or IoT solution pages just to fill space. All three industry pages include three or four sector-specific workflows; manufacturing and the other industry hero demo CTAs target the inline `#demo` anchor. Seven articles embed relevant workflows at `#article-demo`, retaining their article content, internal solution links and a link to the full demo library. The general guide now selects quotation and invoice workflows rather than rendering an empty demo section. Social media remains available in the full catalogue and mapped to future sales/marketing content rather than misrepresenting a different existing solution. The central filterable gallery remains intact. Storybook Page templates / Contextual demos contains preview examples for each solution/industry grouping; use the actual Next.js routes for full-page review. No production deployment or metadata changes.

### Solution and industry page candidates
Review `Page templates / Solution` (quotation automation) and `Page templates / Industry` (manufacturing), each with English and Spanish stories. Their data-driven compositions use `marketing-page-template.tsx` and content adapters in `marketing-page-content.ts`. Both share site chrome, the approved Hero, contextual demo, FAQ, illustrated CTA and contact preview. Solution pages focus on one outcome and workflow; industry pages show connected capabilities, jumping to detailed sections including operator competency, with real staging captures where available. Preserve existing catalogue copy, FAQs and article routes; no independent design tokens or new demo scripts. Existing homepage and architecture preview navigation leads to these two stories only, keeping other links unchanged. These are review candidates, not changes to the live Next.js page templates, metadata, structured data or lead form. Confirm both page structures before extending them across the catalogue.

### Homepage redesign (review)
The homepage shows one idea: ProcessSpark prepares the work and people decide. This replaces the earlier homepage composition notes above. Order: hero, exceptions, business-area tabs, statement CTA, demos, solution index, industries, implementation, FAQ, contact. `homepage-visuals.tsx` holds the four page-specific pieces:
- `HomeHeroVisual`: one finished job for each promise in the H1, with the person responsible.
- `ExceptionField`: 38 invoices with one flagged, using `lib/invoice-demo.ts`. These are demo figures, not customer results; keep the note that says so.
- `SolutionIndex`: the same eight solution destinations as the former card grid, grouped by team.
- `LeadScale`: the three implementation options on a scale from the customer's team to ProcessSpark.
The contact section is the only closing CTA. Use `Portrait` for small face crops; it does not rely on `object-view-box`, which Safari and Firefox do not support.

### Quotation page redesign (review)
The quotation candidate uses one worked example throughout: the Tandrel RFQ from `lib/quotes-demo.ts`, also played by the inline demo. `quote-visuals.tsx` holds the hero composition (customer email and the draft that answers it) and the traceable price, which is also available as Section patterns / Traceable Price. Update the demo script rather than copying new figures into the page.
Give each section a different illustration and keep it consistent with the claim beside it. Hero and FeatureShowcase accept a `visual` node for page-specific compositions. In template data, `cta.accent` selects the statement CTA and `demo` overrides the inline demo heading. ImpactSplit accepts `people` and `maxPeople` so its starting example suits the audience.

### Editorial rhythm and early discovery CTA
Keep the illustrated discovery CTA directly after the relevant demo on the solution and industry page templates; the contact section and FAQ still close the page. Use elevated cards for actual selectable collections, not repeated text blocks. The new `EditorialList` pattern has three reviewable variants (flat linked rows, unboxed columns and icon jump navigation). All inherit typography, line colours and spacing from the established theme. The manufacturing template uses a four-link capability index, real screenshot features, and a five-tab workflow showcase rather than text-card grids. The tab panels retain their existing capability anchors and content; they can include checklists and real screenshots. Quotation automation uses open editorial blocks and a manufacturing spotlight with the approved Adrian artwork. Keep the homepage, deployed routes, CTA labels, demo catalogue and SEO metadata unchanged during this review.

## Story illustrations and the eight new solution pages (30 December 2026)

Stories: **Page templates / Solution pages**, English and Spanish. Content and drawings live in `components/design-system/solution-pages/`, one file per page. `kit.tsx` assembles the page, `paths.ts` maps menu links to stories.

David singled out the quotation and homepage hero illustrations as the standard to follow. What makes them work, and what every new illustration needs:

1. **One real event.** A named person, a customer, a figure. Not a generic screen.
2. **The words that matter are highlighted** in what someone said or wrote.
3. **The outcome is the largest thing** in the picture. Orange marks only what needs attention.
4. **A person decides at the end.** Show who, with their portrait.

Use `scene()` and `StoryScene` from `components/design-system/story-scene.tsx` for this pattern in heroes (`large`), tabs, feature sections and media-first cards: source, panel, outcome, person, then their words with `*asterisks*` around the parts to highlight. Do not use `ProductIllustration` for new pages. Each page also has one exhibit of its own (batch trace, skills matrix, carried facts, supplier slips, method statement, week of hours, five emails, week plan). Do not reuse an exhibit on another page.

People, companies and figures match the demo on the same page (`lib/flow-demo.ts`, `lib/quotes-demo.ts`). Capabilities were checked against the platform's help articles. Say plainly what a product does not do.

On phones, redraw an exhibit so its point is visible without scrolling sideways. Avoid the older images with green panels or invented product screens.

The homepage team tabs and every tab, first-step and related card on the quotation page now use the same illustration.

**Service pages** (stories: Page templates / Service pages) use the same kit. Services has four items: AI consulting and automation, implementation, systems integration, and custom software. Data and analytics is a tab on custom software; cloud infrastructure and web development are no longer separate services. A page without a relevant demo omits the demo section, and its second hero button becomes "See an example".

## The whole website in the new style (31 December 2026)

Sections above that describe the Platform, Cybersecurity, Industry and contextual-demo candidates are history. This is the current structure.

- `components/design-system/page-frame.tsx` gives every page its menu, main area, contact form and footer. The website shows the real form; Storybook shows a copy that sends nothing.
- `solution-pages/` holds one file per solution, service and industry page. `site-pages/` holds everything else: hubs, problem pages, guides, demos, about, security and privacy.
- `siteRoute(lang, path)` writes every internal link. It gives the real address on the website and the matching story in Storybook (`solution-pages/paths.ts`).
- Each page has one main illustration of its own. Do not reuse it on another page.
- **Menu rule:** every entry opens its own page. No page appears twice and no entry only jumps to a section. The entries live in `architecture.ts`.
- The ad pages under `/lp/` keep their earlier design. They are `noindex` and not in the menu.

### Check before publishing

```
npm run build && npm start
npm run check:site
```

The check fails on a duplicated menu entry, a broken link or anchor, a repeated title or description, a title over 60 characters, a page without exactly one main heading, or a wrong canonical address.
