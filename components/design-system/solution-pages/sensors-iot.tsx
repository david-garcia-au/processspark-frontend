import { Bell, Gauge, PlugZap, SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Pump 03", "Bomba 03"), t("2:05 pm", "14:05"), "layers"],
    [t("Outlet pressure", "Presión de salida"),
      [t("Now", "Ahora"), t("4.1 bar", "4,1 bar"), "attention"],
      [t("Normal range", "Rango normal"), t("5.0 to 6.5 bar", "5,0 a 6,5 bar"), "info"],
      [t("Outside for", "Fuera de rango desde hace"), "10 min", "attention"]],
    [t("John is on his way", "John va de camino"), t("The pump is still running.", "La bomba sigue en marcha."), "attention"],
    "john", t("*Pressure is dropping*. It’s been *below normal* for ten minutes.", "*La presión está bajando*. Lleva diez minutos *por debajo de lo normal*."))} />;
}

function PressureTrace({ lang }: VisualProps) {
  const t = translator(lang);
  const points = [62, 58, 64, 60, 57, 63, 61, 66, 62, 65, 70, 76, 84, 96, 108, 116, 122, 119, 70, 62, 60, 63];
  const step = 1000 / (points.length - 1);
  const path = points.map((y, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)} ${y}`).join(" ");
  return (
    <Exhibit
      title={t("It left the range at 1:55. Someone knew at 2:05.", "Salió de rango a las 13:55. A las 14:05 alguien lo sabía.")}
      description={t("You agree the normal range and how long is too long. A short dip is ignored. A steady one reaches a person who can go and look.", "Tú acuerdas el rango normal y cuánto tiempo es demasiado. Una bajada breve se ignora. Una sostenida llega a alguien que puede ir a mirar.")}
    >
      <div className="sv-sheet cp-chart">
        <p className="sv-sheet-title"><strong>{t("Pump 03, outlet pressure", "Bomba 03, presión de salida")}</strong><span>{t("Today", "Hoy")}</span></p>
        <svg viewBox="0 0 1000 150" preserveAspectRatio="none" role="img" aria-label={t("Pressure stays in the normal range until 1:55 pm, falls, and recovers at 2:20 pm on the spare pump", "La presión se mantiene en rango hasta las 13:55, baja y se recupera a las 14:20 con la bomba de reserva")}>
          <rect x="0" y="40" width="1000" height="50" />
          <path d={path} vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="cp-chart-notes">
          <li style={{ left: "60.5%" }}><strong>{t("1:55", "13:55")}</strong>{t("Below normal", "Por debajo")}</li>
          <li style={{ left: "71%" }} data-alert="true"><strong>{t("2:05", "14:05")}</strong>{t("John is told", "Aviso a John")}</li>
          <li style={{ left: "85.3%" }}><strong>{t("2:20", "14:20")}</strong>{t("Spare pump on", "Bomba de reserva")}</li>
        </ol>
        <p className="sv-owner"><Portrait name="john" />{t("John switched to the spare pump. The shift carried on.", "John arrancó la bomba de reserva. El turno siguió.")}</p>
      </div>
    </Exhibit>
  );
}

export function sensorsIot(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/sensors-iot",
    hero: {
      title: t("Hear about it before the machine stops.", "Entérate antes de que se pare la máquina."),
      description: t(
        "Machine monitoring built around your equipment. See your readings in one place and alert the right person when one leaves its normal range.",
        "Monitorización de máquinas a medida de tus equipos. Consulta tus lecturas en un solo lugar y avisa a la persona adecuada cuando algo se sale de lo normal."),
      visual: Hero,
    },
    exhibit: PressureTrace,
    statement: {
      title: t("Your technicians can hear when a pump sounds wrong.", "Tus técnicos notan cuándo una bomba suena mal."),
      accent: t("They can’t stand beside all of them.", "No pueden estar al lado de todas."),
    },
    tabs: {
      title: t("Useful on day one, not in year three.", "Útil desde el primer día, no dentro de tres años."),
      description: t("Begin with a live view and a few sensible alerts.", "Empieza con una vista en directo y unos pocos avisos con sentido."),
      items: [
        {
          label: t("See it", "Ver"), title: t("Stop walking round to read dials.", "Deja de dar vueltas para leer manómetros."),
          description: t("Bring readings from sensors, controllers and meters into one screen. We can often use the signals you already have.", "Reúne en una pantalla las lecturas de sensores, autómatas y contadores. A menudo podemos usar las señales que ya tienes."),
          illustration: scene(
            ["Ben", t("start of shift", "inicio de turno"), "layers"],
            [t("Line 3 right now", "Línea 3 ahora mismo"), [t("Oven", "Horno"), "182 °C", "success"], [t("Compressor", "Compresor"), "7 bar", "success"], [t("Cooling water", "Agua de refrigeración"), "29 °C", "attention"]],
            [t("One thing to look at", "Una cosa que mirar"), t("Ben starts his round there.", "Ben empieza la ronda por ahí."), "attention"],
            "matt", t("I spend *forty minutes* a shift just *reading gauges*.", "Paso *cuarenta minutos* por turno *leyendo indicadores*.")),
        },
        {
          label: t("Get alerted", "Avisar"), title: t("Send fewer alarms. Make each one count.", "Menos alarmas, y que cada una importe."),
          description: t("Choose the range, how long it has to last and who should know. Start-up and cleaning don’t need to wake anyone.", "Elige el rango, cuánto debe durar y quién debe saberlo. El arranque y la limpieza no tienen que despertar a nadie."),
          illustration: scene(
            ["John", t("on call", "de guardia"), "workflow"],
            [t("Alert rule, cold store", "Regla, cámara fría"), [t("Above", "Por encima de"), "5 °C", "info"], [t("For longer than", "Durante más de"), "15 min", "info"], [t("Tell", "Avisar a"), "John", "attention"]],
            [t("Two alerts this month", "Dos avisos este mes"), t("Both were worth getting up for.", "Los dos merecían levantarse."), "success"],
            "john", t("The old system beeped *forty times a night*. We *switched it off*.", "El sistema antiguo pitaba *cuarenta veces por noche*. Lo *apagamos*.")),
        },
        {
          label: t("Look back", "Mirar atrás"), title: t("See what changed before it failed.", "Mira qué cambió antes del fallo."),
          description: t("Readings are kept, so you can compare this week with the week it last went wrong. Once there is enough history, unusual patterns can be flagged too.", "Las lecturas se guardan para comparar esta semana con la del último fallo. Con suficiente historial, también se pueden señalar patrones raros."),
          illustration: scene(
            ["Sarah", t("after the breakdown", "tras la avería"), "document"],
            [t("Compressor C-2", "Compresor C-2"), [t("Vibration, March", "Vibración, marzo"), t("Normal", "Normal"), "success"], [t("April", "Abril"), t("Rising", "Subiendo"), "attention"], [t("2 May", "2 de mayo"), t("Stopped", "Parado"), "attention"]],
            [t("Three weeks of warning", "Tres semanas de aviso"), t("Next time there’s a rule for it.", "La próxima vez habrá una regla."), "neutral"],
            "sarah", t("*Could we have seen this coming?*", "*¿Se veía venir?*")),
        },
      ],
    },
    start: {
      title: t("Start with the machine you can’t afford to lose.", "Empieza por la máquina que no puede fallar."),
      description: t("One machine, a handful of readings and a pilot with an end date.", "Una máquina, unas pocas lecturas y un piloto con fecha de fin."),
      image: { src: "/images/demo-plc.webp", alt: t("Control panel showing a fault on a machine", "Panel de control con un fallo en una máquina") },
      items: [
        { icon: Gauge, title: t("Choose the readings", "Elige las lecturas"), description: t("What does your technician check?", "¿Qué mira tu técnico?") },
        { icon: PlugZap, title: t("Use what’s there", "Usa lo que hay"), description: t("4-20 mA, Modbus, OPC UA or MQTT.", "4-20 mA, Modbus, OPC UA o MQTT.") },
        { icon: SlidersHorizontal, title: t("Agree the range", "Acuerda el rango"), description: t("With the people who run it.", "Con quienes la manejan.") },
        { icon: Bell, title: t("Pick who’s told", "Elige a quién avisar"), description: t("Someone who can go and look.", "Alguien que pueda ir a mirar.") },
      ],
    },
    fit: {
      title: t("For plants that find out when it’s too late.", "Para plantas que se enteran demasiado tarde."),
      description: t("Pumps, compressors, ovens, chillers and cold stores, on your own site or at your customers’.", "Bombas, compresores, hornos, enfriadoras y cámaras frías, en tu planta o en la de tus clientes."),
      bullets: [
        t("Designed for your plant, after we’ve looked at your equipment.", "Diseñado para tu planta, después de ver tus equipos."),
        t("A qualified electrician does the wiring. We agree in writing where our part starts.", "El cableado lo hace un electricista cualificado. Acordamos por escrito dónde empieza nuestra parte."),
        t("It doesn’t control your machines and isn’t a safety system.", "No controla tus máquinas ni es un sistema de seguridad."),
      ],
      image: { src: "/images/industrial-pump.webp", alt: t("Industrial pump and motor", "Bomba industrial con motor") },
    },
    related: {
      title: t("What happens after the alert.", "Qué pasa después del aviso."),
      description: t("A reading only helps if someone acts on it.", "Una lectura solo sirve si alguien actúa."),
      items: [
        { title: t("Equipment maintenance", "Mantenimiento de equipos"), description: t("Send a technician with the history in hand.", "Envía a un técnico con el historial en la mano."), path: "/industries/equipment-maintenance" },
        { title: t("Talk to your data", "Habla con tus datos"), description: t("Ask which machine alerted most this month.", "Pregunta qué máquina avisó más este mes."), path: "/solutions/talk-to-your-data" },
        { title: t("AI knowledge base", "Base de conocimiento con IA"), description: t("Find the page of the manual for the fault.", "Encuentra la página del manual para el fallo."), path: "/solutions/talk-to-your-documents" },
      ],
    },
    faq: [
      { question: t("What is machine monitoring?", "¿Qué es el IoT industrial?"), answer: t("It collects readings such as pressure, temperature or vibration from equipment and shows them in one place. When a reading leaves its normal range, someone is told.", "Es conectar máquinas y sensores para recoger lecturas como presión, temperatura o vibración y verlas en un solo lugar. Si algo se sale de lo normal, se avisa a una persona.") },
      { question: t("Is this an off-the-shelf product?", "¿Es un producto estándar?"), answer: t("No. Your machines, signals and limits are different from anyone else’s, so we design each installation after looking at the equipment. We agree the scope and the price before we start.", "No. Tus máquinas, señales y límites no son los de otra empresa, así que diseñamos cada instalación después de ver los equipos. Acordamos el alcance y el precio antes de empezar.") },
      { question: t("Does it predict breakdowns?", "¿Predice las averías?"), answer: t("Not at first. It starts by telling you when a reading is outside the range you agreed. With enough history, unusual patterns can be flagged, but nobody should promise you a date.", "Al principio no. Empieza avisando cuando una lectura sale del rango acordado. Con suficiente historial puede señalar patrones raros, pero nadie debería prometerte una fecha.") },
      { question: t("Do we have to buy new sensors?", "¿Hay que comprar sensores nuevos?"), answer: t("Maybe not. Many machines already have a signal we can read. We check that before suggesting anything new.", "Quizá no. Muchas máquinas ya tienen una señal que podemos leer. Lo comprobamos antes de proponer nada nuevo.") },
      { question: t("Will it work with our old equipment?", "¿Funciona con equipos antiguos?"), answer: t("Usually, if there is a signal or somewhere to fit a sensor. We look at the machine first.", "Normalmente sí, si hay una señal o sitio para un sensor. Primero miramos la máquina.") },
    ],
  };
}
