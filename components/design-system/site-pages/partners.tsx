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

/** Commission, terms and time limits stay off the site: they are in the guide we send after a first conversation. */
export function partnersFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("Who can join?", "¿Quién puede participar?"), answer: t("People who advise businesses we can help. For example, lean, ISO 9001 and ERP consultants, automation integrators, HR advisers, accounting firms and IT providers.", "Quien asesore a empresas a las que podemos ayudar. Por ejemplo, consultores de lean, ISO 9001 o ERP, integradores de automatización, asesores de RR. HH., despachos contables y proveedores informáticos.") },
    { question: t("How much is the commission?", "¿De cuánto es la comisión?"), answer: t("It depends on how involved you want to be. We talk first, and if it makes sense for both of us, we send you a short guide with the percentages and the conditions.", "Depende de cuánto quieras implicarte. Primero hablamos y, si nos conviene a los dos, te enviamos una guía corta con los porcentajes y las condiciones.") },
    { question: t("Will you take over my work with the client?", "¿Me vais a quitar el trabajo con el cliente?"), answer: t("No. We build software. We’re not subject matter experts or consultants in your field, so the advice stays with you. Tell us what your clients need, and it helps us decide what to improve next.", "No. Hacemos software. No somos expertos ni consultores en tu especialidad, así que el asesoramiento sigue siendo tuyo. Cuéntanos qué necesitan tus clientes y nos ayudarás a decidir qué mejorar.") },
    { question: t("Do I need to know the software?", "¿Tengo que conocer el programa?"), answer: t("Not to begin with. We show it to your client with you in the meeting. Partners who stay involved also get a free workspace with every module, to learn it and show it to clients. Phone use is limited.", "Para empezar, no. Se lo enseñamos a tu cliente contigo en la reunión. Quien sigue implicado tiene además un espacio de trabajo gratuito con todos los módulos, para aprenderlo y enseñarlo. El uso del teléfono está limitado.") },
    { question: t("Are there sales targets?", "¿Hay objetivos de venta?"), answer: t("No. Recommend it where it fits and leave it out where it doesn’t. You can keep recommending other software too.", "No. Recomiéndalo donde encaje y déjalo fuera donde no. También puedes seguir recomendando otros programas.") },
    { question: t("What if my client is already talking to you?", "¿Y si mi cliente ya está hablando con vosotros?"), answer: t("Then the introduction doesn’t count, and we’ll tell you before you spend any time on it.", "Entonces la presentación no cuenta, y te lo diremos antes de que le dediques tiempo.") },
    ...(lang === "en-us" ? [{ question: "Can I stay involved after referring a client?", answer: "Yes. A quality consultant might design the inspection process and lead training while we configure the software. Agree on roles with the client before work starts." }] : []),
  ];
}

/** Three services the partner charges for, and the commission we pay. */
function WaysToEarn({ lang }: { lang: Locale }) {
  const t = translator(lang);
  const yours = t("Your client pays you. You keep all of it.", "Te paga tu cliente. Es todo tuyo.");
  const rows: [name: string, text: string, paid: string, ours?: boolean][] = [
    [t("Your advice", "Tu asesoramiento"), t("Look at how the work is done and decide with your client what should change.", "Mirar cómo se trabaja y decidir con tu cliente qué hay que cambiar."), yours],
    [t("Setting it up", "La puesta en marcha"), t("Configure the platform around the way your client works.", "Configurar la plataforma según la forma de trabajar de tu cliente."), yours],
    [t("Being there afterwards", "Estar ahí después"), t("Be the person they call when something changes or could work better.", "Ser la persona a la que llaman cuando algo cambia o puede ir mejor."), yours],
    [t("The software", "El software"), t("Earn a commission on your client’s subscription. We agree how much before you introduce anyone.", "Ganas una comisión por la suscripción de tu cliente. Acordamos cuánto antes de que nos presentes a nadie."), t("We pay you.", "Te pagamos nosotros."), true],
  ];
  return <ul className="pt-ways">{rows.map(([name, text, paid, ours]) => <li key={name} data-ours={ours}><h3>{name}</h3><p>{text}</p><strong>{paid}</strong></li>)}</ul>;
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
        eyebrow: t("PARTNER PROGRAMME", "PROGRAMA DE PARTNERS"),
        category: { ...form.category, label: t("Which option suits you?", "¿Qué opción te encaja?") },
        process: {
          label: t("What kind of companies do you work with?", "¿Con qué tipo de empresas trabajas?"),
          placeholder: t("For example, I help small manufacturers cut waste, and most of them plan the week in Excel.", "Por ejemplo, ayudo a pequeños fabricantes a reducir desperdicios y casi todos planifican la semana en Excel."),
        },
      }}
    />
  );
}

export function PartnersPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const apply = { label: t("Become a partner", "Quiero ser partner"), href: "#apply" };
  return (
    <PageFrame lang={lang} theme={theme} page="partners" path="/partners" contact={false}>
      <Hero variant="wide" tone="dark"
        title={lang === "en-us" ? "Help clients keep the changes you made." : t("You fix the process. Then the spreadsheets come back.", "Tú arreglas el proceso. Y luego vuelve el Excel.")}
        description={lang === "en-us" ? "Turn a client’s new procedure into a workflow their team can follow. Keep your consulting fees and earn a commission on software referrals." : t(
          "A partner programme for people who advise businesses, from lean and ISO 9001 consultants to accounting firms. Introduce a client, keep all your own fees and earn a commission on the software.",
          "Un programa de partners para quien asesora a empresas, desde consultores de lean o ISO 9001 hasta despachos contables. Presenta a un cliente, conserva todos tus honorarios y gana una comisión por el software.")}
        actions={[apply, { label: t("See how you earn", "Mira cómo ganas"), href: "#earn" }]}
        visual={<StoryScene large story={scene(
          [t("Helen", "Elena"), t("lean consultant", "consultora lean"), "mail"],
          [t("What she sends us", "Lo que nos envía"),
            [t("Her client", "Su cliente"), t("Makes pumps", "Fabrica bombas"), "info"],
            [t("Where to start", "Por dónde empezar"), t("Training records", "La formación"), "info"],
            [t("Her own fees", "Sus honorarios"), t("All hers", "Todos suyos"), "success"]],
          [t("Registered in her name", "Registrada a su nombre"), t("We send her an ID for it.", "Le enviamos un ID."), "success"],
          "marta", t("We fixed it in May. By *August* the training records were *back in Excel*.", "Lo arreglamos en mayo. En *agosto* los registros de formación estaban *otra vez en Excel*."))} />} />
      <PageSection id="earn" title={t("Four ways to earn from one client.", "Cuatro formas de ganar con un cliente.")}
        description={t("Three are your own services. The fourth comes from us.", "Tres son servicios tuyos. La cuarta viene de nosotros.")}>
        <WaysToEarn lang={lang} />
      </PageSection>
      <EditorialList id="options" tone="tint" layout="columns" columns={2} title={t("Stay involved, or just introduce us.", "Sigue implicado o solo preséntanos.")}
        items={[
          { title: t("Consultant partner", "Partner consultor"),
            description: t("Grow your consulting business by helping your customers improve operations, automate processes and adopt AI. Get a free workspace and higher commissions for longer.", "Haz crecer tu consultoría ayudando a tus clientes a mejorar sus operaciones, automatizar procesos y adoptar la IA. Consigue un espacio de trabajo gratuito y comisiones más altas durante más tiempo."),
            bullets: [
              t("Run a consultancy, ideally with 10+ active business customers.", "Diriges una consultoría, idealmente con más de 10 clientes empresariales activos."),
              t("Have expertise in at least one of the business areas ProcessSpark supports.", "Tienes experiencia en al menos una de las áreas de negocio que cubre ProcessSpark."),
              t("Have established relationships with relevant decision-makers.", "Tienes relaciones consolidadas con quienes toman las decisiones."),
              t("Can identify improvement opportunities and implement solutions.", "Sabes detectar oportunidades de mejora y poner en marcha soluciones."),
              t("Can identify existing customers who could benefit from ProcessSpark today.", "Puedes identificar clientes actuales que hoy podrían beneficiarse de ProcessSpark."),
            ],
            link: { label: t("Become a consultant partner", "Hazte partner consultor"), href: "#apply" }, linkAsButton: "primary" },
          { title: t("Refer & Earn", "Recomienda y gana"),
            description: t("Know a company that could benefit from ProcessSpark? Make the introduction and we’ll do the rest. If they subscribe, you earn a commission.", "¿Conoces una empresa a la que ProcessSpark le vendría bien? Preséntanos y nosotros hacemos el resto. Si se suscribe, ganas una comisión."),
            bullets: [
              t("Have a professional network of business contacts.", "Tienes una red profesional de contactos empresariales."),
              t("Can identify companies that could benefit from automation and AI.", "Sabes identificar empresas que podrían beneficiarse de la automatización y la IA."),
              t("Prefer to make introductions without managing implementations.", "Prefieres hacer presentaciones sin gestionar implantaciones."),
              t("Want to earn additional income without ongoing customer responsibilities.", "Quieres ganar ingresos extra sin responsabilidades continuas con el cliente."),
              t("Prefer flexibility without minimum sales commitments.", "Prefieres flexibilidad, sin compromisos mínimos de venta."),
            ],
            link: { label: t("Join Refer & Earn", "Únete a Recomienda y gana"), href: "#apply" }, linkAsButton: "secondary" },
        ]} />
      <EditorialList id="roles" layout="columns" columns={3} title={t("You know the client. We build the software.", "Tú conoces al cliente. Nosotros hacemos el software.")}
        items={[
          { title: t("You", "Tú"), bullets: [t("Spot the problem that keeps coming back", "Detectas el problema que siempre vuelve"), t("Ask your client before you introduce us", "Pides permiso a tu cliente antes de presentarnos"), t("Do the consulting, setup and support you want to take on", "Haces la consultoría, la configuración y el soporte que quieras")] },
          { title: "ProcessSpark", bullets: [t("Shows the platform and says if it doesn’t fit", "Enseña la plataforma y dice si no encaja"), t("Does the setup and training you’d rather not do", "Hace la configuración y la formación que prefieras no hacer"), t("Signs the software contract and invoices for it", "Firma el contrato del software y lo factura")] },
          { title: t("Your client", "Tu cliente"), bullets: [t("Keeps you as their adviser", "Sigue contando contigo como asesor"), t("Pays the same for the software with or without a partner", "Paga lo mismo por el software con partner o sin él"), t("Starts with a pilot and can stop when it ends", "Empieza con un piloto y puede parar al terminar")] },
        ]} />
      <ProcessSteps id="partner-steps" tone="tint" title={t("From a phone call to your first payment.", "De una llamada a tu primer cobro.")}
        items={[
          { title: t("Talk to us", "Habla con nosotros"), description: t("Tell us who you work with. We both check that it makes sense.", "Cuéntanos con quién trabajas. Vemos si nos conviene a los dos.") },
          { title: t("Read the guide", "Lee la guía"), description: t("We send you a PDF with the commission, the conditions and how it all works. If you like it, we sign.", "Te enviamos un PDF con la comisión, las condiciones y cómo funciona todo. Si te gusta, firmamos.") },
          { title: t("Register a client", "Registra a un cliente"), description: t("Do it before you introduce them. You get an ID, and that’s how we know the client is yours. Then the three of us meet.", "Hazlo antes de presentárnoslo. Recibes un ID, y así sabemos que el cliente es tuyo. Después nos reunimos los tres.") },
          { title: t("Get paid", "Cobra"), description: t("When your client subscribes, we pay you your commission.", "Cuando tu cliente se suscribe, te pagamos tu comisión.") },
        ]} />
      <CTABanner variant="statement" tone="light" id="relationship" actions={[apply]}
        title={t("The client is yours.", "El cliente es tuyo.")} accent={t("The software is ours.", "El software es nuestro.")}
        description={t("You look after the relationship, including what you need to tell them about your commission. We don’t get in between.", "Tú cuidas la relación, también lo que debas contarle sobre tu comisión. Nosotros no nos metemos en medio.")} />
      <FAQSection id="faq" layout="centered" tone="light" title={t("What people ask first", "Lo primero que nos preguntan")} items={partnersFaq(lang)} />
      <ContactSection id="apply" tone="tint" title={t("Tell us who you work with.", "Cuéntanos con quién trabajas.")}
        description={t("We’ll call you, answer your questions and tell you honestly whether your clients are a good fit.", "Te llamaremos, responderemos a tus preguntas y te diremos con sinceridad si encajamos con tus clientes.")}>
        <PartnerForm lang={lang} />
      </ContactSection>
    </PageFrame>
  );
}
