# SEO page ownership — 26 December 2026

Maintain **one primary URL per keyword/search-intent cluster per locale**. Related terms can appear naturally elsewhere as context, but diagnostic pages should not duplicate product sales copy. Keep all existing problem hub anchors and locale-prefixed URLs. Problem guides explain symptoms, examples, review/control, measurements, and FAQs; solution pages own commercial intent; industry pages own sector-specific demand.

## Page map
Paths below are locale-less; both /en and /es are indexable, self-canonical, reciprocal hreflang. Commercial landing pages under /lp/ remain noindex, not in sitemap.

| Path | EN primary theme | ES primary theme | Intent / boundary |
|---|---|---|---|
| / | AI and business process automation for SMEs | automatización de procesos con IA para pymes | core commercial |
| /problems | business process automation examples | ejemplos de automatización de procesos | broad discovery; 20 short problem summaries |
| /problems/retyping-paper | manual data entry, PDF data extraction | extracción de datos de PDF | diagnose received documents; not electronic form software |
| /problems/spreadsheet-few-people | analyse Excel with AI | analizar Excel con IA | diagnose reporting bottlenecks |
| /problems/know-how-in-heads | knowledge retention, AI for technical manuals | gestión del conocimiento técnico | diagnose expert dependency |
| /problems/forms-not-filled | paper inspection checklists, paperless inspections | digitalización de inspecciones, partes de trabajo digitales | diagnose missing records at source; not document OCR |
| /problems/invoice-mismatch | invoice discrepancies, three-way matching | errores y validación de facturas de proveedores | investigate discrepancies; not AP software sales |
| /problems/chasing-suppliers | missing and expired supplier documents | control de documentación de proveedores | expiry/collection workflow |
| /problems/slow-quotes | RFQ processing time, manual quoting | agilizar presupuestos comerciales | diagnose bottleneck; not quotation software |
| /problems/machine-stops | equipment condition monitoring | monitorización de equipos industriales | threshold alerts; not predictive claims |
| /solutions/digitise-paperwork | digital forms, document automation | formularios digitales, automatización de documentos | commercial |
| /solutions/talk-to-your-data | AI business data assistant | asistente de IA para datos empresariales | commercial |
| /solutions/talk-to-your-documents | AI document search, AI knowledge management | búsqueda documental y gestión del conocimiento con IA | commercial; not full DMS |
| /solutions/invoice-bookkeeping | supplier invoice automation, invoice matching software, AP invoice verification | automatización de facturas de proveedores | commercial; not full AP suite |
| /solutions/quotes-rfqs | manufacturing quoting software, quoting software, RFQ automation (secondary: quotation software) | software de presupuestos comerciales | commercial; tariff and discount-based quoting |
| /solutions/estimating-bids | estimating and bid automation | automatización de presupuestos a medida y licitaciones | separate no-tariff estimating intent |
| /solutions/supplier-portal | supplier portal software | portal de proveedores | commercial |
| /solutions/sensors-iot | industrial IoT monitoring | monitorización industrial con sensores IoT | commercial, thresholds not validated predictive models |
| /solutions/quality-management | non conformance management software, non conformance reporting | gestión de no conformidades, software de gestión de calidad | commercial focusing on NCR/corrective actions, not a comprehensive or certified QMS |
| /industries/manufacturing | manufacturing process automation, production management software | digitalización industrial, automatización de procesos industriales | industry |
| /industries/equipment-maintenance | equipment maintenance workflows, digital inspections | software de mantenimiento industrial, partes de trabajo digitales | industry, not full CMMS |
| /industries/accounting-firms | accounting workflow automation | automatización de procesos para despachos contables | industry |

## Keyword evidence
Original workbook: ProcessSpark_SEO_Keyword_Research.xlsx, 25 Dec 2026, AU/ES regional estimates from SE Ranking, Serpstat and DataForSEO. Commercial priorities: AU accounts payable automation 320/month KD25; quotation software 210 KD21; manufacturing quoting software 40 KD18; digital forms 260 KD17; non conformance management software 10 KD8. ES automatización de facturas 40 KD9; programa para hacer presupuestos 170 KD32; formularios digitales 50; gestión de no conformidades 20 (KD unavailable).

Supplemental Treg/Serpstat lookup, 26 Dec 2026 ($0.0045 actual): AU database PDF data extraction 50/month KD6; three way matching 50 KD3; knowledge retention 30 KD1 (broad intent); equipment condition monitoring 20 KD13; condition monitoring sensors 10 KD1; non conformance reporting 20 KD7; non conformance management software 10 KD1. ES database formularios digitales 50/month and validación de facturas 30/month, no KD returned. Other requested phrases returned no data, not proof of zero demand. Provider-specific estimates, not Google Search Console actual impressions or guarantees. Preserve original commercial ownership when a term has broad or overlapping intent.

## Follow-up
After deployment inspect sitemap and key URLs in Search Console (especially quotes, invoice, quality); request indexing where appropriate. Monitor query-to-page clicks/impressions by country and locale after data accumulates. If two URLs repeatedly swap for the same query, inspect actual SERP intent and adjust internal links and copy. Don't redirect or canonicalise distinct pages merely because they share a theme.
The eight expanded problem pages are themselves practical guides; avoid launching near-duplicate articles. Future standalone articles should target distinct questions such as measuring quotation cycle time using a worked example or building an invoice exception review checklist, only after validating demand and intent.

## Editorial resources (26 December 2026)

Resources is now a top-level navigation category. The existing /resources URL is a discovery hub and links directly to the unchanged downloadable PDF files and guide summaries under /resources/downloads. /demos remains its existing canonical route. The seven articles use the same stable slugs in both locales (per the repository's localisation convention), self-canonical URLs, alternate languages, Article and BreadcrumbList JSON-LD, and individual share cards. The article bodies avoid product sales intent and give implementation examples rather than invented performance claims.

| Article slug (under /resources/articles/) | Informational intent | Commercial or diagnostic destination |
|---|---|---|
| automate-rfqs | Measure RFQ turnaround, build a draft-only workflow, handle commercial exceptions | /solutions/quotes-rfqs |
| automate-supplier-invoice-verification | Invoice exception review checklist and practical matching rules | /solutions/invoice-bookkeeping |
| manufacturing-processes-to-automate | Assess seven processes around an existing ERP | /industries/manufacturing |
| digitise-non-conformance-management | Worked NCR example, evidence, actions and effectiveness checks | /solutions/quality-management |
| digital-production-traceability | Design a record model and test forward/backward retrieval | /industries/manufacturing |
| digital-maintenance-inspections | Design inspection-to-action handoffs and escalation rules | /industries/equipment-maintenance |
| ai-business-process-automation-guide | Select, baseline and validate a bounded AI pilot | /problems |

Do not assign the original commercial keyword volume estimates to these informational articles: they are related long-tail topics, not newly validated search-volume figures. Monitor query/page data in Search Console and refine as evidence accumulates. All screenshots are existing published demonstration assets; future maintenance imagery can be captured from staging after reviewing the article and industry page together. Each relevant article reuses an existing interactive scripted demo; no new third-party video embeds are introduced.


## Homepage template SEO refinement — 29 December 2026

Reference the original [keyword research workbook](https://chatgpt.com/library?file_id=libfile_23fa42f2e57881918b3ac70c9fb1f26d&account_id=personal) (140 queries, 25 December) and the 27 December intelligence baseline before creating or revising every page template. The homepage remains the owner of broad business process automation intent, not of individual use-case terms.

| Market | Keyword | Estimated monthly volume | Organic KD (SE Ranking) | Treatment |
|---|---|---:|---:|---|
| AU | business process automation | 260 | 36 | Primary homepage category |
| AU | business process automation software | 70 | 34 | Secondary platform context |
| AU | workflow automation | 210 | 60 | Natural supporting copy / FAQ |
| AU | AI automation Australia | 40 | 15 | Regional relevance, not keyword stuffing |
| AU | AI automation agency | 390 | 13 | Evaluate a dedicated managed implementation/services page after SERP and intent validation; do not reposition the platform or duplicate homepage intent |
| ES | automatización de procesos | 480 | 23 | Primary homepage category |
| ES | automatización de procesos con IA | 320 | 33 | Primary supporting category |
| ES | automatización de tareas | 110 | 8 | Natural supporting copy |
| ES | automatización de procesos empresariales | 50 | 14 | Natural supporting FAQ |

Retain the concrete outcome-focused hero H1 and the existing title tags and metadata. Strengthen category wording in the hero description, platform H2, three additional FAQ questions (process automation definition, AI vs rule-based workflows, SME suitability), and visible geographic context in the contact copy. Preserve the eight solution cards, seven showcase tabs, existing CTA wording and layouts. The template is a review candidate, not a live page.

Future solution-page priority: dedicated AI email routing/draft replies/tracking, following validation of search demand, product capability and the URL/metadata plan. Keep its existing contact destination until an approved indexable page exists. Assess AI automation services separately before creating a page; the adjacent agency term is not a reason to describe the platform as an agency. Keep knowledge and business-data solution URLs distinct.

For each future solution, industry, problem or article template: record primary intent and keyword evidence for AU/ES, preserve existing canonical routes/hreflang, verify links and claims, and review actual search intent (especially broad AP, MES, CMMS and DMS terms). Use FAQs to answer genuine buyer questions, not to inflate keyword counts. After deployment, validate crawlable HTML, metadata, sitemap/indexing and Core Web Vitals; use Search Console query-to-page performance to refine.

## Approved information architecture — 29 December 2026 (Storybook review)

Main navigation: **Platform · Solutions · Services · Resources · About**. Platform explains modules and configuration, Solutions addresses buyer problems, Services explains implementation support. Industries are part of the Solutions menu; Problems we solve remains a linked diagnostic hub and is also accessible through Resources and the footer. The homepage continues to own the broad automation category; no existing public canonical URL, sitemap or metadata is changed by this Storybook review.

- **Platform:** proposed future locale routes `/en/platform`, `/es/platform` (not yet live). One overview describes the twelve approved module areas rather than generating twelve overlapping pages. Module cards point to related existing pages where available (time and attendance and project management have no dedicated routes yet); the Storybook menu goes to the preview overview/anchors only. Primary intent: ProcessSpark platform capabilities and module evaluation, not broad business automation agency intent. Preserve distinct title, description, self-canonical, reciprocal hreflang and sitemap entry when approved for production.
- **Solutions:** five business groups and a sixth industry group. Preserve each existing solution URL and its keyword ownership even if the displayed label changes. Keep the familiar names, use specific search-intent phrases in metadata, H1/supporting copy and FAQs. Use `/industries/manufacturing` and its verified `#competency` section for traceability and skills until dedicated intent is demonstrated. Preserve distinct document/data pages. Industry links remain unchanged.
- **Services:** core services are business process automation, AI consulting/custom solutions, platform implementation and systems integration; supporting services are data and analytics, cloud infrastructure and web development. At review stage use the homepage implementation and contact sections; no speculative indexable service URLs. Evaluate a dedicated service overview and distinct service-intent pages after demand and actual offer are confirmed; avoid competing with homepage/solution intent.
- **AI email automation:** link to contact until the dedicated solution page and capability validation are approved; no invented route. Retain all current diagnostic and editorial URLs and their internal links.
- **Resources:** articles, demos, downloads and business automation guides (the existing problems hub). Do not advertise tools, downloads, pricing or features until available.
- Review any new page against original AU/ES keyword evidence and verify its destination, real product claims, canonical ownership and localized copy before deploying. Navigation links are descriptive labels and ordinary anchors. Storybook preview paths are not production URLs.

The new review-only header reuses existing HeaderBar interactions. The Platform overview candidate uses the existing design-system components. Production header/footer render the existing catalogue by default; no published routes are modified.

**Platform refinement:** AI automations; Sales and orders; Procurement; Manufacturing execution; Quality management; Equipment maintenance; Employee portal; Training and skills; Time and attendance; Project management; Documents and knowledge; Digital forms and workflows. These are software capabilities, not twelve new indexable URLs. The navigation uses existing blue outline icons; all canonical solution and industry destinations remain intact.

**Cybersecurity resource:** proposed routes `/en/resources/cybersecurity` and `/es/resources/cybersecurity` for buyer due diligence about ProcessSpark's security approach, not a cybersecurity consulting or generic security keyword landing page. Bilingual Storybook candidate only. Verify all claims with the technical owner before approval, then add locale metadata, self-canonicals, reciprocal hreflang, internal links and sitemap entries in production migration.

**Demo distribution:** Preserve both localized demo-library URLs and anchors. The review-only homepage and platform candidates reuse the native player inline; `components/design-system/demo-placement.ts` maps every demo to relevant module/solution/industry/topic content. Use contextual demo sections and anchor CTAs on new marketing templates; replace existing native demo blocks rather than duplicate them. Preserve existing page-specific search intent and metadata; do not add new indexable pages solely to duplicate a demo or create misleading capability claims. After approval, track demo selection, start, completion and subsequent discovery-call conversion; validate page performance before publishing.

**Contextual demo route integration (review branch):** existing solution `#demo` and article `#article-demo` anchors are preserved. Seven matching solution pages, all three industry pages, and all seven articles now use the reusable contextual player; retain the full bilingual gallery. Existing paths, canonical ownership and editorial content are unchanged. No demo is manufactured for a page that lacks a genuinely relevant existing script. These route components are changed only on the review branch, not published.


## Keyword plan for the US, Australia and Spain — 30 December 2026

Sources, all through TREG: SE Ranking (189 English phrases checked in both the US and Australia, 138 Spanish phrases in Spain), Serpstat (related phrases and a second opinion on the shortlist), 26 live Google result pages, and the site's own Search Console. Volumes are monthly estimates; KD is difficulty from 0 to 100. Providers disagree, sometimes widely, so treat a figure as a guide to order of magnitude and check the live results before building a page. Where two figures appear they are SE Ranking / Serpstat.

**Starting point.** Search Console, October to 28 December: 572 impressions, 2 clicks, average position 35. The site is new, so target specific phrases with weak results first. Broad terms such as "business process automation" stay on the homepage as context and are not a short-term traffic source.

**Wording.** Write "quote" and "quoting software" in English; "quotation" is secondary and mostly Australian. Write "small business" or "small and medium-sized businesses" in English rather than "SME", which US readers rarely use. "Pyme" is right for Spain. One `/en` page serves both the US and Australia, so avoid naming one country in shared metadata.

| Priority | Page | US | Australia | Spain |
|---|---|---|---|---|
| Done in Storybook | Quoting (`/solutions/quotes-rfqs`) | quoting software for manufacturing (Serpstat 1,600, KD 11); manufacturing quoting software 170 / 320, KD 11 to 14 | quoting software 210 / 260; quotation software 170 / 260 | Little demand; keep software de presupuestos comerciales |
| Done in Storybook | Homepage | business process automation 810 / 1,300; ai automation for small business 260 / 210 | business process automation 260 / 260 | automatización de procesos 480 / 480; automatización de procesos con IA 210 |
| 1 | Invoice checks (existing) | 3 way invoice matching 170; invoice matching software 110, KD 4 to 6 | 3 way match 110, KD 19 | conciliación de facturas y albaranes (specialists rank, volume not reported); ocr facturas 70 / 90 |
| 1 | Quality (existing), plus a free NCR template | non conformance report 590; template 110 / 170, KD 5 to 11 | non conformance report 260 / 210 | no conformidad 480, KD 4; no conformidades 480 / 70 |
| 1 | Manufacturing (existing) | software for small manufacturing business 210, KD 8; production tracking software 170, KD 6 to 7; manufacturing traceability software 110, KD 8 | low | sistema MES 590, KD 7 to 12; software MES 210 / 170 |
| 2 | Safety (new) | toolbox talk template 170 | swms template 1,600, KD 9; toolbox talk template 210, KD 4; swms app 40; whs software 70 | software PRL 70 |
| 2 | Purchasing and suppliers (new) | purchase requisition software 210, KD 14; supplier management software 170, KD 19 | purchase order software 110 / 140, KD 12 to 17 | homologación de proveedores 140, KD 6; gestión de proveedores 140, KD 10 |
| 2 | Training and skills (new) | training matrix software 90, KD 11; skills matrix template 320, KD 8 | skills matrix template 140 | matriz de competencias 110; matriz de polivalencia 90 |
| 3 | CRM for manufacturers (new) | crm for manufacturers 390, KD 9 to 11 | low | crm para pymes 110, KD 1 to 5 |

**Result-page notes.** "RFQ software" returns tools for buyers who send RFQs, so it belongs to a purchasing page, not the quoting page. "Quoting software for manufacturing" is led by tools for machine shops that price from drawings; keep our page explicit that it suits price-list selling. "Programa para hacer presupuestos" returns personal and trade budgeting tools, so do not target it. "SWMS template" results mix state regulators with small specialist sites: useful for visits, slower to convert. "CAE", "customer portal software" and "supplier portal" look attractive but need the matching product capability confirmed first.

**Before publishing any new page,** confirm the capability in the platform, give it a unique title and description in each language, and link it from the related solution, industry and resource pages.

## New solution pages and menu labels — 30 December 2026

Storybook candidates only. Each file in `components/design-system/solution-pages/` holds the proposed `seo.title` and `seo.description` for migration. Volumes are SE Ranking monthly estimates, with difficulty in brackets.

| Path | English primary phrase | Spanish primary phrase |
|---|---|---|
| /solutions/production-tracking | production tracking software: US 170 (6) | sistema MES: 590 (7) |
| /solutions/training-skills | training matrix software: US 90 (11) | matriz de competencias: 110 (9) |
| /solutions/crm-manufacturers | crm for manufacturing: US 480 (21); crm for manufacturers: US 390 (9) | crm para pymes: 110 (5) |
| /solutions/purchasing | purchase order software: AU 110 (17), US 20 (33) | homologación de proveedores: 140 (6); gestión de proveedores: 140 (10) |
| /solutions/health-safety | safety management software: US 320 (30), AU 90 (25); whs software: AU 70 (6) | software PRL: 70 (8) |
| /solutions/time-attendance | time and attendance software: US 660 (40), AU 110 (12) | software control horario: 480 (10) |
| /solutions/email-automation | ai email automation: US 170 (47) | low |
| /solutions/job-management | job management software: AU 320 (22), US 260 (22) | no volume reported |

Production traceability and training move from `/industries/manufacturing` to their own pages. The industry page keeps sector intent and links to them. Menu labels now use the searched term where it is also the clearest name; URLs of existing pages are unchanged.

**Confirm before publishing:** the time and attendance page does not claim to meet Spain's working-time record rules. The four service pages are listed below.

### Service pages

These replace the seven-item Services list in the 29 December information architecture.

| Path | English primary phrase | Spanish primary phrase |
|---|---|---|
| /services/ai-consulting | ai consulting for small business: US 590 (14), AU 40 (34) | consultoría ia: 320 (27) |
| /services/implementation | not researched; supports buyers already evaluating | not researched |
| /services/integration | system integration services: US 320 (12), AU 20 (19) | integración de sistemas: 140 (10) |
| /services/custom-software | custom software development: US 390 (35), AU 210 (13) | desarrollo de software a medida: 140 (5); desarrollo de aplicaciones web: 410 (5) |

The homepage keeps "business process automation". **Confirm before publishing:** the 15-minute free call, the one-team, one-quarter pilot and the promise to agree price before work starts all come from existing site copy or are new commitments the owner must accept.

## Current titles and descriptions — 31 December 2026

`lib/seo-pages.ts` is now the only place for the title and description of every page except the home page (`lib/i18n/en.ts` and `es.ts`). Pages, share images, breadcrumbs, structured data, the sitemap and `llms.txt` all read it. Where a phrase differs from the tables above, the file wins.

- Titles: at most 45 characters, because " | ProcessSpark" is added. Descriptions: 70 to 160. The build stops if either is out of range.
- English titles and descriptions avoid words that the US and Australia spell differently, so one English page can serve both until there is a US version.
- Solution pages answer "which software"; problem pages answer "how do I fix this"; guides answer "what is it and what are the steps". Keep a phrase in one of the three.
- Visible questions and the FAQ data come from the same array.

Phrases chosen from the lookups on 30 and 31 December 2026 (SE Ranking, monthly searches and difficulty):

| Page | Phrase | Market | Searches / difficulty |
|---|---|---|---|
| /solutions/quality-management | no conformidades | Spain | 480 / 6 |
| /solutions/contractor-portal | documentación CAE | Spain | 390 / 5 |
| /resources/articles/digital-maintenance-inspections | mantenimiento preventivo | Spain | 720 / 20 |
| /problems/forms-not-filled | partes de trabajo | Spain | 360 / 5 |
| /resources/articles/automate-rfqs | rfq significado | Spain | 110 / 7 |
| /solutions/customer-portal | customer portal software | US | 390 / 5 |
| /solutions/employee-service-desk | HR help desk software | US | 390 / 7 |
| /industries/equipment-maintenance | preventive maintenance checklist | US | 480 / 6 |
| /problems/retyping-paper | extract data from PDF | US | 480 / 19 |
| /industries/accounting-firms | accounting automation software | US | 590 / 15 |
| /industries/manufacturing | manufacturing software | US | 590 / 26 |
| /services/ai-consulting | AI consulting services | US | 1,300 / 58 |
| /services/custom-software | custom software development | Australia | 210 / 13 |
| / | business process automation | US | 810 / 41 |

These are estimates of demand, not forecasts of traffic. Check Search Console by country six to eight weeks after launch.

### Who the site is for

Small and mid-sized businesses. English pages say "SMBs" (spelled out on the home page), Spanish pages say "pymes". Do not publish headcounts, and do not lead titles with "small business": those searches bring companies that an off-the-shelf product serves better. Portals, estimating and machine monitoring are built for each customer; never describe them as ready-made.

## ISO 9001 pages and llms.txt — 31 December 2026

| Path | EN | ES | Intent / boundary |
|---|---|---|---|
| /solutions/iso-9001 | iso 9001 software (US 50, AU 10) | software iso 9001 (10) | Commercial support page. Very low search volume: it is for sales conversations and consultants |
| /resources/articles/iso-9001-2026-changes | iso 9001 2026 (US 30) | iso 9001 2026 (480, difficulty 15) | What changes and by when. Links to the page above |

Searches per month from SE Ranking, 30 December 2026.

Rules for ISO content:
- Say "supports ISO 9001". Never say the software is certified, or that it certifies or guarantees compliance.
- Never quote the standard: it is copyrighted. Explain in our own words and link to public official documents (`sources` in `lib/resources/articles.ts`).
- The page says internal audits, management review and the list of risks and opportunities are not covered. Check the platform before changing that, and change `lib/llms.ts` too.
- The history of changes is kept for 1 to 5 years, chosen by the customer. The platform default is 1 year.

`lib/llms.ts` holds the text that tells AI assistants who we are. Pages, modules and guides are added by themselves; review the `about`, `goodFit` and `limits` lists whenever the offer changes.

## Partner program — 31 December 2026

`/partners` is for people who advise businesses: lean, ISO 9001 and ERP consultants, integrators, HR advisers, accounting firms, IT providers. No search target: it is reached from the Resources menu, the footer, the ISO 9001 page, posts and direct messages.

**The commission is private.** Percentages, how long they last, minimums and time limits never appear on the site, in `lib/llms.ts`, in metadata or in public posts. They are in the partner guide (PDF), sent after a first conversation, and in the agreement.

What the page may say:
- Partners charge for their own services and keep all of it. They also earn a commission on the subscription.
- Two options: consultant partner (stays involved, free workspace, higher commission for longer) and Refer & Earn.
- We are not subject matter experts or consultants in the partner's field. No sales targets for now.
- The partner looks after the client relationship. Do not promise that the client always knows about the commission.
- Each client is registered and gets an ID. The partner portal does not exist yet: do not mention it on the site until it does.

## Social media page — 31 December 2026

`/solutions/social-media` explains the platform's social media module. Search volumes have not been checked, and the title is not aimed at the general "social media management" searches, where specialist tools compete.

It says there is no approval step and no YouTube comments, because the platform has neither today. Check the platform before changing that.

Networks: the platform lets a customer connect LinkedIn, Instagram and YouTube by themselves. The other networks and every tool on `/services/integration#connections` are supported by our integration provider but need work from us for each customer, so the site says "we connect them for you". Snapchat is left out while it is in closed beta. When a network is added to the platform, move it to "ready to use" here, on the page and in `lib/llms.ts`.
