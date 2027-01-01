import { isSpanish } from "@/lib/i18n/config";
import { CalendarCheck, Factory, Footprints, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait, type PortraitName } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Your customer", "Tu cliente"), t("on the phone, 11:20", "al teléfono, 11:20"), "mail"],
    [t("Order 4471", "Pedido 4471"),
      [t("Machined", "Mecanizado"), t("40 of 40", "40 de 40"), "success"],
      [t("Inspected", "Inspeccionado"), t("36 of 40", "36 de 40"), "info"],
      [t("On the truck", "En el camión"), t("Tomorrow, 7:00", "Mañana, 7:00"), "success"]],
    [t("Answered without leaving the desk", "Respondido sin levantarse"), t("Ben didn’t have to walk the floor.", "Ben no ha tenido que bajar a planta."), "success"],
    "sarah", t("*Where’s my order*? You said *it would be ready this week*.", "*¿Dónde está mi pedido*? Dijisteis que estaría *esta semana*."))} />;
}

function OneDay({ lang }: VisualProps) {
  const t = translator(lang);
  const hours: [string, PortraitName, string, string][] = [
    ["7:02", "john", t("John starts the shift.", "John empieza el turno."), t("He sees what’s next and which machine is free.", "Ve qué toca y qué máquina está libre.")],
    ["9:40", "zoe", t("Maria holds a batch.", "Maria retiene un lote."), t("Production knows before the next part is cut.", "Producción lo sabe antes de cortar otra pieza.")],
    ["11:20", "sarah", t("Sarah answers a customer.", "Sarah responde a un cliente."), t("The order is on her screen.", "Tiene el pedido en pantalla.")],
    ["14:15", "marta", t("Marta sends a quote.", "Marta envía una oferta."), t("The enquiry arrived this morning.", "La solicitud llegó esta mañana.")],
    ["16:30", "matt", t("Ben plans tomorrow.", "Ben planifica mañana."), t("Nobody has to chase the job sheets.", "Nadie tiene que perseguir los partes.")],
  ];
  const time = (h: string) => isSpanish(lang) ? h : ({ "14:15": "2:15 pm", "16:30": "4:30 pm", "7:02": "7:02 am", "9:40": "9:40 am", "11:20": "11:20 am" }[h] ?? h);
  return (
    <Exhibit
      title={t("One ordinary Tuesday, without the clipboard.", "Un martes cualquiera, sin la carpeta de papeles.")}
      description={t("Nothing dramatic happens. That’s rather the point.", "No pasa nada extraordinario. De eso se trata.")}
    >
      <ol className="cp-day">
        {hours.map(([h, who, what, why]) => <li key={h}><time>{time(h)}</time><Portrait name={who} /><p><strong>{what}</strong>{why}</p></li>)}
      </ol>
    </Exhibit>
  );
}

export function manufacturing(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/industries/manufacturing",
    hero: {
      title: t("Run the factory without running around it.", "Dirige la fábrica sin dar vueltas por ella."),
      description: t(
        "Manufacturing software for SMEs. Connect quotes, jobs, quality and purchasing, starting with the process that slows you down most.",
        "Software para fábricas y pymes industriales. Conecta ofertas, órdenes, calidad y compras, empezando por el proceso que más te frena."),
      visual: Hero,
    },
    exhibit: OneDay,
    statement: {
      title: t("You don’t need a “smart factory”.", "No necesitas una «fábrica inteligente»."),
      accent: t("You need to know where job 4471 is.", "Necesitas saber dónde está el pedido 4471."),
    },
    tabs: {
      title: t("Where does it hurt?", "¿Dónde te duele?"),
      description: t("Most plants start with one of these four.", "La mayoría de las fábricas empieza por una de estas cuatro."),
      items: [
        {
          label: t("Quoting", "Ofertas"), title: t("Quote before the others do.", "Presupuesta antes que los demás."),
          description: t("Turn enquiries into draft quotes with your parts, prices and rules. Your team checks every one.", "Convierte solicitudes en borradores con tus piezas, precios y reglas. Tu equipo revisa cada uno."),
          illustration: scene(
            ["Marta", t("Monday inbox", "correo del lunes"), "mail"],
            [t("Enquiries today", "Solicitudes de hoy"), [t("Drafts ready", "Borradores listos"), "5", "success"], [t("Missing a drawing", "Falta un plano"), "1", "attention"], [t("Not for us", "No es para nosotros"), "2", "info"]],
            [t("Five to review, not write", "Cinco por revisar, no por escribir"), t("Marta is done by eleven.", "Marta acaba a las once."), "success"],
            "marta", t("*Eight RFQs* came in over *the weekend*.", "Han entrado *ocho solicitudes* durante *el fin de semana*.")),
        },
        {
          label: t("Shop floor", "Planta"), title: t("See every job without asking for it.", "Ve cada trabajo sin preguntar."),
          description: t("Operators record progress as they work, and each unit keeps its own history.", "Los operarios registran el avance mientras trabajan y cada unidad guarda su historial."),
          illustration: scene(
            ["Ben", t("2:00 pm", "14:00"), "layers"],
            [t("On the floor", "En planta"), [t("On time", "A tiempo"), "14", "success"], [t("Waiting for material", "Esperando material"), "2", "attention"], [t("Ready to ship", "Listos para enviar"), "3", "info"]],
            [t("Two jobs need Ben", "Dos trabajos necesitan a Ben"), t("The other seventeen don’t.", "Los otros diecisiete, no."), "attention"],
            "matt", t("I find out a job is *stuck* when *the customer rings*.", "Me entero de que un trabajo está *parado* cuando *llama el cliente*.")),
        },
        {
          label: t("Quality", "Calidad"), title: t("Catch it here, not at the customer’s.", "Detéctalo aquí, no en casa del cliente."),
          description: t("Record the defect, hold the batch and find out why it happened.", "Registra el defecto, retén el lote y averigua por qué pasó."),
          illustration: scene(
            ["Maria", t("final inspection", "inspección final"), "document"],
            [t("Batch B-2611-03", "Lote B-2611-03"), [t("Checked", "Revisadas"), "12", "info"], [t("Scratched", "Con arañazo"), "2", "attention"], [t("Held", "Retenidas"), t("All 12", "Las 12"), "attention"]],
            [t("Nobody loads them", "Nadie las carga"), t("Everyone can see the hold.", "Todos ven que están retenidas."), "success"],
            "zoe", t("If I’m *off sick*, does anyone *know this is on hold*?", "Si *estoy de baja*, ¿alguien sabe que *esto está retenido*?")),
        },
        {
          label: t("People", "Personas"), title: t("Know who can run which machine.", "Sabe quién puede usar cada máquina."),
          description: t("Skills, expiry dates and shifts in the same place, so planning doesn’t rely on memory.", "Competencias, caducidades y turnos en el mismo sitio, para no planificar de memoria."),
          illustration: scene(
            ["Anna", t("Friday planning", "planificación del viernes"), "workflow"],
            [t("Night shift, line 3", "Noche, línea 3"), [t("Trained", "Formados"), "3", "success"], [t("Needed", "Necesarios"), "2", "info"], [t("Expires in May", "Caduca en mayo"), "Zoe", "attention"]],
            [t("Covered, with one to book", "Cubierto, con una por reservar"), t("Not an emergency any more.", "Ya no es una urgencia."), "success"],
            "sarah", t("John’s *off next week*. *Who else* can run line 3?", "John *no está la semana que viene*. *¿Quién más* lleva la línea 3?")),
        },
      ],
    },
    start: {
      title: t("One process. One team. One quarter.", "Un proceso. Un equipo. Un trimestre."),
      description: t("You don’t have to replace the ERP or stop the line. Pick one job and see if it gets easier.", "No tienes que cambiar el ERP ni parar la línea. Elige una tarea y comprueba si se hace más fácil."),
      image: { src: "/images/manufacturing-traveller.webp", alt: t("Printed job sheet held beside a machine", "Hoja de ruta impresa junto a una máquina") },
      items: [
        { icon: Footprints, title: t("Walk the floor with us", "Recorre la planta con nosotros"), description: t("In person or by video.", "En persona o por vídeo.") },
        { icon: Factory, title: t("Choose the slow spot", "Elige el punto lento"), description: t("Where do jobs wait?", "¿Dónde esperan los trabajos?") },
        { icon: Users, title: t("Ask the operators", "Pregunta a los operarios"), description: t("They know what won’t work.", "Saben lo que no va a funcionar.") },
        { icon: CalendarCheck, title: t("Set an end date", "Pon una fecha de fin"), description: t("Then decide whether to go on.", "Y decide si continúas.") },
      ],
    },
    fit: {
      title: t("For manufacturers that have outgrown the spreadsheet.", "Para fábricas a las que Excel se les queda corto."),
      description: t("Big enough for things to get lost. Too busy for a two-year software project.", "Lo bastante grandes para que se pierdan cosas. Demasiado ocupadas para un proyecto de dos años."),
      bullets: [
        t("Machine shops, fabricators, assembly and process plants.", "Talleres de mecanizado, calderería, montaje y plantas de proceso."),
        t("It works beside your accounting system or ERP.", "Funciona junto a tu contabilidad o ERP."),
        t("If another product suits you better, we’ll say so.", "Si otro producto te conviene más, te lo diremos."),
      ],
      image: { src: "/images/demo-matt.webp", alt: t("Production manager on the shop floor", "Responsable de producción en planta") },
    },
    related: {
      title: t("What manufacturers ask for first.", "Lo que las fábricas piden primero."),
      description: t("Each one can run alone.", "Cada una funciona por separado."),
      items: [
        { title: t("Quotes and RFQs", "Ofertas y RFQ"), description: t("Draft quotes from the emails you receive.", "Borradores a partir de los correos que recibes."), path: "/solutions/quotes-rfqs" },
        { title: t("Production tracking", "Sistema MES y trazabilidad"), description: t("Follow every job and every unit.", "Sigue cada trabajo y cada unidad."), path: "/solutions/production-tracking" },
        { title: t("Non-conformance reports", "No conformidades"), description: t("Record defects and check the fix.", "Registra defectos y comprueba la solución."), path: "/solutions/quality-management" },
      ],
    },
    faq: [
      { question: t("What software does an SME manufacturer need?", "¿Qué software necesita una pyme industrial?"), answer: t("Usually less than people sell you. You need to know what was promised, where each job is, whether it passed inspection and what to buy. Start with whichever of those costs you most today.", "Normalmente, menos del que te venden. Necesitas saber qué has prometido, dónde está cada trabajo, si ha pasado la inspección y qué comprar. Empieza por lo que más te cuesta hoy.") },
      { question: t("Is this an ERP or an MES?", "¿Es un ERP o un MES?"), answer: t("It covers parts of both. Most customers keep their accounting or ERP and use this for the work around it.", "Cubre partes de los dos. Lo normal es mantener la contabilidad o el ERP y usar esto para el trabajo que hay alrededor.") },
      { question: t("Will operators use it?", "¿Lo usarán los operarios?"), answer: t("If it’s quicker than the paper. That’s why the pilot is with the people on the line, not with the office.", "Si es más rápido que el papel, sí. Por eso el piloto se hace con la gente de la línea, no con la oficina.") },
      { question: t("Do we need to stop production to start?", "¿Hay que parar la producción?"), answer: t("No. We start beside what you do today and only switch off the paper when the team is happy.", "No. Empezamos en paralelo y solo quitamos el papel cuando el equipo está conforme.") },
    ],
  };
}
