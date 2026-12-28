# ProcessSpark Web Design System — v0.1 review branch

## Launch locally

From this branch run `npm ci`, then `npm run storybook` (http://localhost:6006).
`npm run build-storybook` creates `storybook-static/`; no hosting is configured.
Use `npm run dev` separately for the current website. This branch introduces no live routes or production redesign.

## Review workflow

- Open **Page templates / Homepage** or **Invoice processing** to see a complete composition. Use the English/Spanish stories or Localized story with the toolbar.
- Use the viewport toolbar for 1440, 1280, 768, 390 and 320 px examples. Brand theme is a toolbar selection.
- Each section has English, Spanish and/or variant stories. The English/Spanish stories expose serializable props in Controls. **Localized** uses curated content, not Controls. Storybook controls alone do not persist changes: save approved values as args or page config.
- Review headings and copy, spacing, keyboard interactions, contrast and layouts. Run the accessibility addon; a pass is not an accessibility certification.
- No Storybook assets are deployed to the live app. Later publish a separate password-protected static Amplify app.

## Rules for coding agents

**Sell the outcome. Show the experience. Explain the technology.**
Avoid duplicated eyebrow labels, large ornamental headings, invented performance claims or screenshots that only show configuration when the user outcome is available.
Approved copy reference: “Send quotations faster and win more business.” Supporting copy explains incoming enquiries, catalogue matching and human review. No guaranteed revenue outcome.
The card grid is another reference: “What can we automate?” followed by concrete examples in one or two sentences.
Use natural local Spanish and Australian English; one H1 per page, nested H2/H3, page-specific intent/metadata, reciprocal hreflang, existing URL and sitemap rules (see seo-page-ownership.md). Keep CTA language consistent.
Use genuine existing product assets; do not expose private or identifiable customer data. Do not assert security, compliance, integrations, certifications or savings without validation.
Use brand palette and semantic typography tokens; Manrope for the new layer; restrained orange accent for meaningful emphasis, never body copy. Avoid scroll-linked layout changes; respect reduced motion.
Reuse existing section families instead of inventing a new section for each page. Prefer props/variants if reuse is demonstrable.
The gallery uses original designs inspired by common SaaS patterns, not proprietary UI replicas.

## Component library

Ten families: Hero, FeatureShowcase, TabbedShowcase, ContentGrid, VisualCards, CTABanner, ProcessSteps, TrustEvidence, FAQSection, ContactSection. Foundations: DesignTheme and Actions use scoped .psds styles. The Navigation and Footer stories import the website’s actual Header and Footer via thin locale adapters, with the site’s original CSS and local Manrope font. The homepage and invoice previews use the same real chrome; the experiment theme applies only to the new page sections. The cookie banner uses the real consent component in footer and full-page previews (no analytics script). Route links retain their production hrefs but Storybook is not a Next.js router or live website; switch language through the Storybook toolbar or explicit English/Spanish stories.
Component props contain content, theme, layout, media and links, not customer-specific APIs. The ContactSection accepts the production ProcessBrief via children; the contact example is a local-only form, never a lead submission. Replace preview anchors with verified destinations during page migration. Existing production header/contact/footer are not changed.
The sample homepage puts business problems before technology pillars, highlights the three implementation options early and shows actual available public SaaS image assets. The invoice example is a proposed sales composition; confirm all claims before publishing. Product assets are currently English screenshots for both locales; capture Spanish images after review.
The new theme uses the repository navy/blue/orange palette, scoped separately from legacy CSS. Alternative themes are examples, not client projects. Keep generic components independent of Next router and APIs; first extract to a private versioned package when a second project needs them. Do not create unnecessary monorepo overhead.

## Next

Approve stories and page compositions with David before modifying production. Add browser regression tests and evaluate any required migration adapters. Preserve existing SEO paths, live CTAs, contact submission, and existing sections not yet migrated.
