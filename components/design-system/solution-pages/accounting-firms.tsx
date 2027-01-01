import { CalendarClock, FileCheck2, FolderOpen, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Your client", "Tu cliente"), t("photo from the car", "foto desde el coche"), "mail"],
    [t("Read from the photo", "Leído de la foto"),
      [t("Supplier", "Proveedor"), "Northway Fuel", "success"],
      [t("Total", "Total"), t("A$86.40", "86,40 €"), "success"],
      [t("Business or personal?", "¿Empresa o personal?"), t("Ask the client", "Preguntar"), "attention"]],
    [t("One question, already written", "Una pregunta, ya escrita"), t("Marta only has to press send.", "Marta solo tiene que enviarla."), "attention"],
    "marta", t("*Found another receipt*. Sorry, it was *under the seat*.", "*Ha aparecido otro tique*. Perdona, estaba *debajo del asiento*."))} />;
}

function TwelveClients({ lang }: VisualProps) {
  const t = translator(lang);
  const clients: [string, string, boolean?][] = [
    [t("Harbour Café", "Harbour Café"), t("Complete", "Completo")], ["Moreno Joinery", t("Complete", "Completo")], ["Bright Dental", t("Complete", "Completo")],
    ["Oakline", t("Bank statement missing", "Falta el extracto"), true], ["Vega Studio", t("Complete", "Completo")], ["Peak Cycles", t("Reminded today", "Recordatorio hoy")],
    ["Alder Farm", t("Complete", "Completo")], ["Nova Print", t("Complete", "Completo")], ["Costa Foods", t("Reminded today", "Recordatorio hoy")],
    ["Ridge Electrical", t("Complete", "Completo")], ["Luna Florist", t("No reply in 9 days", "9 días sin responder"), true], ["Marsh Auto", t("Complete", "Completo")],
  ];
  return (
    <Exhibit
      title={t("Twelve clients. You only chase two.", "Doce clientes. Solo persigues a dos.")}
      description={t("The list knows what each client still owes you. Reminders go out politely on their own, and you step in when they don’t work.", "La lista sabe qué le falta a cada cliente. Los recordatorios salen solos, con educación, y tú intervienes cuando no funcionan.")}
    >
      <ul className="cp-clients">
        {clients.map(([name, state, call]) => <li key={name} data-call={call}><strong>{name}</strong><span>{state}</span></li>)}
      </ul>
      <p className="sv-owner sv-after"><Portrait name="marta" />{t("Marta makes two calls. It’s still only the 4th.", "Marta hace dos llamadas. Y todavía es día 4.")}</p>
    </Exhibit>
  );
}

export function accountingFirms(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/industries/accounting-firms",
    hero: {
      title: t("Spend month end on clients, not on chasing them.", "Dedica el cierre a tus clientes, no a perseguirlos."),
      description: t(
        "Accounting automation software for firms and bookkeepers. Collect documents, read invoices and check them before they reach the books.",
        "Software para asesorías y despachos. Recoge documentos, lee facturas y revísalas antes de que lleguen a la contabilidad."),
      visual: Hero,
    },
    exhibit: TwelveClients,
    statement: {
      title: t("Your clients pay for your judgement.", "Tus clientes pagan por tu criterio."),
      accent: t("Stop spending it on file names.", "No lo gastes en nombres de archivo."),
    },
    tabs: {
      title: t("Three things that eat the first week of the month.", "Tres cosas que se comen la primera semana del mes."),
      description: t("None of them need a qualified accountant.", "Ninguna necesita a un contable titulado."),
      items: [
        {
          label: t("Collect", "Recoger"), title: t("Ask for the right document, once.", "Pide el documento correcto, una vez."),
          description: t("Each client gets a short list of what’s missing, not a general reminder that everybody ignores.", "Cada cliente recibe una lista corta de lo que falta, no un recordatorio general que nadie lee."),
          illustration: scene(
            ["Oakline", t("4th of the month", "día 4 del mes"), "mail"],
            [t("Still needed", "Todavía falta"), [t("Sales invoices", "Facturas emitidas"), t("Received", "Recibidas"), "success"], [t("Purchases", "Compras"), t("Received", "Recibidas"), "success"], [t("Bank statement", "Extracto"), t("September", "Septiembre"), "attention"]],
            [t("It arrives that afternoon", "Llega esa misma tarde"), t("They finally knew what to send.", "Por fin sabían qué enviar."), "success"],
            "sarah", t("You asked for “*the documents*”. *Which ones*?", "Me pediste «*la documentación*». *¿Cuál*?")),
        },
        {
          label: t("Read", "Leer"), title: t("Turn a pile of PDFs into entries to check.", "Convierte un montón de PDF en asientos por revisar."),
          description: t("Supplier, date, tax and totals are read and shown beside the original. Duplicates stand out.", "Proveedor, fecha, IVA y totales se leen y se muestran junto al original. Los duplicados saltan a la vista."),
          illustration: scene(
            ["Costa Foods", t("48 invoices", "48 facturas"), "document"],
            [t("After reading", "Tras la lectura"), [t("Ready to check", "Listas para revisar"), "44", "success"], [t("Sent twice", "Enviadas dos veces"), "3", "attention"], [t("Can’t read", "Ilegibles"), "1", "attention"]],
            [t("Four to look into", "Cuatro por mirar"), t("Not forty-eight to type.", "Y no cuarenta y ocho por teclear."), "attention"],
            "marta", t("They’ve sent *the same invoice* *three times*, I think.", "Creo que han enviado *la misma factura* *tres veces*.")),
        },
        {
          label: t("Answer", "Responder"), title: t("Answer the easy questions before they pile up.", "Responde las dudas fáciles antes de que se acumulen."),
          description: t("Replies are drafted from your own guidance. Anything about a client’s tax position waits for you.", "Las respuestas se redactan con tus propias guías. Lo que afecte a la situación fiscal de un cliente te espera a ti."),
          illustration: scene(
            ["Vega Studio", t("6:40 pm", "18:40"), "mail"],
            [t("Two questions", "Dos preguntas"), [t("Filing date", "Fecha límite"), t("Draft ready", "Borrador listo"), "success"], [t("Can I deduct a van?", "¿Puedo deducir una furgoneta?"), t("For Marta", "Para Marta"), "attention"], [t("Sent without review", "Enviado sin revisar"), "0", "info"]],
            [t("One reply, one phone call", "Una respuesta y una llamada"), t("The call is the part you charge for.", "La llamada es lo que facturas."), "success"],
            "zoe", t("*When’s the deadline*? And *can I put the van through*?", "*¿Cuándo es el plazo*? ¿Y *puedo meter la furgoneta*?")),
        },
      ],
    },
    start: {
      title: t("Start with ten clients, not all of them.", "Empieza con diez clientes, no con todos."),
      description: t("Choose five tidy ones and five who send photos of crumpled receipts.", "Elige cinco ordenados y cinco que envían fotos de tiques arrugados."),
      image: { src: "/images/document-processing.webp", alt: t("Invoices being checked against the original documents", "Facturas revisadas junto a los documentos originales") },
      items: [
        { icon: Users, title: t("Pick the ten", "Elige a los diez"), description: t("Easy and difficult.", "Fáciles y difíciles.") },
        { icon: FolderOpen, title: t("List what each one owes", "Haz la lista de cada uno"), description: t("By name and by date.", "Con nombre y fecha.") },
        { icon: FileCheck2, title: t("Check every reading", "Revisa cada lectura"), description: t("For the first two months.", "Durante los dos primeros meses.") },
        { icon: CalendarClock, title: t("Compare month ends", "Compara los cierres"), description: t("When did you finish? How late?", "¿Cuándo acabaste? ¿A qué hora?") },
      ],
    },
    fit: {
      title: t("For firms where clients still send photos.", "Para despachos cuyos clientes envían fotos."),
      description: t("Useful for bookkeepers, accountants and advisers with many small clients and one busy week.", "Útil para asesorías y gestorías con muchos clientes pequeños y una semana imposible."),
      bullets: [
        t("It works beside your accounting software. Tell us which one and we’ll check the connection first.", "Funciona junto a tu programa contable. Dinos cuál es y comprobaremos antes la conexión."),
        t("Nothing is posted or sent until someone in your firm approves it.", "Nada se contabiliza ni se envía hasta que alguien del despacho lo aprueba."),
        t("It doesn’t give tax advice. That stays with you.", "No da asesoramiento fiscal. De eso te encargas tú."),
      ],
      image: { src: "/images/demo-marta-done.webp", alt: t("Accountant smiling at her desk", "Contable sonriendo en su mesa") },
    },
    related: {
      title: t("Useful for firms, and for their clients.", "Útil para el despacho y para sus clientes."),
      description: t("Your clients’ paperwork problem is often yours too.", "El problema de papeles de tu cliente suele ser también el tuyo."),
      items: [
        { title: t("Invoice processing", "Facturas de proveedores"), description: t("Match invoices to orders and deliveries.", "Compara facturas con pedidos y entregas."), path: "/solutions/invoice-bookkeeping" },
        { title: t("Email automation", "Automatización de correos"), description: t("Sort, draft and chase from the inbox.", "Ordena, redacta y haz seguimiento."), path: "/solutions/email-automation" },
        { title: t("Customer portal", "Portal de clientes"), description: t("One place for clients to send and find documents.", "Un sitio donde tus clientes envían y encuentran documentos."), path: "/solutions/customer-portal" },
      ],
    },
    faq: [
      { question: t("What can an accounting firm automate first?", "¿Qué puede automatizar primero una asesoría?"), answer: t("Collecting documents. It happens every month, it needs no accounting judgement and everything else waits for it.", "La recogida de documentos. Ocurre cada mes, no necesita criterio contable y todo lo demás depende de ella.") },
      { question: t("Does it replace our accounting software?", "¿Sustituye a nuestro programa contable?"), answer: t("No. It prepares and checks what goes into it.", "No. Prepara y revisa lo que entra en él.") },
      { question: t("How accurate is invoice reading?", "¿Qué precisión tiene la lectura de facturas?"), answer: t("It depends on the document. Clean PDFs read well, crumpled photos less so. Every value is shown beside the original so your team can check it.", "Depende del documento. Los PDF limpios se leen bien y las fotos arrugadas, peor. Cada dato aparece junto al original para revisarlo.") },
      { question: t("Where are our clients’ documents kept?", "¿Dónde se guardan los documentos de nuestros clientes?"), answer: t("We agree the location, who has access and how long they are kept before the pilot starts.", "Acordamos la ubicación, quién tiene acceso y cuánto tiempo se guardan antes de empezar el piloto.") },
    ],
  };
}
