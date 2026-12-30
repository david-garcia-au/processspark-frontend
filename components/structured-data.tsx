import { getDictionary, hreflang, localePath, socialImagePath, type Locale } from "@/lib/i18n";
import { pageSeo, type SeoPath } from "@/lib/seo-pages";
import { breadcrumbTrail, pagesUnder } from "@/lib/site-pages";
import { isArticleId, publicationDate } from "@/lib/resources/articles";
import { absoluteUrl, defaultPhone, readyPhones, site, socialLinks } from "@/lib/site";

type Question = { question: string; answer: string };
type PageType = "WebPage" | "CollectionPage" | "AboutPage";

const organizationId = absoluteUrl("/#organization");
const pageUrl = (lang: Locale, path: string) => absoluteUrl(localePath(lang, path));
const websiteId = (lang: Locale) => `${pageUrl(lang, "/")}#website`;

function JsonLd({ graph }: { graph: object[] }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}

const faqNode = (lang: Locale, url: string, faq: Question[]) => ({
  "@type": "FAQPage", "@id": `${url}#faq-data`, url, inLanguage: hreflang[lang],
  mainEntity: faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
});

const listNode = (lang: Locale, paths: SeoPath[]) => ({
  "@type": "ItemList",
  itemListElement: paths.map((path, i) => ({ "@type": "ListItem", position: i + 1, url: pageUrl(lang, path), name: pageSeo(lang, path).title })),
});

/** schema.org data for any page. Titles, descriptions and questions are the
 * ones visitors see, so the two cannot drift apart. */
export function PageStructuredData({ lang, path, type = "WebPage", faq }: { lang: Locale; path: SeoPath; type?: PageType; faq?: Question[] }) {
  const { title, description } = pageSeo(lang, path);
  const url = pageUrl(lang, path);
  const offered = /^\/(solutions|services)\/./.test(path);
  const slug = path.replace("/resources/articles/", "");
  const published = isArticleId(slug) ? publicationDate(slug) : undefined;
  const provider = { "@type": "Organization", "@id": organizationId, name: site.name, url: absoluteUrl("/") };
  const children = type === "CollectionPage" ? pagesUnder(path) : [];
  return <JsonLd graph={[
    {
      "@type": type, "@id": `${url}#webpage`, url, name: title, description, inLanguage: hreflang[lang],
      isPartOf: { "@id": websiteId(lang) },
      ...(offered ? { about: { "@id": `${url}#service` } } : type === "AboutPage" ? { about: { "@id": organizationId } } : {}),
      ...(children.length ? { mainEntity: listNode(lang, children) } : {}),
    },
    { "@type": "BreadcrumbList", itemListElement: breadcrumbTrail(lang, path).map((entry, i) => ({ "@type": "ListItem", position: i + 1, name: entry.name, item: pageUrl(lang, entry.path) })) },
    ...(offered ? [{ "@type": "Service", "@id": `${url}#service`, url, name: title, description, provider }] : []),
    ...(published ? [{
      "@type": "Article", "@id": `${url}#article`, mainEntityOfPage: { "@id": `${url}#webpage` }, headline: title, description,
      image: [pageUrl(lang, `/social-image${path}`)], author: provider, publisher: provider, inLanguage: hreflang[lang],
      datePublished: published, dateModified: published,
    }] : []),
    ...(faq?.length ? [faqNode(lang, url, faq)] : []),
  ]} />;
}

/** The home page also describes the company, the website and what it offers. */
export function HomeStructuredData({ lang, faq }: { lang: Locale; faq: Question[] }) {
  const { seo } = getDictionary(lang);
  const home = pageUrl(lang, "/");
  const offers = [...pagesUnder("/solutions"), ...pagesUnder("/services")];
  return <JsonLd graph={[
    {
      "@type": "Organization", "@id": organizationId, name: site.name, url: absoluteUrl("/"), description: seo.description, slogan: seo.tagline,
      email: site.email, telephone: defaultPhone().e164Dashed, sameAs: socialLinks.map((link) => link.url),
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") }, image: absoluteUrl(socialImagePath(lang)),
      contactPoint: readyPhones().map((phone) => ({
        "@type": "ContactPoint", contactType: "customer service", email: site.email, telephone: phone.e164Dashed,
        ...(phone.default ? {} : { areaServed: phone.region }), availableLanguage: ["en", "es"],
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog", name: seo.jsonLd.offerCatalogName,
        itemListElement: offers.map((path) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${pageUrl(lang, path)}#service`, name: pageSeo(lang, path).title, url: pageUrl(lang, path) } })),
      },
    },
    { "@type": "WebSite", "@id": websiteId(lang), url: home, name: site.name, description: seo.description, inLanguage: hreflang[lang], publisher: { "@id": organizationId } },
    { "@type": "WebPage", "@id": `${home}#webpage`, url: home, name: seo.title, description: seo.description, inLanguage: hreflang[lang], isPartOf: { "@id": websiteId(lang) }, about: { "@id": organizationId } },
    faqNode(lang, home, faq),
  ]} />;
}
