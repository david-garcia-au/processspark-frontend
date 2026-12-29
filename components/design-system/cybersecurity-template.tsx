import { ShieldCheck, LockKeyhole, History } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { SiteNavigation, SiteFooter, SiteConsent } from "./site-chrome";
import { DesignTheme, Hero, ContentGrid, FAQSection, CTABanner, ContactSection, ContactPreview, type Theme } from "./sections";
import { homepageContent } from "./homepage-content";

export function CybersecurityTemplate({ lang = "en", theme = "processspark" }: { lang?: Locale; theme?: Theme }) {
  const es = lang === "es";
  const c = homepageContent(lang);
  const dict = getDictionary(lang);
  const actions = [c.hero.actions[0], { ...c.hero.actions[1], href: localePath(lang, "/demos") }];
  return (
    <>
      <div id="top" />
      <SiteConsent lang={lang} />
      <a className="skip-link" href="#main">{dict.common.skipLink}</a>
      <SiteNavigation lang={lang} page="resources" path="/resources/cybersecurity" hasContact />
      <DesignTheme lang={lang} theme={theme}>
        <main id="main">
          <Hero variant="compact"
            title={es ? "Tus datos, protegidos y recuperables." : "Your business data, protected and recoverable."}
            description={es ? "En ProcessSpark protegemos el acceso a tus datos, los mantenemos separados de los de otras empresas y podemos recuperar tu información a un punto concreto de los últimos 35 días." : "ProcessSpark combines controlled access, data isolation and point-in-time recovery, so we can help protect your business information and recover it when mistakes happen."}
            actions={actions} />
          <ContentGrid title={es ? "Tres capas de protección para tu empresa." : "Three layers of protection for your business."}
            description={es ? "Reducimos la exposición al riesgo y facilitamos la recuperación de tu información." : "Reduce exposure to risk, protect business information and recover from mistakes."}
            tone="light" items={[
              { icon: <ShieldCheck aria-hidden="true" />, title: es ? "Controlar el acceso" : "Control access",
                description: es ? "Cada usuario accede con su propia cuenta. Quienes pueden acceder desde fuera de la empresa deben utilizar autenticación en dos pasos. El acceso administrativo a nuestros sistemas se realiza mediante inicio de sesión único (SSO), sin contraseñas ni claves de larga duración." : "Staff sign in with individual accounts. Two-step sign-in is required for users allowed to access the platform from outside the company. Administrative access to our systems uses single sign-on (SSO), without long-lived passwords or keys." },
              { icon: <LockKeyhole aria-hidden="true" />, title: es ? "Mantener tus datos separados y cifrados" : "Keep your data separate and encrypted",
                description: es ? "Los datos de cada empresa están separados a nivel de base de datos mediante los controles de acceso del proveedor cloud. La información se cifra en tránsito y en reposo y se aloja en Amazon Web Services (AWS)." : "Each company's data is separated at the database level using cloud access controls. Information is encrypted in transit and at rest, and hosted on Amazon Web Services (AWS)." },
              { icon: <History aria-hidden="true" />, title: es ? "Deshacer errores al segundo" : "Undo mistakes to the second",
                description: es ? "Los cambios se registran continuamente. Si una importación incorrecta o una eliminación accidental afecta a tus datos, nuestro equipo puede restaurarlos, bajo petición, a cualquier segundo de los últimos 35 días. Las tablas principales cuentan con protección contra eliminación." : "Changes are recorded continuously. If an incorrect import or accidental deletion affects your data, our team can restore it on request to any second in the last 35 days. Core tables have deletion protection." },
            ]} />
          <FAQSection title={es ? "Preguntas sobre seguridad y protección de datos" : "Questions about security and data protection"}
            items={[
              { question: es ? "¿Dónde se alojan nuestros datos?" : "Where is our data hosted?", answer: es ? "En Amazon Web Services. Confirmamos la región de alojamiento correspondiente a tu empresa antes de la implantación." : "On Amazon Web Services. We confirm the applicable hosting region for your business before implementation." },
              { question: es ? "¿Podemos restaurar los datos nosotros mismos?" : "Can we restore the data ourselves?", answer: es ? "Actualmente, la restauración a un punto en el tiempo es un proceso manual que realiza nuestro equipo a petición del cliente. La duración depende del alcance de la recuperación." : "Currently, point-in-time recovery is a manual process performed by our team on request. The time required depends on the scope of the recovery." },
              { question: es ? "¿Cómo se tratan los datos cuando utilizamos IA?" : "How is our information handled when using AI?", answer: es ? "Revisamos qué información necesita cada flujo de IA, cómo se procesa, dónde se aloja y qué requisitos de privacidad y revisión humana se deben aplicar." : "We review what information each AI workflow needs, how it is processed, where it is hosted and which privacy and human review requirements apply." },
              { question: es ? "¿Disponéis de certificaciones ISO 27001 o SOC 2?" : "Do you hold ISO 27001 or SOC 2 certification?", answer: es ? "Actualmente no disponemos de estas certificaciones. Podemos revisar tus requisitos concretos de seguridad durante la definición de la implantación." : "We do not currently hold these certifications. We can discuss your specific security requirements during implementation planning." },
            ]} />
          <CTABanner variant="statement" tone="light"
            title={es ? "Hablemos de tus requisitos de seguridad." : "Let's discuss your security requirements."}
            description={es ? "Revisaremos las necesidades de tu empresa antes de definir el alcance de la implantación." : "We'll review your business requirements before defining the implementation scope."}
            actions={actions} />
          <ContactSection title={c.contact.title} description={c.contact.description} tone="tint">
            <ContactPreview labels={c.contact.labels} />
          </ContactSection>
        </main>
      </DesignTheme>
      <SiteFooter lang={lang} page="resources" path="/resources/cybersecurity" />
    </>
  );
}
