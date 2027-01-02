import { ArrowRight, Check, Factory, Handshake, Plus, ShieldCheck, ShoppingCart, Users, Wrench, type LucideIcon } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { pricing } from "@/lib/pricing";
import { siteRoute } from "../architecture";
import { PageFrame } from "../page-frame";
import { FAQSection, Hero, ProcessSteps } from "../sections";
import { translator } from "../solution-pages/kit";
import { PageSection, pageName, Statement, type PageProps, type Question } from "./shared";

type Module = { id: string; icon: LucideIcon; name: string; text: string; covers: string[] };

function modules(lang: Locale): Module[] {
  const t = translator(lang);
  return [
    { id: "sales", icon: Handshake, name: t("Sales & CRM", "Ventas y CRM"), text: t("From the first enquiry to the confirmed order.", "De la primera consulta al pedido confirmado."),
      covers: ["/solutions/quotes-rfqs", "/solutions/estimating-bids", "/solutions/crm-manufacturers", "/solutions/email-automation", "/solutions/customer-portal"] },
    { id: "procurement", icon: ShoppingCart, name: t("Procurement", "Compras"), text: t("Keep suppliers, orders and invoices together.", "Reúne proveedores, pedidos y facturas."),
      covers: ["/solutions/purchasing", "/solutions/invoice-bookkeeping", "/solutions/supplier-portal", "/solutions/contractor-portal"] },
    { id: "quality", icon: ShieldCheck, name: t("Quality & Compliance", "Calidad y cumplimiento"), text: t("Record problems and follow them until they are fixed.", "Registra los problemas y síguelos hasta resolverlos."),
      covers: ["/solutions/quality-management", "/solutions/iso-9001", "/solutions/digitise-paperwork"] },
    { id: "maintenance", icon: Wrench, name: t("Maintenance", "Mantenimiento"), text: t("Plan the work and keep the history of every machine.", "Planifica el trabajo y guarda el historial de cada máquina."),
      covers: ["/solutions/job-management", "/solutions/sensors-iot"] },
    { id: "manufacturing", icon: Factory, name: t("Manufacturing", "Producción"), text: t("See where every job is on the shop floor.", "Consulta dónde está cada trabajo en la planta."),
      covers: ["/solutions/production-tracking", "/solutions/training-skills"] },
  ];
}

export function pricingFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("What does the starting price include?", "¿Qué incluye el precio de partida?"), answer: t("One module and three operational users, per month.", "Un módulo y tres usuarios operativos, al mes.") },
    { question: t("What is an operational user?", "¿Qué es un usuario operativo?"), answer: t("Someone who signs in to do their work in the platform. Every subscription includes three.", "Una persona que entra en la plataforma para hacer su trabajo. Todas las suscripciones incluyen tres.") },
    { question: t("Can we add modules later?", "¿Podemos añadir módulos más adelante?"), answer: t("Yes. Start with the process that matters most and add others when your team is ready.", "Sí. Empieza por el proceso que más te importa y añade otros cuando tu equipo esté preparado.") },
    { question: t("What is not included in the price?", "¿Qué no incluye el precio?"), answer: t("Taxes, implementation and additional AI usage. We include them as separate items in your quote.", "Los impuestos, la implantación y el consumo adicional de IA. Los detallamos por separado en tu presupuesto.") },
    { question: t("Why is it an approximate price?", "¿Por qué es un precio orientativo?"), answer: t("The final price depends on your modules, users and set-up. We confirm it in writing before you commit.", "El precio final depende de los módulos, los usuarios y la puesta en marcha. Lo confirmamos por escrito antes de que te comprometas.") },
  ];
}

/** The hero picture: the starting price, then one module switched on and the rest waiting. */
function PlanPanel({ lang }: { lang: Locale }) {
  const t = translator(lang);
  return (
    <figure className="pr-plan" aria-label={t("Your first subscription", "Tu primera suscripción")}>
      <div className="pr-plan-total">
        <p>{t("Subscriptions starting from", "Suscripciones desde")}</p>
        <p className="pr-price"><strong>{pricing(lang).base}</strong><span>{t("/month", "/mes")}</span></p>
        <p className="pr-plan-note">{t("Includes three users", "Incluye tres usuarios")}</p>
      </div>
      <p className="pr-plan-head">{t("Your first subscription", "Tu primera suscripción")}</p>
      <ul className="pr-plan-list">
        {modules(lang).map(({ id, icon: Icon, name }) => {
          const on = id === "quality";
          return (
            <li key={id} data-on={on || undefined}>
              <span className="pr-plan-icon"><Icon size={18} aria-hidden="true" /></span>
              <span className="pr-plan-name">{name}</span>
              <span className="pr-plan-state">{on ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}{on ? t("Included", "Incluido") : t("Add later", "Añádelo después")}</span>
            </li>
          );
        })}
      </ul>
      <div className="pr-plan-users">
        <span className="pr-plan-icon"><Users size={18} aria-hidden="true" /></span>
        <span className="pr-plan-name">{t("Operational users", "Usuarios operativos")}</span>
        <span className="pr-seats" aria-hidden="true"><i /><i /><i /></span>
        <span className="pr-plan-count">{t("3 included", "3 incluidos")}</span>
      </div>
    </figure>
  );
}

function ModuleRows({ lang }: { lang: Locale }) {
  const t = translator(lang);
  return (
    <ul className="pr-modules">
      {modules(lang).map(({ id, icon: Icon, name, text, covers }) => (
        <li key={id} id={"module-" + id}>
          <div className="pr-module-name">
            <span className="pr-icon"><Icon size={22} aria-hidden="true" /></span>
            <div><h3>{name}</h3><p>{text}</p></div>
          </div>
          <div className="pr-covers">
            <p>{t("Includes", "Incluye")}</p>
            <ul>{covers.map((path) => <li key={path}><a href={siteRoute(lang, path)}>{pageName(lang, path)}<ArrowRight size={15} aria-hidden="true" /></a></li>)}</ul>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PricingPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  return (
    <PageFrame lang={lang} theme={theme} page="pricing" path="/pricing" className="pr-page">
      <Hero variant="wide" tone="dark"
        title={t("Start small. Scale without limits.", "Empieza poco a poco. Crece sin límites.")}
        description={t("Choose the business processes you want to improve today and expand your capabilities as your business grows.", "Elige los procesos que quieres mejorar hoy y amplía funciones a medida que crece tu empresa.")}
        actions={[
          { label: t("Get a personalised quote", "Pide un presupuesto personalizado"), href: "#contact" },
          { label: t("See the modules", "Ver los módulos"), href: "#modules" },
        ]}
        visual={<PlanPanel lang={lang} />} />
      <PageSection id="modules" title={t("Pick one module to start.", "Elige un módulo para empezar.")}
        description={t("Each one covers a whole area of the business. They share customers, products, people and permissions, so the second one starts faster.", "Cada uno cubre un área entera de la empresa. Comparten clientes, productos, personas y permisos, así que el segundo arranca antes.")}>
        <ModuleRows lang={lang} />
      </PageSection>
      <ProcessSteps id="grow" tone="tint" title={t("Your subscription grows with you.", "Tu suscripción crece contigo.")}
        description={t("You only pay for what your team uses.", "Solo pagas por lo que usa tu equipo.")}
        items={[
          { title: t("Start with one module", "Empieza con un módulo"), description: t("Choose the process that costs you most time. Three operational users are included.", "Elige el proceso que más tiempo te cuesta. Incluye tres usuarios operativos.") },
          { title: t("Add users", "Añade usuarios"), description: t("Add people as more of your team works in it.", "Suma personas a medida que más gente de tu equipo trabaja con él.") },
          { title: t("Add modules", "Añade módulos"), description: t("Turn on the next module when the first one has earned its place.", "Activa el siguiente módulo cuando el primero se haya ganado su sitio.") },
        ]} />
      <Statement lang={lang} title={t("Start with one module.", "Empieza con un módulo.")} accent={t("Add the rest when you’re ready.", "Añade el resto cuando estés listo.")} />
      <FAQSection id="faq" layout="centered" tone="light" title={t("Pricing questions", "Preguntas sobre precios")} items={pricingFaq(lang)} />
    </PageFrame>
  );
}
