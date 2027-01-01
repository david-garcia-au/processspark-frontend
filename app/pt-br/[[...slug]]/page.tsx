import { solutionPage } from "@/components/design-system/solution-pages";
import { PageStructuredData, HomeStructuredData } from "@/components/structured-data";
import { homepageContent } from "@/components/design-system/homepage-content";
import { ServicesHub, servicesFaq } from "@/components/design-system/site-pages/services-hub";
import { IndustriesHub, industriesFaq } from "@/components/design-system/site-pages/industries-hub";
import { DemosPage } from "@/components/design-system/site-pages/demos-page";
import { PrivacyPage } from "@/components/design-system/site-pages/privacy";
import { PageSection } from "@/components/design-system/site-pages/shared";
import { DemoShowcase } from "@/components/design-system/demo-showcase";
import { demosFor } from "@/components/design-system/demo-placement";
import { HomepageTemplate } from "@/components/design-system/homepage-template";
import { SolutionTemplate } from "@/components/design-system/marketing-page-template";
import { brazilMenus } from "@/components/design-system/br-navigation";
import { tailoredSolutions } from "@/components/design-system/architecture";
import { guides } from "@/lib/i18n/br-guides";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeaderBar } from "@/components/header-bar";
import { Footer } from "@/components/footer";
import { ProcessBrief } from "@/components/process-brief";
import { Hero, ProcessSteps, EditorialList, FAQSection, ContactSection, DesignTheme } from "@/components/design-system/sections";
import { scene, StoryScene } from "@/components/design-system/story-scene";
import { site, absoluteUrl } from "@/lib/site";
import { languageAlternates } from "@/lib/alternates";

import { brazil as dict } from "@/lib/i18n/br";
import { commercial } from "@/lib/i18n/br-commercial";
import { brAds, isBrAd, brPaths, isBrPage, type BrPath } from "@/lib/i18n/br-paths";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...brPaths, ...brAds].map(path => ({ slug: path.split("/").filter(Boolean) }));
}

type Props = { params: Promise<{ slug?: string[] }> };
async function getPath({ params }: Props) {
  const path = "/" + ((await params).slug ?? []).join("/");
  const ad = isBrAd(path);
  const source = ad ? path.replace("/lp/", "/solutions/") : path;
  if (!isBrPage(source)) notFound();
  return { path: source, ad, route: path };
}

const href = (path: BrPath) => path === "/" ? "/pt-br" : "/pt-br" + path;
const link = (path: BrPath) => ({ href: href(path), label: commercial[path].label });

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { path, ad, route } = await getPath(props);
  const { title: topic, description } = commercial[path];
  const title = topic + " | ProcessSpark";
  const url = absoluteUrl(ad ? "/pt-br" + route : href(path));
  const images = [absoluteUrl("/pt-br/social-image")];
  return {
    title, description, metadataBase: new URL(absoluteUrl("/")),
    robots: ad ? { index: false, follow: false } : undefined,
    alternates: ad ? { canonical: url } : { canonical: url, languages: languageAlternates(path) },
    openGraph: { title, description, locale: "pt_BR", siteName: "ProcessSpark", type: "website", url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const childrenOf = (parent: string) => brPaths.filter(p =>
  p.startsWith(parent + "/") && !p.slice(parent.length + 1).includes("/"));
const resources: BrPath[] = ["/resources/articles", "/demos", "/resources/downloads", "/resources/cybersecurity"];
function relatedPages(path: BrPath): BrPath[] {
  if (path === "/resources") return resources;
  if (path === "/") return ["/solutions", "/industries", "/problems", "/services", "/resources", "/partners"];
  const children = childrenOf(path);
  if (children.length) return children;
  const siblings = childrenOf(path.slice(0, path.lastIndexOf("/"))).filter(p => p !== path);
  if (path.startsWith("/problems/")) {
    const fixes: Record<string, BrPath> = {
      "know-how-in-heads": "/solutions/talk-to-your-documents", "retyping-paper": "/solutions/digitise-paperwork",
      "slow-quotes": "/solutions/quotes-rfqs", "invoice-mismatch": "/solutions/invoice-bookkeeping",
      "spreadsheet-few-people": "/services/custom-software", "forms-not-filled": "/solutions/digitise-paperwork",
      "chasing-suppliers": "/solutions/supplier-portal", "machine-stops": "/industries/equipment-maintenance",
    };
    return [fixes[path.split("/")[2]], "/resources/articles", "/demos"];
  }
  return siblings.length ? siblings.slice(0,3) : ["/platform", "/services", "/solutions"];
}

export default async function BrazilPage(props: Props) {
  const { path, ad, route } = await getPath(props);
  const copy = commercial[path];
  const page = path === "/" ? "home" : path.startsWith("/industries") ? "industries"
    : path === "/about" ? "about" : path === "/platform" ? "platform" : "solutions";
  const common = { lang: "pt-br", page, path: route, brandLabel: dict.common.brandLabel, switcherCopy: dict.languageSwitcher } as const;
  const related = relatedPages(path);
  const article = path.startsWith("/resources/articles/");
  const demos = demosFor(path === "/" ? "homepage" : path === "/platform" ? "platform" : path);
  const trail = ["/" as BrPath, ...brPaths.filter(p => p !== "/" && (path === p || path.startsWith(p + "/"))).sort((a,b) => a.length - b.length)];
  const schema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1,
      name: commercial[p].label, item: absoluteUrl(href(p)) })),
  };
  const visual = scene(["Equipe", "agora", "mail"], [copy.label, ...copy.rows],
    ["Próxima etapa", copy.steps[1], "neutral"], "marta", copy.message);
  const lang = "pt-br";
  if (path === "/") return <><HomeStructuredData lang={lang} faq={homepageContent(lang).faq.items} /><HomepageTemplate lang={lang} /></>;
  if (path === "/industries") return <><PageStructuredData lang={lang} path={path} type="CollectionPage" faq={industriesFaq(lang)} /><IndustriesHub lang={lang} /></>;
  if (path === "/services") return <><PageStructuredData lang={lang} path={path} type="CollectionPage" faq={servicesFaq(lang)} /><ServicesHub lang={lang} /></>;
  if (path === "/privacy") return <><PageStructuredData lang={lang} path={path} /><PrivacyPage lang={lang} /></>;
  if (path === "/demos") return <><PageStructuredData lang={lang} path={path} /><DemosPage lang={lang} /></>;
  if (!ad && path === "/solutions/quality-management") {
    const data = solutionPage("quality-management", lang);
    return <><PageStructuredData lang={lang} path={path} faq={data.faq.items} /><SolutionTemplate lang={lang} data={data} /></>;
  }
  const structured = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
  if (!ad && /^\/(solutions|industries|services)\//.test(path)) {
    const tailored = tailoredSolutions.has(path.split("/")[2]);
    const setup = commercial["/services/implementation"];
    return <>{structured}<SolutionTemplate lang="pt-br" page={path.startsWith("/services/") ? "services" : page} data={{
      path, hero: { title: copy.heading, description: copy.description, visual: <StoryScene story={visual} large /> },
      beforeDemo: [{ kind: "steps", props: { id: "capabilities", title: "Como funciona na prática",
        description: tailored ? "Desenvolvemos esta solução sob medida. O escopo e as integrações são definidos com cada cliente." : undefined,
        items: copy.steps.map((description,i) => ({ title: copy.stages[i], description })) } }],
      cta: { title: "Mostre como sua equipe trabalha hoje.", accent: "Vamos identificar o primeiro passo.", description: setup.answer },
      sections: [
        ...(path === "/solutions/quotes-rfqs" ? [{ kind: "impact" as const, props: { lang: "pt-br" as const, href: "#contact", variant: "calculator" as const, people: 3, activity: "Estimativa do valor anual do tempo poupado na preparação de orçamentos." } }] : []),
        { kind: "feature", props: { title: setup.heading, description: setup.description,
          items: setup.stages.map((title,i) => ({ title, description: setup.steps[i] })) } },
        { kind: "editorial", props: { title: "Explore também", layout: "columns", items: related.map(p => ({
          title: commercial[p].label, description: commercial[p].description, link: { label: "Ver detalhes", href: href(p) },
        })) } },
      ],
      faq: { title: "Perguntas frequentes", items: [copy, commercial["/platform"], commercial["/"]].map(({question,answer}) => ({question,answer})) },
    }} /></>;
  }
  return <>
    {!ad && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
    <a className="skip-link" href="#main">{dict.common.skipLink}</a>
    <HeaderBar {...common} copy={dict.header} menus={brazilMenus(path)} cards={{}} contactHref={"#contact"} />
    <DesignTheme lang="pt-BR">
      <main id="main">
        <>
          <Hero title={copy.heading} description={copy.description}
            visual={<StoryScene story={visual} large />} visualGradient="blue-grey"
            actions={[{ label: "Agendar uma conversa gratuita", href: "#contact" },
              { label: article ? "Ler o artigo" : demos.length ? "Ver em ação" : "Saiba mais", href: demos.length && !article ? "#interactive-demos" : "#processo" }]} />
          {tailoredSolutions.has(path.split("/")[2]) && <PageSection title="Desenvolvimento sob medida">
            <p>Esta solução é configurada ou desenvolvida para cada cliente. Definimos juntos o escopo e as integrações antes da proposta.</p>
          </PageSection>}
          {article ? <article className="psds-shell pg-article" id="processo">
            <aside><h2>Neste artigo</h2><ol>{copy.stages.map((title,i) => <li key={title}><a href={"#parte-" + i}>{title}</a></li>)}</ol></aside>
            <div className="pg-prose">{copy.steps.map((text,i) => <section id={"parte-" + i} key={text}><h2>{copy.stages[i]}</h2><p>{text}</p></section>)}</div>
          </article> : path === "/resources/downloads" ?
              <EditorialList id="processo" title="Guias em PDF" items={Object.entries(guides).filter(([id]) => id !== "apresentacao").map(([id,guide]) => ({
                title: guide.title, description: guide.intro, link: { label: "Baixar PDF", href: "/guias/" + id + ".pdf" },
              }))} />
            : <ProcessSteps title="Como funciona na prática" id="processo" items={copy.steps.map((description,i) => ({ title: copy.stages[i], description }))} />}
          {demos.length > 0 && <DemoShowcase lang="pt-br" ids={demos} />}
          {!ad && <EditorialList title={childrenOf(path).length ? copy.label : "Explore também"} tone="tint" layout="columns"
            items={related.map(p => ({ title: commercial[p].label, description: commercial[p].description,
              link: { ...link(p), label: p.startsWith("/resources/articles/") ? "Ler artigo" : "Ver detalhes" } }))} />}
          <FAQSection title="Perguntas frequentes" items={[{ question: copy.question, answer: copy.answer }]} />
          <ContactSection title="Converse com a nossa equipe" description="Conte qual tarefa toma mais tempo na sua empresa. Vamos avaliar juntos o que pode ser automatizado.">
            <ProcessBrief lang="pt-br" email={site.email} copy={dict.contact.form} />
          </ContactSection>
        </>
      </main>
    </DesignTheme>
    <Footer {...common} copy={dict.footer} navigation={{ explore: [link("/platform"), link("/solutions"), link("/services")], resources: resources.map(link) }} />
  </>;
}
