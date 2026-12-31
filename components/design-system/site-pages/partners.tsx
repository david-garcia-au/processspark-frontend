import { Check } from "lucide-react";
import { ProcessBrief } from "@/components/process-brief";
import { getDictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { homepageContent } from "../homepage-content";
import { inStorybook } from "../link-mode";
import { PageFrame } from "../page-frame";
import { ContactPreview, ContactSection, CTABanner, EditorialList, FAQSection, Hero, ProcessSteps } from "../sections";
import { translator } from "../solution-pages/kit";
import { scene, StoryScene } from "../story-scene";
import { PageSection, type PageProps, type Question } from "./shared";

/** The terms on this page repeat what the partner agreement says. Change both together. */
export function partnersFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("Do I need to know the software?", "¿Tengo que conocer el programa?"), answer: t("Not to begin with. We show it to your client with you in the meeting. Consultant partners also get a free workspace with every module, to learn it and show it to clients. Phone use is limited. Once you know it, you can configure it for clients and charge for that work, or leave it to us.", "Para empezar, no. Se lo enseñamos a tu cliente contigo en la reunión. Los partners consultores tienen además un espacio de trabajo gratuito con todos los módulos, para aprenderlo y enseñarlo. El uso del teléfono está limitado. Cuando lo conozcas, puedes configurarlo para tus clientes y cobrar por ese trabajo, o dejárnoslo a nosotros.") },
    { question: t("Will you take over my consulting work?", "¿Me vais a quitar el trabajo de consultoría?"), answer: t("No. We’re not ISO experts and we don’t offer ISO consulting. You are, so tell us what your clients need. It helps us decide what to improve next.", "No. No somos expertos en ISO ni ofrecemos consultoría ISO. Tú sí lo eres, así que cuéntanos qué necesitan tus clientes. Nos ayuda a decidir qué mejorar.") },
    { question: t("Are there sales targets?", "¿Hay objetivos de venta?"), answer: t("No. Recommend it where it fits and leave it out where it doesn’t. You can keep recommending other software too.", "No. Recomiéndalo donde encaje y déjalo fuera donde no. También puedes seguir recomendando otros programas.") },
    { question: t("What if my client is already talking to you?", "¿Y si mi cliente ya está hablando con vosotros?"), answer: t("Then the introduction doesn’t count, and we’ll tell you before you spend any time on it.", "Entonces la presentación no cuenta, y te lo diremos antes de que le dediques tiempo.") },
    { question: t("What happens after three years?", "¿Qué pasa después de los tres años?"), answer: t("The commission ends. Your own work with the client carries on exactly as before, and every new client you bring starts a new three years.", "La comisión termina. Tu trabajo con el cliente sigue igual que antes, y cada cliente nuevo que traigas empieza sus propios tres años.") },
    { question: t("Can auditors join?", "¿Pueden participar los auditores?"), answer: t("Certification bodies and the auditors who work for them can’t. An audit has to stay independent of the software it looks at.", "Las entidades de certificación y sus auditores, no. Una auditoría tiene que ser independiente del programa que revisa.") },
  ];
}

const months = Array.from({ length: 36 }, (_, i) => i + 1);

/** Three ways to earn on one 36-month scale. */
function Earnings({ lang }: { lang: Locale }) {
  const t = translator(lang);
  const rows = [
    { name: t("Your services", "Tus servicios"), rate: "100%", paid: 36, open: true,
      text: t("You set the price and invoice your client. We don’t take a share.", "Tú pones el precio y facturas a tu cliente. No nos llevamos nada."),
      list: [t("Business process consulting", "Consultoría de procesos"), t("Platform configuration and implementation", "Configuración e implantación de la plataforma"), t("Ongoing support and improvement", "Soporte y mejora continua")],
      total: t("Always yours", "Siempre tuyo") },
    { name: t("Consultant partner", "Partner consultor"), rate: "25%", paid: 36,
      text: t("For ISO 9001 and quality consultants who stay involved: you help choose where to start and support the client as the work changes.", "Para consultores de ISO 9001 y calidad que siguen implicados: ayudas a elegir por dónde empezar y acompañas al cliente en el cambio."),
      total: t("$125 a month, $4,500 over three years", "125 € al mes, 4.500 € en tres años") },
    { name: t("Refer & Earn", "Recomienda y gana"), rate: "15%", paid: 12,
      text: t("For anyone who knows a company that needs this. You make the introduction and we do the rest. There’s a minimum reward, so small clients count too.", "Para cualquiera que conozca una empresa que lo necesite. Tú nos presentas y nosotros hacemos el resto. Hay un mínimo, para que los clientes pequeños también cuenten."),
      total: t("$75 a month, $900 over one year", "75 € al mes, 900 € en un año") },
  ].map((row) => ({ ...row, rate: lang === "es" ? row.rate.replace("%", "\u202f%") : row.rate }));
  return (
    <div className="pt-earn">
      <ul>
        {rows.map((row) => (
          <li key={row.name} data-open={row.open}>
            <h3><span>{row.rate}</span>{row.name}</h3>
            <div className="pt-earn-text">
              {row.list && <ul className="psds-checks">{row.list.map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul>}
              <p>{row.text}</p>
            </div>
            <div className="pt-earn-time">
              <div className="pt-months" aria-hidden="true">{months.map((month) => <i key={month} data-paid={month <= row.paid} />)}</div>
              <p>{row.total}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="pt-years" aria-hidden="true">{[1, 2, 3].map((year) => <span key={year}>{t("Year", "Año")} {year}</span>)}</div>
      <p className="pt-note">{t(
        "Each block is one month. The amounts are an example for a subscription of $500 a month, not our price. If the client leaves in month 14, the commission stops there too.",
        "Cada bloque es un mes. Los importes son un ejemplo con una suscripción de 500 € al mes, no nuestro precio. Si el cliente se va en el mes 14, la comisión también termina ahí.")}</p>
    </div>
  );
}

function PartnerForm({ lang }: { lang: Locale }) {
  const t = translator(lang);
  if (inStorybook()) return <ContactPreview labels={homepageContent(lang).contact.labels} />;
  const form = getDictionary(lang).contact.form;
  return (
    <ProcessBrief
      lang={lang}
      email={site.email}
      submitLabel={t("Send", "Enviar")}
      topics={[
        { value: "Partner program: consultant partner", label: t("Consultant partner", "Partner consultor") },
        { value: "Partner program: Refer & Earn", label: t("Refer & Earn", "Recomienda y gana") },
        { value: "Partner program: not sure yet", label: t("Not sure yet", "Aún no lo sé") },
      ]}
      copy={{
        ...form,
        eyebrow: t("PARTNER PROGRAM", "PROGRAMA DE PARTNERS"),
        category: { ...form.category, label: t("Which option suits you?", "¿Qué opción te encaja?") },
        process: {
          label: t("What kind of companies do you work with?", "¿Con qué tipo de empresas trabajas?"),
          placeholder: t("For example, I help small machine shops with ISO 9001 and most of them keep their records in Excel.", "Por ejemplo, ayudo a talleres de mecanizado con la ISO 9001 y casi todos llevan los registros en Excel."),
        },
      }}
    />
  );
}

export function PartnersPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const apply = { label: t("Become a partner", "Quiero ser partner"), href: "#apply" };
  const rules: [string, string][] = [
    [t("120 days to decide", "120 días para decidir"), t("Once we confirm your introduction, it’s yours for 120 days. If the company signs in that time, you earn the commission.", "Cuando confirmamos tu presentación, es tuya durante 120 días. Si la empresa firma en ese plazo, la comisión es tuya.")],
    [t("Paid on money received", "Sobre lo cobrado"), t("We pay you once your client has paid us. The commission is on the subscription, without tax. Setup or custom work that we do ourselves isn’t included.", "Te pagamos cuando tu cliente nos ha pagado. La comisión se calcula sobre la suscripción, sin impuestos. No incluye la configuración ni el desarrollo a medida que hagamos nosotros.")],
    [t("AI usage isn’t included", "El uso de IA no cuenta"), t("What a client spends on AI is a cost we pass on, so it earns no commission.", "Lo que un cliente gasta en IA es un coste que repercutimos, así que no genera comisión.")],
    [t("Only while they stay", "Mientras el cliente siga"), t("You’re paid for as long as your client is a customer, up to the limit of your option.", "Cobras mientras tu cliente siga con nosotros, hasta el límite de tu opción.")],
  ];
  return (
    <PageFrame lang={lang} theme={theme} page="partners" path="/partners" contact={false}>
      <Hero variant="wide" tone="dark"
        title={t("Your client passes the audit. Then the spreadsheets come back.", "Tu cliente pasa la auditoría. Y luego vuelve al Excel.")}
        description={t(
          "A partner program for ISO 9001 consultants and anyone who advises manufacturers. Introduce a client, keep all your own fees and earn 25% of their subscription for up to three years.",
          "Un programa de partners para consultores de ISO 9001 y para quien asesora a fabricantes. Presenta a un cliente, conserva todos tus honorarios y gana el 25 % de su suscripción durante un máximo de tres años.")}
        actions={[apply, { label: t("See what you earn", "Mira cuánto ganas"), href: "#earn" }]}
        visual={<StoryScene large story={scene(
          [t("Helen", "Elena"), t("ISO 9001 consultant", "consultora ISO 9001"), "mail"],
          [t("What she sends us", "Lo que nos envía"),
            [t("Her client", "Su cliente"), t("Makes pumps", "Fabrica bombas"), "info"],
            [t("Where to start", "Por dónde empezar"), t("Training records", "La formación"), "info"],
            [t("Her commission", "Su comisión"), t("25%, up to 3 years", "25 %, hasta 3 años"), "success"]],
          [t("Hers for 120 days", "Suya durante 120 días"), t("We confirm it by email.", "Se lo confirmamos por correo."), "success"],
          "marta", t("They passed in May. By *August* the training records were *back in Excel*.", "Pasaron la auditoría en mayo. En *agosto* los registros de formación estaban *otra vez en Excel*."))} />} />
      <PageSection id="earn" title={t("Four ways to earn from one client.", "Cuatro formas de ganar con un cliente.")}
        description={t("Three are services you deliver yourself, and you keep all of that money. The fourth is our commission on the software.", "Tres son servicios que prestas tú, y ese dinero es todo tuyo. La cuarta es nuestra comisión por el software.")}>
        <Earnings lang={lang} />
      </PageSection>
      <EditorialList id="roles" tone="tint" layout="columns" columns={3} title={t("You know the client. We build the software.", "Tú conoces al cliente. Nosotros hacemos el software.")}
        items={[
          { title: t("You", "Tú"), bullets: [t("Spot the record that keeps going missing", "Detectas el registro que siempre se pierde"), t("Ask your client before you introduce us", "Pides permiso a tu cliente antes de presentarnos"), t("Do the consulting, setup and support you want to take on", "Haces la consultoría, la configuración y el soporte que quieras")] },
          { title: "ProcessSpark", bullets: [t("Gives consultant partners a free workspace with every module", "Da a los partners consultores un espacio gratuito con todos los módulos"), t("Shows the platform and says if it doesn’t fit", "Enseña la plataforma y dice si no encaja"), t("Does the setup and training you’d rather not do", "Hace la configuración y la formación que prefieras no hacer"), t("Signs the software contract and invoices for it", "Firma el contrato del software y lo factura")] },
          { title: t("Your client", "Tu cliente"), bullets: [t("Keeps you as their adviser", "Sigue contando contigo como asesor"), t("Pays the same for the software with or without a partner", "Paga lo mismo por el software con partner o sin él"), t("Starts with a pilot and can stop when it ends", "Empieza con un piloto y puede parar al terminar")] },
        ]} />
      <ProcessSteps id="partner-steps" title={t("From a phone call to your first payment.", "De una llamada a tu primer cobro.")}
        items={[
          { title: t("Talk to us", "Habla con nosotros"), description: t("Tell us who you work with. If it makes sense for both of us, you get a short agreement to read.", "Cuéntanos con quién trabajas. Si nos conviene a los dos, te enviamos un acuerdo corto para que lo leas.") },
          { title: t("Introduce one client", "Presenta a un cliente"), description: t("Pick one with a problem you’ve already seen. We confirm it by email and give it a partner ID, so the commission is yours.", "Elige uno con un problema que ya hayas visto. La confirmamos por correo y le damos un ID de partner, para que la comisión sea tuya.") },
          { title: t("Look at it together", "Lo vemos juntos"), description: t("You, your client and us in one meeting. We show that one job, and your client decides.", "Tu cliente, tú y nosotros en una reunión. Enseñamos ese trabajo concreto y tu cliente decide.") },
          { title: t("Get paid", "Cobra"), description: t("Your client pays us and we pay you your share.", "Tu cliente nos paga y te pagamos tu parte.") },
        ]} />
      <PageSection id="rules" tone="tint" title={t("The rules, before you ask.", "Las condiciones, antes de que preguntes.")}>
        <dl className="pg-areas">{rules.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      </PageSection>
      <CTABanner variant="statement" tone="light" id="relationship" actions={[apply]}
        title={t("The client is yours.", "El cliente es tuyo.")} accent={t("The software is ours.", "El software es nuestro.")}
        description={t("You look after the relationship, including what you need to tell them about your commission. We don’t get in between.", "Tú cuidas la relación, también lo que debas contarle sobre tu comisión. Nosotros no nos metemos en medio.")} />
      <FAQSection id="faq" layout="centered" tone="light" title={t("What consultants ask first", "Lo primero que pregunta un consultor")} items={partnersFaq(lang)} />
      <ContactSection id="apply" tone="tint" title={t("Tell us who you work with.", "Cuéntanos con quién trabajas.")}
        description={t("We’ll call you, answer your questions and tell you honestly whether your clients are a good fit.", "Te llamaremos, responderemos a tus preguntas y te diremos con sinceridad si encajamos con tus clientes.")}>
        <PartnerForm lang={lang} />
      </ContactSection>
    </PageFrame>
  );
}
