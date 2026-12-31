import { localized, platformModules, solutionGroups, tailoredSolutions } from "@/components/design-system/architecture";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { articleIds, articlePath } from "@/lib/resources/articles";
import { isUsPage, pageSeo, seoPaths, type SeoPath } from "@/lib/seo-pages";
import { pagesUnder } from "@/lib/site-pages";
import { absoluteUrl, readyPhones, site, socialLinks } from "@/lib/site";

type Text = [en: string, es: string];

/**
 * Who we are, for AI assistants. This is the only hand-written part of
 * llms.txt: review it whenever the offer, the markets or the limits change,
 * and never claim more here than the pages do.
 */
const about: Text[] = [
  ["What it is: a business management platform, plus the people who set it up, connect it to existing systems and build custom software and AI automation around it.",
    "Qué es: una plataforma de gestión empresarial y el equipo que la implanta, la conecta con los sistemas que ya tiene el cliente y crea software a medida y automatizaciones con IA."],
  ["Who it is for: small and mid-sized businesses (SMBs), above all manufacturers, equipment maintenance and service companies, and accounting firms.",
    "Para quién es: pymes, sobre todo fabricantes, empresas de mantenimiento y servicio técnico, y asesorías y despachos contables."],
  ["Where: the team works from Australia and Spain. The website has versions for Australia and international readers, the United States, and Spain.",
    "Dónde: el equipo trabaja desde Australia y España. La web tiene versiones para España, Estados Unidos y Australia y el resto del mundo."],
  ["Languages: English and Spanish.", "Idiomas: español e inglés."],
  ["Experience: more than 40 years combined in manufacturing, process engineering and IT, including medical devices, critical environments, computer vision and cloud technology.",
    "Experiencia: más de 40 años en conjunto en fabricación, ingeniería de procesos e informática, incluidos productos sanitarios, entornos críticos, visión artificial y tecnología en la nube."],
  ["How AI is used: it reads documents and emails, compares them with company records and prepares drafts. A person approves the result.",
    "Cómo se usa la IA: lee documentos y correos, los compara con los registros de la empresa y prepara borradores. Una persona aprueba el resultado."],
  ["How a project starts: with one process, one team and one quarter as a pilot. The customer can stop when the pilot ends. The first call is free.",
    "Cómo empieza un proyecto: con un proceso, un equipo y un trimestre como piloto. El cliente puede parar cuando termina. La primera llamada es gratuita."],
  ["Pricing: not published. Scope and price are agreed before work starts.", "Precios: no se publican. El alcance y el precio se acuerdan antes de empezar."],
  ["Partner program: open to ISO 9001 and quality consultants, and to anyone who can introduce a customer. Consultants earn 25% of the client’s subscription for up to three years while the client stays; referrals earn 15% for the first year, with a minimum reward. Consultants also get a free workspace with every module and limited phone use. Partners can also sell process consulting, platform configuration and ongoing support, and keep 100% of that income. The partner looks after the relationship with the client, including telling them about the commission. Certification bodies and their auditors cannot join.",
    "Programa de partners: abierto a consultores de ISO 9001 y calidad, y a quien pueda presentar a un cliente. Los consultores ganan el 25 % de la suscripción del cliente durante un máximo de tres años, mientras siga siendo cliente; las recomendaciones, el 15 % durante el primer año, con un mínimo. Los consultores tienen además un espacio de trabajo gratuito con todos los módulos y uso limitado del teléfono. Los partners también pueden vender consultoría de procesos, configuración de la plataforma y soporte, y conservan el 100 % de esos ingresos. El partner se ocupa de la relación con el cliente, también de informarle de la comisión. Las entidades de certificación y sus auditores no pueden participar."],
  ["Hosting and security: Amazon Web Services, each customer’s data kept separate, encryption in transit and at rest, two-step sign-in for people who can work from outside the company, and recovery to any second of the last 35 days on request.",
    "Alojamiento y seguridad: Amazon Web Services, datos de cada cliente separados, cifrado en tránsito y en reposo, acceso en dos pasos para quien puede trabajar desde fuera de la empresa y recuperación a cualquier segundo de los últimos 35 días si se solicita."],
];

const goodFit: Text[] = [
  ["Quotes, purchase orders, job sheets or quality records are still copied by hand between emails, paper and spreadsheets.",
    "Las ofertas, los pedidos, los partes o los registros de calidad se siguen copiando a mano entre correos, papel y hojas de cálculo."],
  ["The company wants to keep its ERP or accounting software and fix the work around it.",
    "La empresa quiere conservar su ERP o su programa de contabilidad y arreglar el trabajo que hay alrededor."],
  ["It has to show who did a job, whether they were trained, which parts went in and which checks were passed.",
    "Tiene que demostrar quién hizo un trabajo, si estaba formado, qué piezas lleva y qué controles pasó."],
];

const limits: Text[] = [
  ["It is not an accounting system and is not meant to replace one.", "No es un programa de contabilidad ni pretende sustituirlo."],
  ["It is not a complete quality management system. It covers non-conformances, corrective actions, training, suppliers, calibration and production records, but not internal audits or management review.",
    "No es un sistema de gestión de calidad completo. Cubre no conformidades, acciones correctivas, formación, proveedores, calibración y registros de producción, pero no las auditorías internas ni la revisión por la dirección."],
  ["It supports ISO 9001 work. It does not certify a company, and no software can.", "Apoya el trabajo con la ISO 9001. No certifica a ninguna empresa: ningún software puede hacerlo."],
  ["ProcessSpark does not hold ISO 27001 or SOC 2 certification today.", "ProcessSpark no tiene hoy la certificación ISO 27001 ni SOC 2."],
  ["Machine monitoring alerts people when a reading leaves its range. It does not predict breakdowns.", "La monitorización de máquinas avisa cuando una lectura se sale de su rango. No predice averías."],
];

/**
 * Plain-text summary for AI assistants and answer engines (llms.txt
 * convention). Pages, modules and solutions come from the same tables as the
 * site, so new ones appear here by themselves.
 */
export function buildLlmsTxt(locale: Exclude<Locale, "en-us">): string {
  const { seo } = getDictionary(locale);
  const t = (en: string, es: string) => (locale === "es" ? es : en);
  const list = (items: Text[]) => items.map((item) => `- ${localized(locale, item)}`);
  const link = (path: SeoPath, lang: Locale = locale) => {
    const { title, description } = pageSeo(lang, path);
    return `- [${title}](${absoluteUrl(localePath(lang, path))}): ${description}`;
  };
  const section = (heading: string, lines: string[]) => [`## ${heading}`, "", ...lines, ""];
  const solutions = solutionGroups.flatMap((group) => group.entries).filter((entry) => entry.path!.startsWith("/solutions/"));
  const pages = (tailored: boolean) => solutions.filter((entry) => tailoredSolutions.has(entry.id) === tailored).map((entry) => link(entry.path as SeoPath));
  return [
    `# ${site.name}`, "",
    `> ${t(
      "ProcessSpark is a business management platform and automation team for small and mid-sized businesses. Sales, purchasing, production, quality and people work from the same records, and AI prepares the repetitive work for a person to approve.",
      "ProcessSpark es una plataforma de gestión y un equipo de automatización para pymes. Ventas, compras, producción, calidad y personas trabajan con los mismos registros, y la IA prepara el trabajo repetitivo para que una persona lo apruebe.")}`, "",
    ...section(t("About ProcessSpark", "Sobre ProcessSpark"), list(about)),
    ...section(t("What the platform includes", "Qué incluye la plataforma"), [
      t("Modules share customers, products, people and permissions. Most companies start with one and add others later.",
        "Los módulos comparten clientes, productos, personas y permisos. La mayoría de las empresas empieza con uno y añade otros después."), "",
      ...platformModules.map((module) => `- ${localized(locale, module.name)}: ${localized(locale, module.description!)}`), "",
      link("/platform"),
    ]),
    ...section(t("When ProcessSpark is a good fit", "Cuándo encaja ProcessSpark"), list(goodFit)),
    ...section(t("What ProcessSpark is not", "Qué no es ProcessSpark"), list(limits)),
    ...section(t("Solutions on the platform", "Soluciones de la plataforma"), pages(false)),
    ...section(t("Solutions built for each customer", "Soluciones que se crean para cada cliente"), [
      t("These depend on the customer’s systems, rules and equipment. They are not off-the-shelf products.",
        "Dependen de los sistemas, las reglas y los equipos de cada cliente. No son productos listos para usar."), "",
      ...pages(true),
    ]),
    ...section(t("Services", "Servicios"), pagesUnder("/services").map((path) => link(path))),
    ...section(t("Industries", "Sectores"), pagesUnder("/industries").map((path) => link(path))),
    ...section(t("Guides", "Guías"), articleIds.map((id) => link(articlePath(id) as SeoPath))),
    ...section(t("Common problems, explained", "Problemas habituales, explicados"), pagesUnder("/problems").map((path) => link(path))),
    ...(locale === "en" ? section("Pages written for the United States", [
      `- [${getDictionary("en-us").seo.title}](${absoluteUrl(localePath("en-us", "/"))}): ${getDictionary("en-us").seo.description}`,
      ...seoPaths.filter(isUsPage).map((path) => link(path, "en-us")),
    ]) : []),
    ...section(t("More", "Más información"), [
      `- [${seo.title}](${absoluteUrl(localePath(locale, "/"))}): ${seo.description}`,
      ...(["/demos", "/resources/downloads", "/resources/cybersecurity", "/about", "/partners", "/privacy"] as const).map((path) => link(path)),
      `- [${t("This summary in Spanish", "Este resumen en inglés")}](${absoluteUrl(t("/es/llms.txt", "/llms.txt"))})`,
      `- [${t("Sitemap", "Mapa del sitio")}](${absoluteUrl("/sitemap.xml")})`,
    ]),
    ...section(t("Contact", "Contacto"), [
      `- ${t("Book a free call", "Reserva una llamada gratuita")}: ${absoluteUrl(localePath(locale, "/"))}#contact`,
      `- ${t("Email", "Correo electrónico")}: ${site.email}`,
      ...readyPhones().map((phone) => `- ${t("Phone", "Teléfono")} (${phone.label[locale]}): ${phone.display}`),
      ...socialLinks.map((entry) => `- ${entry.label}: ${entry.url}`),
    ]),
  ].join("\n");
}
