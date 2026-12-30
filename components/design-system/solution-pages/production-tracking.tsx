import { Boxes, ClipboardList, ScanLine, Tablet } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

/** Unit 42 and its people come from the shop-floor demo in lib/flow-demo.ts. */
const UNIT = "PS100-0042";
const BATCH = "FK-2207";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const steps: { name: string; detail: string; state: "done" | "held" | "next" }[] = [
    { name: t("Prepare frame", "Preparar bastidor"), detail: t("Done by Zoe", "Hecho por Zoe"), state: "done" },
    { name: t("Fit motor", "Montar motor"), detail: t("25 Nm. The limit is 22.", "25 Nm. El límite es 22."), state: "held" },
    { name: t("Pressure test", "Prueba de presión"), detail: t("Waiting", "En espera"), state: "next" },
  ];
  return (
    <div className="sv-unit">
      <div className="sv-unit-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/industrial-pump.webp" alt={t("Blue industrial pump and motor on a steel base", "Bomba industrial azul con motor sobre una base de acero")} width={1536} height={1024} />
        <span className="sv-plate">{UNIT}</span>
      </div>
      <ol>
        {steps.map((step) => (
          <li key={step.name} data-state={step.state}><strong>{step.name}</strong><span>{step.detail}</span></li>
        ))}
      </ol>
      <p className="sv-owner"><Portrait name="matt" />{t("On hold. Ben decides: rework, scrap or accept.", "Retenida. Ben decide: repasar, desechar o aceptar.")}</p>
    </div>
  );
}

const jobs = [
  { customer: "Harbour Water", units: [38, 39, 40, 41, 42, 43] },
  { customer: "Westline Logistics", units: [49, 50, 51] },
];

function BatchTrace({ lang }: VisualProps) {
  const t = translator(lang);
  return (
    <Exhibit
      title={t("A supplier flags one batch. You know which nine units have it.", "Un proveedor avisa de un lote. Sabes qué nueve unidades lo llevan.")}
      description={t("Scan parts as they are fitted and the record builds itself. Search a batch to find every unit it went into, or a unit to see everything inside it.", "Escanea las piezas al montarlas y el registro se crea solo. Busca un lote para ver en qué unidades está, o una unidad para ver todo lo que lleva.")}
    >
      <div className="sv-trace">
        <div className="sv-trace-batch">
          <p>{t("Fastener kit", "Kit de tornillería")}</p>
          <p className="sv-big">{BATCH}</p>
          <p>{t("The supplier says some bolts may be under strength.", "El proveedor avisa de que algunos pernos podrían no cumplir la resistencia.")}</p>
        </div>
        <div className="sv-trace-jobs">
          {jobs.map((job) => (
            <div key={job.customer}>
              <p><strong>{job.customer}</strong>{t(`${job.units.length} units`, `${job.units.length} unidades`)}</p>
              <ul>
                {job.units.map((n) => <li key={n} className="sv-plate" data-open={n === 42}>{`PS100-00${n}`}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="sv-trace-record">
          <p className="sv-plate" data-open="true">{UNIT}</p>
          <dl>
            <div><dt>{t("Motor", "Motor")}</dt><dd>MOT-8841</dd></div>
            <div><dt>{t("Frame", "Bastidor")}</dt><dd>FRM-1190</dd></div>
            <div data-flagged="true"><dt>{t("Fastener kit", "Kit de tornillería")}</dt><dd>{BATCH}</dd></div>
            <div><dt>{t("Torque after rework", "Par tras el repaso")}</dt><dd>22 Nm</dd></div>
          </dl>
          <p className="sv-owner"><Portrait name="zoe" />{t("Built by Zoe Ferrari", "Montada por Zoe Ferrari")}</p>
        </div>
      </div>
    </Exhibit>
  );
}

export function productionTracking(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/production-tracking",
    seo: {
      title: t("Production Tracking Software", "Sistema MES para pymes industriales"),
      description: t(
        "Production tracking and traceability software for small manufacturers. See where every unit is, what went into it, who built it and which checks it passed.",
        "Sistema MES para pymes: controla cada orden de fabricación y la trazabilidad de cada unidad, con sus piezas, sus controles y la persona que la montó."),
    },
    hero: {
      title: t("Know where every unit is, and what went into it.", "Sabes dónde está cada unidad y qué lleva dentro."),
      description: t(
        "Production tracking software for small manufacturers. Your team scans units and parts at the bench, and faults stop there instead of reaching the customer.",
        "Un sistema MES para pymes industriales. Tu equipo escanea unidades y piezas en el puesto, y los fallos se quedan ahí en lugar de llegar al cliente."),
      visual: Hero,
    },
    exhibit: BatchTrace,
    demo: {
      title: t("Build unit 42 with Zoe.", "Monta la unidad 42 con Zoe."),
      description: t("Scan the motor, record the torque and see what happens when the reading is too high.", "Escanea el motor, registra el par y mira qué ocurre cuando la lectura es demasiado alta."),
    },
    statement: {
      title: t("Your operators know the job.", "Tus operarios conocen el trabajo."),
      accent: t("Give them a screen that keeps up.", "Dales una pantalla que lo ponga fácil."),
    },
    tabs: {
      title: t("From customer order to finished unit.", "Del pedido del cliente a la unidad terminada."),
      description: t("One record follows the work, so nobody walks the floor to find out what is late.", "Un único registro acompaña al trabajo, y nadie recorre el taller para saber qué va con retraso."),
      items: [
        {
          label: t("Plan the job", "Planificar"), title: t("Find out what’s missing before you start.", "Descubre qué falta antes de empezar."),
          description: t("Create jobs from an accepted order. The kitting list shows what is needed and what is in stock, and your team can request the rest.", "Crea órdenes a partir de un pedido aceptado. La lista de piezas muestra qué hace falta y qué hay en stock, y tu equipo puede pedir el resto."),
          illustration: scene(
            ["Harbour Water", t("customer order", "pedido de cliente"), "document"],
            [t("Parts for 6 pump skids", "Piezas para 6 equipos"), [t("Frame", "Bastidor"), t("6 in stock", "6 en stock"), "success"], [t("Motor", "Motor"), t("6 in stock", "6 en stock"), "success"], [t("Pump seals", "Juntas"), t("0 in stock", "0 en stock"), "attention"]],
            [t("Pump seals requested", "Juntas solicitadas"), t("Before the job is released.", "Antes de lanzar la orden."), "attention"],
            "matt", t("Please supply *6 pump skids*. We need them on site by *30\u00a0April*.", "Necesitamos *6 equipos de bombeo* en planta antes del *30 de abril*.")),
        },
        {
          label: t("Build it", "Montar"), title: t("Show each operator the next step.", "Muestra a cada operario el siguiente paso."),
          description: t("Operators sign in with a PIN and scan the unit. The screen shows the instructions, the parts to fit and the checks to record. Nothing else.", "El operario entra con un PIN y escanea la unidad. La pantalla muestra las instrucciones, las piezas y los controles. Nada más."),
          illustration: scene(
            [t("Assembly bench 1", "Banco de montaje 1"), UNIT, "workflow"],
            [t("Fit motor", "Montar motor"), [t("Scan the motor", "Escanear el motor"), "MOT-8841", "success"], [t("Torque", "Par"), t("Limit 22 Nm", "Límite 22 Nm"), "info"], [t("Training", "Formación"), t("Level 3 held", "Nivel 3 vigente"), "success"]],
            [t("Zoe is cleared for this step", "Zoe puede hacer este paso"), t("Her training is up to date.", "Su formación está al día."), "success"],
            "zoe", t("*Fit the motor* to the frame. Tighten the four M12 bolts to *22 Nm*.", "*Monta el motor* en el bastidor. Aprieta los cuatro pernos M12 a *22 Nm*.")),
        },
        {
          label: t("Stop faults", "Frenar fallos"), title: t("Catch a bad reading at the bench.", "Detecta una mala lectura en el puesto."),
          description: t("Set the limits for each check. A reading outside them holds the unit until a supervisor decides, and the reason stays on its record.", "Fija los límites de cada control. Una lectura fuera de rango retiene la unidad hasta que decide un responsable, y el motivo queda registrado."),
          illustration: scene(
            [UNIT, t("Torque check", "Control de par"), "document"],
            [t("Reading", "Lectura"), [t("Measured", "Medido"), "25 Nm", "attention"], [t("Limit", "Límite"), "22 Nm", "info"], [t("Decision", "Decisión"), t("Rework", "Repasar"), "info"]],
            [t("Ben sent it back for rework", "Ben la ha enviado a repasar"), t("Retighten and check again.", "Reapretar y volver a comprobar."), "neutral"],
            "matt", t("Reading was *25*. Over the limit on the *first try*.", "La lectura es *25*. Por encima del límite al *primer intento*.")),
        },
        {
          label: t("Learn from it", "Mejorar"), title: t("See which step costs you the most.", "Mira qué paso te cuesta más."),
          description: t("Compare actual job cost with the standard, and see first-pass yield and scrap for each operation.", "Compara el coste real con el estándar y consulta las unidades correctas a la primera y los desechos de cada operación."),
          illustration: scene(
            [t("Last 30 days", "Últimos 30 días"), t("Pump skid PS-100", "Equipo PS-100"), "layers"],
            [t("Right first time", "Bien a la primera"), [t("Prepare frame", "Preparar bastidor"), t("48 of 48", "48 de 48"), "success"], [t("Fit motor", "Montar motor"), t("41 of 48", "41 de 48"), "attention"], [t("Pressure test", "Prueba de presión"), t("47 of 48", "47 de 48"), "success"]],
            [t("Fit motor needs a look", "Conviene revisar el motor"), t("Seven units needed rework.", "Siete unidades se repasaron."), "attention"],
            "matt", t("Which step keeps *sending units back*?", "¿Qué paso nos hace *repetir trabajo*?")),
        },
      ],
    },
    start: {
      title: t("Start with one product and one bench.", "Empieza con un producto y un puesto."),
      description: t("Prove it on a job you already know before you take it across the floor.", "Compruébalo con un trabajo que ya conoces antes de llevarlo a todo el taller."),
      image: { src: "/images/demo-maria.webp", alt: t("Production operator using a tablet beside a rack of machined parts", "Operaria con una tableta junto a un carro de piezas mecanizadas") },
      items: [
        { icon: Boxes, title: t("List the parts", "Define las piezas"), description: t("The parts and steps for one product.", "Las piezas y los pasos de un producto.") },
        { icon: ClipboardList, title: t("Agree the checks", "Acuerda los controles"), description: t("What gets measured, and the limits.", "Qué se mide y con qué límites.") },
        { icon: Tablet, title: t("Set up a screen", "Prepara una pantalla"), description: t("A tablet or laptop with a browser.", "Una tableta o un portátil con navegador.") },
        { icon: ScanLine, title: t("Print the labels", "Imprime las etiquetas"), description: t("A barcode and QR code for each unit.", "Código de barras y QR para cada unidad.") },
      ],
    },
    fit: {
      title: t("Built for assembly and small-batch production.", "Pensado para montaje y series cortas."),
      description: t("A good fit if you build to order, need to prove what went into each unit, and still run jobs on paper or spreadsheets.", "Encaja si fabricas bajo pedido, tienes que demostrar qué lleva cada unidad y aún trabajas con papel u hojas de cálculo."),
      bullets: [
        t("Track by serial number, by batch or by quantity.", "Control por número de serie, por lote o por cantidad."),
        t("Changes to a product start a new revision. Jobs already running keep theirs.", "Cada cambio en un producto crea una revisión. Las órdenes en curso mantienen la suya."),
        t("It doesn’t read your machines or schedule them for you. Your team records the work.", "No lee tus máquinas ni las planifica. Tu equipo registra el trabajo."),
      ],
      image: { src: "/images/manufacturing-traveller.webp", alt: t("Operator filling in a paper job sheet beside a tray of machined parts", "Operario rellenando una hoja de trabajo en papel junto a piezas mecanizadas") },
    },
    related: {
      title: t("What happens around the bench.", "Lo que ocurre alrededor del puesto."),
      description: t("Production tracking works with the records on either side of it.", "El control de producción se conecta con los registros que lo rodean."),
      items: [
        { title: t("Training and skills", "Formación y competencias"), description: t("Only people with the right training can open a step that needs it.", "Solo quien tiene la formación necesaria puede abrir el paso que la exige."), path: "/solutions/training-skills" },
        { title: t("Non-conformance reports", "No conformidades"), description: t("Follow a fault from the first report to a checked fix.", "Sigue un fallo desde el primer aviso hasta comprobar la solución."), path: "/solutions/quality-management" },
        { title: t("Purchase orders", "Pedidos de compra"), description: t("Order the parts a job is missing and inspect them when they arrive.", "Pide las piezas que faltan e inspecciónalas al llegar."), path: "/solutions/purchasing" },
      ],
    },
    faq: [
      { question: t("What is production tracking software?", "¿Qué es un sistema MES?"), answer: t("It records what happens to each job on the shop floor: which step it is at, who did the work, which parts were used and which checks passed. You see progress without asking around.", "Es el software que registra lo que ocurre en planta con cada orden: en qué paso está, quién hizo el trabajo, qué piezas se usaron y qué controles se superaron. Ves el avance sin preguntar.") },
      { question: t("Is this the same as an MES?", "¿Sirve para una empresa pequeña?"), answer: t("It covers the part of a manufacturing execution system that small manufacturers use most: jobs, work instructions, checks and traceability. It doesn’t connect to machines or optimise schedules.", "Sí. Cubre lo que más usan las pymes de un sistema MES: órdenes, instrucciones, controles y trazabilidad. No se conecta a las máquinas ni optimiza la planificación.") },
      { question: t("Do operators need an email address?", "¿Los operarios necesitan un correo electrónico?"), answer: t("No. They choose their name and enter a PIN at the workstation. Every step they record carries their name.", "No. Eligen su nombre y escriben un PIN en el puesto. Cada paso que registran lleva su nombre.") },
      { question: t("Can we keep our ERP?", "¿Podemos mantener nuestro ERP?"), answer: t("Yes. Many teams start by tracking one product alongside the system they already have. We look at how the two should share data before you commit.", "Sí. Puedes empezar controlando un producto junto al sistema que ya tienes. Antes de decidir, vemos cómo deben compartir los datos.") },
    ],
  };
}
