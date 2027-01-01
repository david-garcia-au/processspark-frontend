import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeaderBar } from "@/components/header-bar";
import { Footer } from "@/components/footer";
import { ProcessBrief } from "@/components/process-brief";
import { Hero, ProcessSteps, EditorialList, FAQSection, ContactSection, DesignTheme } from "@/components/design-system/sections";
import { scene, StoryScene } from "@/components/design-system/story-scene";
import { site, absoluteUrl } from "@/lib/site";
import { languageAlternates } from "@/lib/alternates";
import type { Menu } from "@/lib/catalogue";
import { brazil as dict } from "@/lib/i18n/br";
import { commercial } from "@/lib/i18n/br-commercial";
import { brPaths, isBrPage, type BrPath } from "@/lib/i18n/br-paths";

export const dynamicParams = false;
export function generateStaticParams() {
  return brPaths.map(path => ({ slug: path.split("/").filter(Boolean) }));
}

type Props = { params: Promise<{ slug?: string[] }> };
async function getPath({ params }: Props) {
  const path = "/" + ((await params).slug ?? []).join("/");
  if (!isBrPage(path)) notFound();
  return path;
}

const href = (path: BrPath) => path === "/" ? "/pt-br" : "/pt-br" + path;
const link = (path: BrPath) => ({ href: href(path), label: commercial[path].label });

export async function generateMetadata(props: Props): Promise<Metadata> {
  const path = await getPath(props);
  const { title: topic, description } = commercial[path];
  const title = topic + " | ProcessSpark";
  const url = absoluteUrl(href(path));
  const images = [absoluteUrl("/pt-br/social-image")];
  return {
    title, description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { title, description, locale: "pt_BR", siteName: "ProcessSpark", type: "website", url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const groups: { heading: string; paths: BrPath[] }[] = [
  { heading: "Vendas e compras", paths: ["/solutions/quotes-rfqs", "/solutions/purchasing", "/solutions/invoice-bookkeeping", "/solutions/supplier-portal"] },
  { heading: "Produção e qualidade", paths: ["/solutions/production-tracking", "/solutions/quality-management", "/solutions/iso-9001", "/solutions/training-skills"] },
  { heading: "Rotina da equipe", paths: ["/solutions/time-attendance", "/solutions/email-automation", "/solutions/digitise-paperwork"] },
];
const sectors = brPaths.filter(p => p.startsWith("/industries/"));

function menus(path: BrPath): Menu[] {
  return (["/platform", "/solutions", "/industries"] as const).map(parent => ({
    id: parent === "/platform" ? "platform" : parent === "/solutions" ? "solutions" : "services",
    ...link(parent), toggleLabel: "Ver " + commercial[parent].label,
    current: path === parent || path.startsWith(parent + "/"), links: [],
    columns: parent === "/solutions" ? groups.map(({ heading, paths }) => ({
      heading, items: paths.map(p => ({ id: p.slice(11), ...link(p), current: p === path })),
    })) : [],
  }));
}

export default async function BrazilPage(props: Props) {
  const path = await getPath(props);
  const copy = commercial[path];
  const page = path === "/" ? "home" : path.startsWith("/industries") ? "industries"
    : path === "/about" ? "about" : path === "/platform" ? "platform" : "solutions";
  const common = { lang: "pt-br", page, path, brandLabel: dict.common.brandLabel, switcherCopy: dict.languageSwitcher } as const;
  const related = path === "/industries" ? sectors : path === "/solutions" ? groups.flatMap(g => g.paths)
    : path === "/" ? [...sectors, "/solutions/quotes-rfqs" as const]
    : (groups.find(g => g.paths.includes(path))?.paths ?? groups[1].paths).filter(p => p !== path).slice(0, 3);
  const parent = page === "industries" ? "/industries" : "/solutions";
  const trail: BrPath[] = ["/"];
  if (path.startsWith(parent + "/")) trail.push(parent);
  if (path !== "/") trail.push(path);
  const schema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1,
      name: commercial[p].label, item: absoluteUrl(href(p)) })),
  };
  const visual = scene(["Equipe", "agora", "mail"], [copy.label, ...copy.rows],
    ["Próxima etapa", copy.steps[1], "neutral"], "marta", copy.message);
  return <>
    {path !== "/" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
    <a className="skip-link" href="#main">{dict.common.skipLink}</a>
    <HeaderBar {...common} copy={dict.header} menus={menus(path)} cards={{}} contactHref="#contact" />
    <DesignTheme lang="pt-BR">
      <main id="main">
        <Hero title={copy.heading} description={copy.description} visual={<StoryScene story={visual} large />}
          visualGradient="blue-grey" actions={[{ label: "Agendar uma conversa gratuita", href: "#contact" },
            { label: "Ver como funciona", href: "#processo" }]} />
        <ProcessSteps title="Como funciona na prática" id="processo"
          items={copy.steps.map((description, i) => ({ title: copy.stages[i], description }))} />
        <EditorialList title={path === "/industries" ? "Escolha o seu setor" : "Explore as soluções"}
          tone="tint" layout="columns" items={related.map(p => ({ title: commercial[p].label,
            description: commercial[p].description, link: { ...link(p), label: "Ver detalhes" } }))} />
        <FAQSection title="Dúvidas frequentes" items={[{ question: copy.question, answer: copy.answer }]} />
        <ContactSection title="Converse com a nossa equipe" description="Conte qual tarefa toma mais tempo na sua empresa. Vamos avaliar juntos o que pode ser automatizado.">
          <ProcessBrief lang="pt-br" email={site.email} copy={dict.contact.form} />
        </ContactSection>
      </main>
    </DesignTheme>
    <Footer {...common} copy={dict.footer} navigation={{ explore: [link("/platform"), link("/about")], resources: groups.map(g => link(g.paths[0])) }} />
  </>;
}
