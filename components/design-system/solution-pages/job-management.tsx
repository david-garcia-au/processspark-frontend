import type { CSSProperties } from "react";
import { CalendarRange, FolderPlus, ListChecks, MapPinned } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

const contract = (lang: Locale) => (lang === "es" ? "85.000 €" : "A$85,000");

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const rows = [
    [t("Quote", "Oferta"), t(`Accepted, ${contract(lang)}`, `Aceptada, ${contract(lang)}`)],
    [t("People", "Personas"), t("Marcus and Noah, 6 to 24 April", "Marcus y Noah, del 6 al 24 de abril")],
    [t("Purchases", "Compras"), t("2 ordered, 1 to approve", "2 pedidas, 1 por aprobar")],
    [t("Safety", "Seguridad"), t("Method statement signed", "Procedimiento firmado")],
    [t("Invoiced", "Facturado"), t("Deposit sent", "Anticipo enviado")],
  ];
  return (
    <div className="sv-folder">
      <p className="sv-folder-tab">{t("Everything about the job", "Todo sobre el trabajo")}</p>
      <div>
        <p className="sv-folder-title"><strong>{t("Westline conveyor upgrade", "Mejora de la cinta de Westline")}</strong><span>Eastern Creek DC</span></p>
        <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <p className="sv-owner"><Portrait name="sarah" />{t("Sarah runs it from here.", "Sarah lo gestiona desde aquí.")}</p>
      </div>
    </div>
  );
}

type Block = { from: number; to: number; label: string; kind: "a" | "b" | "leave" | "gap" };
function WeekPlan({ lang }: VisualProps) {
  const t = translator(lang);
  const days = [t("Mon", "Lun"), t("Tue", "Mar"), t("Wed", "Mié"), t("Thu", "Jue"), t("Fri", "Vie")];
  const rows: { name: string; blocks: Block[] }[] = [
    { name: "Marcus", blocks: [{ from: 1, to: 4, label: "Harbour Water", kind: "a" }, { from: 4, to: 6, label: t("On leave", "Vacaciones"), kind: "leave" }] },
    { name: "Noah", blocks: [{ from: 1, to: 6, label: "Westline", kind: "b" }] },
    { name: "Liam", blocks: [{ from: 1, to: 3, label: "Westline", kind: "b" }, { from: 5, to: 6, label: "Harbour Water", kind: "a" }] },
    { name: t("Nobody yet", "Sin asignar"), blocks: [{ from: 4, to: 5, label: "Harbour Water", kind: "gap" }] },
  ];
  return (
    <Exhibit
      title={t("Thursday has no technician. You found out on Monday.", "El jueves no hay técnico. Lo sabes desde el lunes.")}
      description={t("Plan the people each job needs, day by day. Leave shows in the plan, and days without anyone are listed before the customer notices.", "Planifica las personas que necesita cada trabajo, día a día. Las vacaciones aparecen en el plan, y los días sin nadie se ven antes de que lo note el cliente.")}
    >
      <div className="sv-sheet sv-scroll" tabIndex={0} role="region" aria-label={t("Week plan", "Plan semanal")}>
        <div className="sv-plan">
          <p className="sv-plan-days" aria-hidden="true"><span />{days.map((day) => <span key={day}>{day}</span>)}</p>
          {rows.map((row) => (
            <div key={row.name} className="sv-plan-row" data-gap={row.blocks[0].kind === "gap"}>
              <strong>{row.name}</strong>
              {row.blocks.map((block) => (
                <span key={block.label} data-kind={block.kind} style={{ "--from": block.from, "--to": block.to } as CSSProperties}>
                  {block.label}<span className="sv-sr">, {days[block.from - 1]}{block.to - block.from > 1 ? ` ${t("to", "a")} ${days[block.to - 2]}` : ""}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="sv-owner sv-after"><Portrait name="matt" />{t("Liam is free on Thursday and has the training. Sarah assigns him.", "Liam está libre el jueves y tiene la formación. Sarah se lo asigna.")}</p>
    </Exhibit>
  );
}

export function jobManagement(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/job-management",
    seo: {
      title: t("Job Management Software", "Gestión de proyectos para pymes"),
      description: t(
        "Job management software for installers, contractors and service teams. Plan people day by day and keep quotes, purchases, safety records and invoices together.",
        "Software de gestión de proyectos para instaladores y equipos de servicio. Planifica a las personas y reúne ofertas, compras, seguridad y facturas."),
    },
    hero: {
      title: t("One place for the whole job, from quote to final invoice.", "Todo el trabajo en un lugar, de la oferta a la última factura."),
      description: t(
        "Job management software for teams that install, build and maintain. See who is going, what has been bought and what is left to invoice.",
        "Un software de gestión de proyectos para equipos que instalan, montan y mantienen. Mira quién va, qué se ha comprado y qué falta por facturar."),
      visual: Hero,
    },
    exhibit: WeekPlan,
    demo: {
      title: t("See how a won deal becomes a job.", "Mira cómo una venta se convierte en un trabajo."),
      description: t("Sarah picks up the accepted quote and starts the project.", "Sarah recoge la oferta aceptada y pone en marcha el proyecto."),
    },
    statement: {
      title: t("Your team knows how to do the work.", "Tu equipo sabe hacer el trabajo."),
      accent: t("Make sure they know where and when.", "Asegúrate de que sepa dónde y cuándo."),
    },
    tabs: {
      title: t("Fewer calls to ask what’s happening.", "Menos llamadas para preguntar cómo va."),
      description: t("The office and the site look at the same job.", "La oficina y la obra miran el mismo trabajo."),
      items: [
        {
          label: t("Send the right person", "Enviar a quien toca"), title: t("Match the task to someone trained for it.", "Asigna la tarea a quien tiene la formación."),
          description: t("A task can require a skill. If the person assigned doesn’t hold it, you see it on the plan and they can’t mark the task done.", "Una tarea puede exigir una competencia. Si la persona asignada no la tiene, lo ves en el plan y no puede marcarla como hecha."),
          illustration: scene(
            [t("Weekly task", "Tarea semanal"), t("Check door torque", "Comprobar el par de la puerta"), "workflow"],
            [t("Who can do it?", "¿Quién puede hacerla?"), ["Marcus", t("Trained", "Formado"), "success"], ["Noah", t("Trained", "Formado"), "success"], ["Dylan", t("Not yet", "Todavía no"), "attention"]],
            [t("Reassign Dylan’s day", "Reasigna el día de Dylan"), t("Two trained people are free.", "Hay dos personas formadas libres."), "attention"],
            "sarah", t("The door seal won’t hold unless every bolt is at the *right torque*.", "La junta de la puerta no aguanta si cada perno no lleva *el par correcto*.")),
        },
        {
          label: t("Repeat the routine", "Repetir la rutina"), title: t("Plan maintenance once and let it come back.", "Planifica el mantenimiento una vez y que se repita."),
          description: t("Set how often a task is due and it lands on the days already planned. AI can draft the checklist from the equipment manual for you to edit.", "Indica cada cuánto toca una tarea y se coloca en los días ya planificados. La IA puede redactar la lista de control a partir del manual para que la corrijas."),
          illustration: scene(
            [t("Equipment manual", "Manual del equipo"), t("Boiler B2", "Caldera B2"), "document"],
            [t("Draft checklist", "Lista en borrador"), [t("Clean the plate", "Limpiar la placa"), t("Monthly", "Mensual"), "info"], [t("Check door torque", "Par de la puerta"), t("Weekly", "Semanal"), "info"], [t("Inspect the seal", "Revisar la junta"), t("Monthly", "Mensual"), "info"]],
            [t("Sarah edits, then saves", "Sarah la corrige y guarda"), t("Placed on the next 12 months.", "Programada para 12 meses."), "neutral"],
            "sarah", t("Clean the plate *every month*. Check the door torque *every week*.", "Limpiar la placa *cada mes*. Comprobar el par de la puerta *cada semana*.")),
        },
        {
          label: t("See the money", "Ver el dinero"), title: t("Know what is left to invoice.", "Sabrás qué falta por facturar."),
          description: t("The contract value, the invoices sent and the payments received sit together on the job, along with the supplier invoices charged to it.", "El valor del contrato, las facturas enviadas y los cobros están juntos en el trabajo, con las facturas de proveedor asociadas."),
          illustration: scene(
            [t("Westline", "Westline"), t(`Contract ${contract(lang)}`, `Contrato ${contract(lang)}`), "document"],
            [t("Billing", "Facturación"), [t("Invoiced", "Facturado"), lang === "es" ? "34.000 €" : "A$34,000", "info"], [t("Paid", "Cobrado"), lang === "es" ? "34.000 €" : "A$34,000", "success"], [t("Left to invoice", "Por facturar"), lang === "es" ? "51.000 €" : "A$51,000", "attention"]],
            [t("Next invoice on delivery", "Próxima factura a la entrega"), t("Sarah can see it’s due.", "Sarah ve que toca emitirla."), "neutral"],
            "sarah", t("40% on order, *60% on delivery*.", "40 % con el pedido, *60 % a la entrega*.")),
        },
        {
          label: t("Trust the tools", "Fiarse de las herramientas"), title: t("Know if the gauge was still in date.", "Comprueba si el manómetro estaba al día."),
          description: t("Keep a register of tools and equipment with their calibration dates and certificates. The next due date is worked out for you.", "Lleva un registro de herramientas y equipos con sus calibraciones y certificados. La próxima fecha se calcula sola."),
          illustration: scene(
            [t("Customer", "Cliente"), t("after a site audit", "tras una auditoría"), "mail"],
            [t("Torque wrench TW-03", "Llave dinamométrica TW-03"), [t("Last done", "Última"), t("12 January", "12 de enero"), "info"], [t("Result", "Resultado"), t("Pass", "Correcta"), "success"], [t("Next due", "Próxima"), t("12 July", "12 de julio"), "info"]],
            [t("Safe to use", "Lista para usar"), t("The certificate is on file.", "El certificado está guardado."), "success"],
            "john", t("Was the wrench *in date* when you tightened *those bolts*?", "¿La llave estaba *al día* cuando apretaste *esos pernos*?")),
        },
      ],
    },
    start: {
      title: t("Start with the job that worries you.", "Empieza por el trabajo que te preocupa."),
      description: t("Set up one live job, plan two weeks and see what comes to light.", "Crea un trabajo en marcha, planifica dos semanas y mira qué sale a la luz."),
      image: { src: "/images/demo-anna.webp", alt: t("Operations manager at her desk overlooking the factory", "Directora de operaciones en su mesa con vistas a la fábrica") },
      items: [
        { icon: FolderPlus, title: t("Create the job", "Crea el trabajo"), description: t("Link the quote the customer accepted.", "Vincula la oferta aceptada.") },
        { icon: MapPinned, title: t("Add the sites", "Añade los lugares"), description: t("With parking and access notes.", "Con notas de acceso y aparcamiento.") },
        { icon: CalendarRange, title: t("Plan the days", "Planifica los días"), description: t("How many people, and who.", "Cuántas personas y quiénes.") },
        { icon: ListChecks, title: t("Share the tasks", "Reparte las tareas"), description: t("Each person sees only their own.", "Cada persona ve solo las suyas.") },
      ],
    },
    fit: {
      title: t("For work that happens somewhere else.", "Para trabajos que se hacen fuera de la oficina."),
      description: t("Built for installers, maintenance contractors and industrial service companies with several jobs running at once.", "Pensado para instaladores, empresas de mantenimiento y servicios industriales con varios trabajos a la vez."),
      bullets: [
        t("Split a large contract into smaller jobs.", "Divide un contrato grande en trabajos más pequeños."),
        t("Public holidays follow the location of each site.", "Los festivos dependen de la ubicación de cada obra."),
        t("It plans people and days. It isn’t a critical-path tool for large construction schedules.", "Planifica personas y días. No es una herramienta de ruta crítica para grandes obras."),
      ],
      image: { src: "/images/boiler-room.webp", alt: t("Technician recording readings in a boiler room", "Técnico anotando lecturas en una sala de calderas") },
    },
    related: {
      title: t("The rest of the job file.", "El resto del expediente."),
      description: t("Each of these keeps its own records and shares them with the job.", "Cada una guarda sus registros y los comparte con el trabajo."),
      items: [
        { title: t("Purchase orders", "Pedidos de compra"), description: t("Buy for the job and see the cost against it.", "Compra para el trabajo y asocia el coste."), path: "/solutions/purchasing" },
        { title: t("Time and attendance", "Control horario"), description: t("Compare the hours planned with the hours worked.", "Compara las horas previstas con las trabajadas."), path: "/solutions/time-attendance" },
        { title: t("Health and safety", "Seguridad laboral"), description: t("Keep hazards and signatures with the site.", "Guarda los avisos y las firmas con la obra."), path: "/solutions/health-safety" },
      ],
    },
    faq: [
      { question: t("What is job management software?", "¿Para qué sirve un software de gestión de proyectos?"), answer: t("It keeps the plan, people, purchases, documents and invoices for a job in one place, so the office and the site work from the same information.", "Reúne en un solo lugar el plan, las personas, las compras, los documentos y las facturas de cada trabajo, para que la oficina y la obra usen la misma información.") },
      { question: t("What do people on site see?", "¿Qué ve la gente en obra?"), answer: t("Their own days, the site details and the tasks for today with a checklist. They don’t need to see contract values or other jobs.", "Sus días, los datos de la obra y las tareas de hoy con su lista de control. No necesitan ver importes ni otros trabajos.") },
      { question: t("Can we plan subcontractors too?", "¿Podemos planificar también a subcontratistas?"), answer: t("Yes. Add them as people and assign them to days in the same way. Their training can be checked as well.", "Sí. Añádelos como personas y asígnales días igual que al resto. También se puede comprobar su formación.") },
      { question: t("What happens when someone goes on leave?", "¿Qué pasa cuando alguien se va de vacaciones?"), answer: t("Their leave appears in the plan, and you are warned if you assign them to a day they are away.", "Sus vacaciones aparecen en el plan y recibes un aviso si la asignas a un día en que no está.") },
    ],
  };
}
