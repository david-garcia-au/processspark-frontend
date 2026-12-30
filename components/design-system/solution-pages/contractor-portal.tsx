import { BellRing, ClipboardList, MapPin, UserRoundCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Rowan, electrician", "Rowan, electricista"), t("at the gate, 6:50 am", "en la puerta, 6:50"), "workflow"],
    [t("Checked last Thursday", "Revisado el jueves pasado"),
      [t("Insurance", "Seguro"), t("Valid", "Vigente"), "success"],
      [t("Electrical permit", "Permiso eléctrico"), t("Valid", "Vigente"), "success"],
      [t("Site induction", "Acogida en planta"), t("Done", "Hecha"), "success"]],
    [t("Cleared to start", "Puede empezar"), t("Ben opens the gate at once.", "Ben le abre la puerta al momento."), "success"],
    "john", t("I’m here for *the shutdown*. *Do you need my papers?*", "Vengo por *la parada*. *¿Necesitas mis papeles?*"))} />;
}

function SitePasses({ lang }: VisualProps) {
  const t = translator(lang);
  const passes: { name: string; trade: string; ok: boolean; lines: [string, string, boolean][] }[] = [
    { name: "Rowan Ellis", trade: t("Electrical", "Electricidad"), ok: true, lines: [[t("Insurance", "Seguro"), t("to August", "hasta agosto"), true], [t("Permit", "Permiso"), t("to May", "hasta mayo"), true], [t("Induction", "Acogida"), t("done", "hecha"), true]] },
    { name: "Mia Chen", trade: t("Scaffolding", "Andamios"), ok: true, lines: [[t("Insurance", "Seguro"), t("to June", "hasta junio"), true], [t("Permit", "Permiso"), t("to March", "hasta marzo"), true], [t("Induction", "Acogida"), t("done", "hecha"), true]] },
    { name: "Owen Hart", trade: t("Crane operator", "Gruista"), ok: false, lines: [[t("Insurance", "Seguro"), t("to July", "hasta julio"), true], [t("Permit", "Permiso"), t("expired Friday", "caducó el viernes"), false], [t("Induction", "Acogida"), t("done", "hecha"), true]] },
    { name: "Leila Park", trade: t("Pipe fitting", "Tuberías"), ok: true, lines: [[t("Insurance", "Seguro"), t("to October", "hasta octubre"), true], [t("Permit", "Permiso"), t("to April", "hasta abril"), true], [t("Induction", "Acogida"), t("done", "hecha"), true]] },
  ];
  return (
    <Exhibit
      title={t("Four contractors start on Monday. One can’t.", "Cuatro contratistas empiezan el lunes. Uno no puede.")}
      description={t("It’s Thursday. There’s still time to renew the permit or call someone else, instead of finding out with a crane waiting.", "Es jueves. Aún hay tiempo de renovar el permiso o llamar a otra persona, en lugar de descubrirlo con la grúa esperando.")}
    >
      <ul className="cp-passes">
        {passes.map((pass) => (
          <li key={pass.name} data-ok={pass.ok}>
            <h3>{pass.name}</h3><p>{pass.trade}</p>
            <dl>{pass.lines.map(([a, b, ok]) => <div key={a} data-ok={ok}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <p className="cp-pass-state">{pass.ok ? t("Cleared", "Puede entrar") : t("Not cleared", "No puede entrar")}</p>
          </li>
        ))}
      </ul>
      <p className="sv-owner sv-after"><Portrait name="john" />{t("Ben has been told. So has Owen.", "Ben ya lo sabe. Owen también.")}</p>
    </Exhibit>
  );
}

export function contractorPortal(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/contractor-portal",
    hero: {
      title: t("Know who can start work before they reach the gate.", "Sabrás quién puede trabajar antes de que llegue a la puerta."),
      description: t(
        "Contractor management software for plants and job sites. Contractors send their own documents, and you see who is cleared and what’s about to expire.",
        "Software CAE para plantas y obras. Cada contratista envía su documentación y tú ves quién puede entrar y qué está a punto de caducar."),
      visual: Hero,
    },
    exhibit: SitePasses,
    statement: {
      title: t("A shutdown costs money by the hour.", "Cada hora de parada cuesta dinero."),
      accent: t("Don’t spend one at the gate.", "No la pierdas en la puerta."),
    },
    tabs: {
      title: t("Collect it once. Keep it current.", "Pídelo una vez. Mantenlo al día."),
      description: t("The contractor does the uploading. You make the decision.", "El contratista sube los documentos. Tú tomas la decisión."),
      items: [
        {
          label: t("Collect", "Recoger"), title: t("Let contractors send their own papers.", "Que cada contratista envíe sus papeles."),
          description: t("Each company sees what your site requires and uploads it. You don’t have to forward attachments or rename files.", "Cada empresa ve qué exige tu centro y lo sube. Tú no reenvías adjuntos ni cambias nombres de archivo."),
          illustration: scene(
            ["Leila Park", t("contractor", "contratista"), "mail"],
            [t("Your site needs", "Tu centro pide"), [t("Insurance", "Seguro"), t("Uploaded", "Subido"), "success"], [t("Risk assessment", "Evaluación de riesgos"), t("Uploaded", "Subida"), "success"], [t("Work at height", "Trabajo en altura"), t("To send", "Por enviar"), "attention"]],
            [t("One document to go", "Falta un documento"), t("Leila can see which.", "Leila ve cuál es."), "attention"],
            "sarah", t("*Which documents* do you need for *this site*?", "*¿Qué documentos* pedís para *este centro*?")),
        },
        {
          label: t("Check", "Revisar"), title: t("Read the date, not just the file name.", "Lee la fecha, no solo el nombre del archivo."),
          description: t("Documents are checked against your rules: the right person, the right type and still in date. Anything unclear goes to someone on your team.", "Los documentos se comprueban con tus reglas: la persona, el tipo y la vigencia. Lo que no esté claro pasa a alguien de tu equipo."),
          illustration: scene(
            ["Owen Hart", t("crane permit", "permiso de gruista"), "document"],
            [t("What the document says", "Lo que dice el documento"), [t("Name", "Nombre"), t("Matches", "Coincide"), "success"], [t("Type", "Tipo"), t("Correct", "Correcto"), "success"], [t("Valid until", "Válido hasta"), t("Last Friday", "El viernes pasado"), "attention"]],
            [t("Not cleared yet", "Todavía no puede entrar"), t("Ben calls Owen today.", "Ben llama hoy a Owen."), "attention"],
            "john", t("Here’s *my permit*. *All good for Monday?*", "Aquí tienes *mi permiso*. *¿Todo bien para el lunes?*")),
        },
        {
          label: t("Stay ahead", "Anticiparse"), title: t("Find out in time to do something.", "Entérate a tiempo de hacer algo."),
          description: t("You and the contractor are both warned before something expires. The next visit doesn’t start with a surprise.", "El contratista y tú recibís un aviso antes de que algo caduque. La próxima visita no empieza con una sorpresa."),
          illustration: scene(
            ["Mia Chen", t("scaffolding", "andamios"), "mail"],
            [t("Expiring soon", "Próximas caducidades"), [t("Scaffold permit", "Permiso de andamios"), t("21 days", "21 días"), "attention"], [t("Insurance", "Seguro"), t("June", "Junio"), "info"], [t("Induction", "Acogida"), t("Next year", "El año que viene"), "info"]],
            [t("Mia has booked the renewal", "Mia ya ha pedido la renovación"), t("Nobody had to remind her twice.", "No hubo que recordárselo dos veces."), "success"],
            "sarah", t("My permit *runs out in March*. *Renewal is booked*.", "Mi permiso *caduca en marzo*. *Ya he pedido la renovación*.")),
        },
      ],
    },
    start: {
      title: t("Start with your next shutdown.", "Empieza con tu próxima parada."),
      description: t("One site, one list of documents and the contractors you already know are coming.", "Un centro, una lista de documentos y los contratistas que ya sabes que vienen."),
      image: { src: "/images/demo-john.webp", alt: t("Site supervisor in a hard hat holding a tablet", "Responsable de planta con casco y una tableta") },
      items: [
        { icon: MapPin, title: t("Choose the site", "Elige el centro"), description: t("Each one can have its own rules.", "Cada uno puede tener sus reglas.") },
        { icon: ClipboardList, title: t("List what you require", "Define qué exiges"), description: t("With your safety adviser.", "Con tu servicio de prevención.") },
        { icon: BellRing, title: t("Set the warnings", "Fija los avisos"), description: t("How many days before expiry.", "Cuántos días antes de caducar.") },
        { icon: UserRoundCheck, title: t("Name who decides", "Elige quién decide"), description: t("A person clears each contractor.", "Una persona autoriza a cada contratista.") },
      ],
    },
    fit: {
      title: t("For sites where other people do the work.", "Para centros donde trabajan otras empresas."),
      description: t("Plants, construction sites and property managers, and maintenance companies that keep their own technicians ready for client sites.", "Plantas, obras y gestores de edificios, y empresas de mantenimiento que preparan a sus técnicos para entrar en casa del cliente."),
      bullets: [
        t("Different requirements for each site and type of work.", "Requisitos distintos para cada centro y tipo de trabajo."),
        t("Built for your company, around the documents and rules at each site.", "Hecho para tu empresa, según los documentos y las reglas de cada centro."),
        t("It helps you check. The legal duty stays with you.", "Te ayuda a comprobar. La obligación legal sigue siendo tuya."),
      ],
      scene: scene(
        [t("Client", "Cliente"), t("before the visit", "antes de la visita"), "mail"],
        ["Marcus Reid", [t("Insurance", "Seguro"), t("Valid", "Vigente"), "success"], [t("Electrical permit", "Permiso eléctrico"), t("Valid", "Vigente"), "success"], [t("Their site induction", "Acogida en su planta"), t("Done", "Hecha"), "success"]],
        [t("Marcus is ready to go in", "Marcus ya puede entrar"), t("Sarah sends the file in a minute.", "Sarah envía la documentación en un minuto."), "success"],
        "sarah", t("Please send *your technician’s documents* before *8 am tomorrow*.", "Enviad *la documentación del técnico* antes de *las 8 de mañana*.")),
    },
    related: {
      title: t("Once they’re through the gate.", "Cuando ya están dentro."),
      description: t("Keep the safety records for the work itself.", "Guarda también los registros de seguridad del trabajo."),
      items: [
        { title: t("Health and safety", "Seguridad laboral"), description: t("Hazard reports, method statements and signatures.", "Avisos de riesgo, procedimientos y firmas."), path: "/solutions/health-safety" },
        { title: t("Training and skills", "Formación y competencias"), description: t("Track your own people the same way.", "Controla igual a tu propio equipo."), path: "/solutions/training-skills" },
        { title: t("Job management", "Gestión de trabajos"), description: t("Plan contractors and staff together.", "Planifica juntos a contratistas y empleados."), path: "/solutions/job-management" },
      ],
    },
    faq: [
      { question: t("What does contractor management software do?", "¿Qué es la CAE?"), answer: t("It collects the documents you require from contractors, checks their dates and shows who is cleared to work. It replaces the spreadsheet and the folder of PDFs.", "La coordinación de actividades empresariales regula cómo se protege a los trabajadores cuando varias empresas comparten un centro de trabajo. En la práctica, implica pedir, revisar y mantener al día mucha documentación.") },
      { question: t("Is this an off-the-shelf product?", "¿Es un producto estándar?"), answer: t("No. Every site asks for different documents and has its own rules, so we build it around yours. We agree what it will do and what it costs before we start.", "No. Cada centro pide documentos distintos y tiene sus propias reglas, así que lo creamos a partir de las tuyas. Acordamos qué hará y cuánto cuesta antes de empezar.") },
      { question: t("Does it certify that we comply?", "¿Garantiza que cumplimos la normativa?"), answer: t("No software can do that. It helps you ask for the right documents and notice when one is missing or out of date. Check the requirements for your location with an adviser.", "Ningún programa puede hacerlo. Te ayuda a pedir los documentos adecuados y a ver cuándo falta uno o ha caducado. Confirma los requisitos con tu servicio de prevención.") },
      { question: t("Who decides if a contractor is cleared?", "¿Quién decide si puede entrar?"), answer: t("A person on your team. The system prepares the information and points out what doesn’t meet your rules.", "Una persona de tu equipo. El sistema prepara la información y señala lo que no cumple tus reglas.") },
      { question: t("Can small contractors manage it?", "¿Pueden usarlo contratistas pequeños?"), answer: t("Yes. They open a link, see a short list and upload a photo or a PDF.", "Sí. Abren un enlace, ven una lista corta y suben una foto o un PDF.") },
    ],
  };
}
