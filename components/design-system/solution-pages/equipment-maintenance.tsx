import { ClipboardList, History, QrCode, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait, type PortraitName } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Grace", t("emergency call, 6:50 am", "llamada urgente, 6:50"), "workflow"],
    [t("Boiler 2, St Mary’s School", "Caldera 2, colegio Santa María"),
      [t("Last visit", "Última visita"), t("8 weeks ago", "Hace 8 semanas"), "info"],
      [t("Closest technician", "Técnico más cercano"), t("Liam, 12 min", "Liam, 12 min"), "success"],
      [t("Likely part", "Pieza probable"), t("In his van", "En su furgoneta"), "success"]],
    [t("Warm by the first bell", "Calor antes de la primera clase"), t("Liam read the history on the way in.", "Liam leyó el historial antes de entrar."), "success"],
    "marta", t("*No heating*, and *400 children* arrive at half past eight.", "*Sin calefacción* y *400 niños* llegan a las ocho y media."))} />;
}

function OneChiller({ lang }: VisualProps) {
  const t = translator(lang);
  const visits: [string, PortraitName, string, string][] = [
    [t("12 March", "12 de marzo"), "john", "John", t("“Reset the high-pressure trip. Running.”", "«Rearmado el disparo de alta. En marcha.»")],
    [t("30 April", "30 de abril"), "matt", "Liam", t("“High-pressure trip. Reset, cleaned filter.”", "«Disparo de alta. Rearmado, filtro limpio.»")],
    [t("9 June", "9 de junio"), "zoe", "Zoe", t("“Tripped again. Reset it.”", "«Ha vuelto a disparar. Rearmado.»")],
  ];
  return (
    <Exhibit
      title={t("Three technicians fixed the same chiller. Nobody knew.", "Tres técnicos arreglaron la misma enfriadora. Nadie lo sabía.")}
      description={t("Each visit looked like a small job. Side by side, they are one fault that was never repaired.", "Cada visita parecía poca cosa. Juntas, son una avería que nunca se reparó.")}
    >
      <div className="cp-visits">
        <ol>{visits.map(([when, face, name, note]) => <li key={when}><p className="sv-owner"><Portrait name={face} />{name}<time>{when}</time></p><q>{note.slice(1, -1)}</q></li>)}</ol>
        <div className="cp-cause">
          <p>{t("Fourth visit, with the history", "Cuarta visita, con el historial")}</p>
          <strong>{t("The condenser fan is failing.", "El ventilador del condensador está fallando.")}</strong>
          <p>{t("John saw three resets in three months and looked behind the panel.", "John vio tres rearmes en tres meses y miró detrás del panel.")}</p>
        </div>
      </div>
    </Exhibit>
  );
}

export function equipmentMaintenance(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/industries/equipment-maintenance",
    hero: {
      title: t("Send the technician with the whole story.", "Envía al técnico con toda la historia."),
      description: t(
        "Equipment maintenance software for service companies. Job sheets, checklists and the history of every machine, on the technician’s phone.",
        "Software de mantenimiento de equipos para empresas de servicio. Partes, revisiones e historial de cada máquina en el móvil del técnico."),
      visual: Hero,
    },
    exhibit: OneChiller,
    statement: {
      title: t("The second visit is the expensive one.", "La segunda visita es la cara."),
      accent: t("Most of them start with a missing note.", "Muchas empiezan por una nota que faltaba."),
    },
    tabs: {
      title: t("From the phone call to the paid invoice.", "De la llamada a la factura cobrada."),
      description: t("The same job, passed along without anyone typing it again.", "El mismo trabajo, de mano en mano, sin volver a escribirlo."),
      items: [
        {
          label: t("Dispatch", "Asignar"), title: t("Send whoever can fix it, not whoever is free.", "Envía a quien puede arreglarlo, no a quien está libre."),
          description: t("Skill, distance and today’s jobs in one view. Grace decides and the technician gets everything he needs.", "Competencia, distancia y trabajos del día en una vista. Grace decide y el técnico recibe todo."),
          illustration: scene(
            ["Grace", t("dispatch", "coordinación"), "workflow"],
            [t("Who can go?", "¿Quién puede ir?"), ["Liam", t("Certified, 12 min", "Certificado, 12 min"), "success"], ["John", t("Certified, 50 min", "Certificado, 50 min"), "info"], ["Tom", t("Not certified for gas", "Sin carné de gas"), "attention"]],
            [t("Grace sends Liam", "Grace envía a Liam"), t("Tom takes his next job.", "Tom hace el siguiente."), "success"],
            "marta", t("Who’s *near the school* and *certified for gas*?", "¿Quién está *cerca del colegio* y tiene *carné de gas*?")),
        },
        {
          label: t("Prevent", "Prevenir"), title: t("Do the service before the breakdown does it for you.", "Haz la revisión antes de que la avería decida por ti."),
          description: t("Preventive maintenance checklists for each type of machine, with due dates your customers can see coming.", "Mantenimiento preventivo con una lista para cada tipo de máquina y fechas que tu cliente ve venir."),
          illustration: scene(
            ["Sarah", t("planning October", "planificando octubre"), "document"],
            [t("Services due", "Revisiones pendientes"), [t("Booked", "Reservadas"), "31", "success"], [t("Waiting for the customer", "Esperando al cliente"), "6", "attention"], [t("Overdue", "Vencidas"), "2", "attention"]],
            [t("Eight calls to make", "Ocho llamadas"), t("Not a spreadsheet to update.", "Y ninguna hoja que actualizar."), "attention"],
            "sarah", t("Which contracts are *due a service* that *we haven’t booked*?", "¿Qué contratos tienen *revisión pendiente* y *sin reservar*?")),
        },
        {
          label: t("Get paid", "Cobrar"), title: t("Invoice the job on the day it’s done.", "Factura el trabajo el mismo día."),
          description: t("Times, parts, photos and the customer’s signature are already on the job sheet.", "Las horas, las piezas, las fotos y la firma ya están en el parte."),
          illustration: scene(
            ["Priya", t("office", "oficina"), "document"],
            [t("Job 2314", "Parte 2314"), [t("Time on site", "Tiempo en el centro"), "1 h 40", "success"], [t("Parts", "Piezas"), "1", "success"], [t("Signature", "Firma"), t("Received", "Recibida"), "success"]],
            [t("Invoice sent at 4:10 pm", "Factura enviada a las 16:10"), t("The van isn’t back yet.", "La furgoneta aún no ha vuelto."), "success"],
            "marta", t("I’m *still missing* two job sheets *from last month*.", "*Aún me faltan* dos partes *del mes pasado*.")),
        },
      ],
    },
    start: {
      title: t("Start with one type of machine.", "Empieza por un tipo de máquina."),
      description: t("Boilers, lifts, compressors, refrigeration. Choose the one that brings most repeat visits.", "Calderas, ascensores, compresores, frío. Elige el que más visitas repetidas trae."),
      image: { src: "/images/boiler-room.webp", alt: t("Technician working in a plant room", "Técnico en una sala de máquinas") },
      items: [
        { icon: QrCode, title: t("Label the machines", "Etiqueta las máquinas"), description: t("One scan opens the history.", "Un escaneo abre el historial.") },
        { icon: History, title: t("Bring a year of jobs", "Trae un año de partes"), description: t("Even if they’re on paper.", "Aunque estén en papel.") },
        { icon: ClipboardList, title: t("Agree one checklist", "Acuerda una lista"), description: t("What must be checked every time.", "Lo que se revisa siempre.") },
        { icon: Users, title: t("Choose three technicians", "Elige a tres técnicos"), description: t("Including the sceptical one.", "Incluye al más escéptico.") },
      ],
    },
    fit: {
      title: t("For service companies with vans on the road.", "Para empresas de servicio con furgonetas en la calle."),
      description: t("HVAC, lifts, refrigeration, pumps and industrial equipment, or a maintenance team inside a plant.", "Climatización, ascensores, frío, bombas y equipos industriales, o el equipo de mantenimiento de una planta."),
      bullets: [
        t("Technicians use the phone they already have.", "Los técnicos usan el móvil que ya tienen."),
        t("Machine history belongs to the machine, not to whoever visited.", "El historial es de la máquina, no de quien la visitó."),
        t("Working with no signal needs a test at your sites first.", "El uso sin cobertura debe probarse antes en tus centros."),
      ],
      image: { src: "/images/demo-john.webp", alt: t("Maintenance technician at work", "Técnico de mantenimiento trabajando") },
    },
    related: {
      title: t("What service teams use most.", "Lo que más usan los equipos de servicio."),
      description: t("Choose one and leave the rest for later.", "Elige una y deja el resto para después."),
      items: [
        { title: t("Job management", "Partes de trabajo"), description: t("Work orders, times, parts and signatures.", "Órdenes, horas, piezas y firmas."), path: "/solutions/job-management" },
        { title: t("AI knowledge base", "Base de conocimiento con IA"), description: t("Fault codes answered from your own manuals.", "Códigos de fallo con tus propios manuales."), path: "/solutions/talk-to-your-documents" },
        { title: t("Machine monitoring", "Monitorización de máquinas"), description: t("Know before the customer calls.", "Entérate antes de que llame el cliente."), path: "/solutions/sensors-iot" },
      ],
    },
    faq: [
      { question: t("What is equipment maintenance software?", "¿Qué es un software de mantenimiento?"), answer: t("It keeps a history for each machine and plans the visits it needs. Technicians record what they did on a phone, and the office can invoice from it.", "Guarda el historial de cada máquina y planifica sus visitas. Los técnicos registran lo que hacen en el móvil y la oficina factura con esos datos. También se conoce como GMAO.") },
      { question: t("What goes on a preventive maintenance checklist?", "¿Qué incluye un plan de mantenimiento preventivo?"), answer: t("The checks the maker asks for, plus what your own history says goes wrong. Each line should have a clear pass or fail and room for a reading or a photo.", "Las comprobaciones del fabricante y lo que tu historial dice que suele fallar. Cada línea debe tener un «correcto» o «no correcto» claro y sitio para una lectura o una foto.") },
      { question: t("Can customers sign on the phone?", "¿El cliente puede firmar en el móvil?"), answer: t("Yes. The signature is saved with the job, along with the photos and parts used.", "Sí. La firma se guarda con el parte, junto con las fotos y las piezas usadas.") },
      { question: t("Does it work for a plant’s own maintenance team?", "¿Sirve para el mantenimiento interno de una planta?"), answer: t("Yes. The machine history and checklists are the same. You just won’t need the invoice.", "Sí. El historial y las revisiones son iguales. Solo te sobrará la factura.") },
    ],
  };
}
