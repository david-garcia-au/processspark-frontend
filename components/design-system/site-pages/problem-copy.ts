import type { ProblemPageId } from "@/lib/catalogue";
import type { Locale } from "@/lib/i18n";
import { withUS } from "@/lib/i18n/us";

type Step = [title: string, text: string];
export type ProblemCopy = {
  heading: string;
  signs: string;
  fix: { title: string; text: string };
  steps: [Step, Step, Step];
  measure: { title: string; text: string };
};

const sharedProblemCopy: Record<Locale, Record<ProblemPageId, ProblemCopy>> = withUS({
  en: {
    "retyping-paper": {
      heading: "Stop typing what someone already typed.",
      signs: "The information arrived in good order. Then somebody had to put it in again.",
      fix: { title: "Let the document fill in the form.", text: "The scan or PDF is read into the fields you need. Each value sits beside the original, so you only look twice at the ones that are hard to read." },
      steps: [["Pick one document", "Choose the one that arrives most often, such as a delivery note."], ["Bring twenty real ones", "Include the bad scans. They’re the test that matters."], ["Keep a person at the end", "Someone checks the doubtful values before they go into your system."]],
      measure: { title: "Count the minutes and the corrections.", text: "Time how long it takes to enter and check one document today. After a month, time it again, including the minutes spent on the ones it couldn’t read." },
    },
    "spreadsheet-few-people": {
      heading: "When only one person understands the spreadsheet.",
      signs: "It started as a quick list. Now the business depends on it, and on whoever built it.",
      fix: { title: "Ask the question. Open the rows behind it.", text: "People ask in their own words and get a figure with the records it was counted from. If a definition isn’t agreed, it asks instead of guessing." },
      steps: [["Write down five questions", "Use the ones that come up every week."], ["Agree what the words mean", "Does “open” include jobs waiting for payment?"], ["Compare with an answer you trust", "Check the first results against a report someone has already done by hand."]],
      measure: { title: "Count how long people wait for a number.", text: "Note who asked, when, and when they got it. If the wait drops from two days to two minutes and the figures still agree, it worked." },
    },
    "know-how-in-heads": {
      heading: "Your best technician is leaving. Now what?",
      signs: "Twenty years of small fixes don’t fit in a handover meeting.",
      fix: { title: "Keep what they know where the next person will look.", text: "Job notes, manuals and photos become something your team can ask. The answer shows where it came from, so nobody has to take it on trust." },
      steps: [["Start with their last fifty jobs", "What broke, what they tried and what worked."], ["Ask what isn’t written anywhere", "Record it by voice while they’re standing at the machine."], ["Let them mark the answers", "Nobody else can tell you which ones are wrong."]],
      measure: { title: "Count the phone calls.", text: "How many times a week does someone ring the expert? Note the question each time. The ones that keep coming are the ones to write down first." },
    },
    "forms-not-filled": {
      heading: "“I’ll fill it in later” means never.",
      signs: "Nobody forgets on purpose. The form is long, the pen is in the van and the next job has already started.",
      fix: { title: "Make it shorter than the excuse.", text: "The phone already knows who, where and when. That leaves a few questions and a photo, answered before the technician walks away." },
      steps: [["Choose one checklist", "The one that’s missing most often."], ["Cross out what nobody reads", "Keep what someone acts on."], ["Test it with gloves on", "If it’s slower than paper, it isn’t finished."]],
      measure: { title: "Count the blanks.", text: "Take last month’s forms and count the missing dates, names and answers. Do the same after four weeks on the phone." },
    },
    "invoice-mismatch": {
      heading: "You paid for four that never arrived.",
      signs: "The invoice looks right. You’d only know it isn’t by putting it beside two other documents.",
      fix: { title: "Compare every line before anyone pays.", text: "Each invoice is checked against the order and the delivery. The ones that agree move on. The one that doesn’t stops, with the difference already worked out." },
      steps: [["Start with one supplier", "Pick the one you argue with most."], ["Agree what counts as a difference", "Is one cent worth stopping for? Is a new delivery fee?"], ["Name who decides", "The system holds it. A person approves it or sends it back."]],
      measure: { title: "Count the money you didn’t send.", text: "Keep a list of every difference found and what it was worth. It’s the easiest business case you’ll ever write." },
    },
    "chasing-suppliers": {
      heading: "Stop asking for the same certificate.",
      signs: "You ask. They send the wrong one. You ask again. Meanwhile the material sits in quarantine.",
      fix: { title: "Show suppliers what you’re waiting for.", text: "Each supplier sees its own list, uploads the document and gets a reminder before it expires. You only hear about the ones who don’t." },
      steps: [["List what you really need", "Certificates, insurance, declarations. Leave out the rest."], ["Invite ten suppliers", "The ones who cause the most emails."], ["Decide what blocks a delivery", "And what only needs a reminder."]],
      measure: { title: "Count the reminders you write by hand.", text: "Search your sent folder for “following up”. That number should fall, and so should the days that material waits for paper." },
    },
    "slow-quotes": {
      heading: "The quote took 25 minutes. It waited three days.",
      signs: "Pricing is rarely the slow part. Quotes wait for someone to open them, look things up and ask a question.",
      fix: { title: "Have the draft ready before you open the email.", text: "The request is read, the items are matched to your price list and the customer’s discount is applied. You see where each price came from and change what you don’t like." },
      steps: [["Take last month’s requests", "Write down when each one arrived and when you answered."], ["Find where they waited", "It’s usually one or two places."], ["Start with the simple ones", "Standard items, known customers. Keep the odd ones for your expert."]],
      measure: { title: "Measure from their email to your reply.", text: "Count hours, not effort. And count how many you win, because fast and wrong doesn’t help anyone." },
    },
    "machine-stops": {
      heading: "The machine warned you for 35 minutes.",
      signs: "It ran hot, or slow, or loud. Somebody would have noticed if they’d been standing there.",
      fix: { title: "Tell someone while there’s still time.", text: "A few readings are watched all day. When one stays outside its normal range, the person who can go and look gets a message. What to do is up to them." },
      steps: [["Choose the machine that hurts most", "One is enough."], ["Ask who can hear it coming", "They’ll tell you what to measure."], ["Agree the range and the wait", "So a two-second spike doesn’t wake anyone."]],
      measure: { title: "Count the stops you saw coming.", text: "Write down each stoppage, how long it lasted and whether there was a warning. After three months, look at how many alerts were useful and how many were noise." },
    },
  },
  es: {
    "retyping-paper": {
      heading: "Deja de escribir lo que otra persona ya escribió.",
      signs: "La información llegó bien. Después, alguien tuvo que meterla otra vez.",
      fix: { title: "Que el documento rellene el formulario.", text: "El escaneo o el PDF se lee y pasa a los campos que necesitas. Cada valor aparece junto al original, así que solo revisas los que cuesta leer." },
      steps: [["Elige un documento", "El que más llega, como un albarán."], ["Trae veinte de verdad", "Incluye los mal escaneados. Son la prueba que importa."], ["Deja a una persona al final", "Alguien revisa los valores dudosos antes de que entren en tu sistema."]],
      measure: { title: "Cuenta los minutos y las correcciones.", text: "Mide cuánto se tarda hoy en pasar y revisar un documento. Al cabo de un mes, mídelo otra vez, incluidos los que no se pudieron leer." },
    },
    "spreadsheet-few-people": {
      heading: "Cuando solo una persona entiende la hoja de cálculo.",
      signs: "Empezó como una lista rápida. Ahora la empresa depende de ella, y de quien la hizo.",
      fix: { title: "Haz la pregunta. Abre las filas que hay detrás.", text: "Cada uno pregunta con sus palabras y recibe una cifra con los registros de los que sale. Si una definición no está clara, pregunta en vez de suponer." },
      steps: [["Escribe cinco preguntas", "Las que salen todas las semanas."], ["Acuerda qué significa cada palabra", "¿«Abierto» incluye los trabajos pendientes de cobro?"], ["Compara con una respuesta fiable", "Contrasta los primeros resultados con un informe hecho a mano."]],
      measure: { title: "Cuenta cuánto se espera por un número.", text: "Apunta quién lo pidió, cuándo y cuándo lo tuvo. Si la espera pasa de dos días a dos minutos y las cifras siguen cuadrando, funciona." },
    },
    "know-how-in-heads": {
      heading: "Tu mejor técnico se va. ¿Y ahora qué?",
      signs: "Veinte años de pequeños arreglos no caben en una reunión de traspaso.",
      fix: { title: "Guarda lo que sabe donde lo buscará el siguiente.", text: "Los partes, los manuales y las fotos se convierten en algo a lo que tu equipo puede preguntar. La respuesta enseña de dónde sale, así que nadie tiene que creérsela sin más." },
      steps: [["Empieza por sus últimos cincuenta partes", "Qué falló, qué probó y qué funcionó."], ["Pregunta lo que no está escrito", "Grábalo de voz mientras está delante de la máquina."], ["Que corrija las respuestas", "Nadie más puede decirte cuáles están mal."]],
      measure: { title: "Cuenta las llamadas.", text: "¿Cuántas veces por semana llama alguien al experto? Apunta cada pregunta. Las que más se repiten son las primeras que hay que escribir." },
    },
    "forms-not-filled": {
      heading: "«Luego lo relleno» significa nunca.",
      signs: "Nadie se olvida a propósito. El parte es largo, el boli está en la furgoneta y el siguiente trabajo ya ha empezado.",
      fix: { title: "Que cueste menos que la excusa.", text: "El móvil ya sabe quién, dónde y cuándo. Quedan unas pocas preguntas y una foto, que se contestan antes de irse." },
      steps: [["Elige una lista", "La que más veces falta."], ["Tacha lo que nadie lee", "Deja lo que sirve para actuar."], ["Pruébala con los guantes puestos", "Si es más lenta que el papel, no está terminada."]],
      measure: { title: "Cuenta los huecos.", text: "Coge los partes del mes pasado y cuenta las fechas, nombres y respuestas que faltan. Haz lo mismo tras cuatro semanas con el móvil." },
    },
    "invoice-mismatch": {
      heading: "Has pagado cuatro que nunca llegaron.",
      signs: "La factura parece correcta. Solo se ve que no lo es si la pones al lado de otros dos documentos.",
      fix: { title: "Compara cada línea antes de pagar.", text: "Cada factura se comprueba con el pedido y la entrega. Las que coinciden siguen. La que no, se para con la diferencia ya calculada." },
      steps: [["Empieza por un proveedor", "Elige aquel con el que más discutes."], ["Acuerda qué es una diferencia", "¿Merece la pena parar por un céntimo? ¿Y por un porte nuevo?"], ["Decide quién decide", "El sistema la retiene. Una persona la aprueba o la devuelve."]],
      measure: { title: "Cuenta el dinero que no has enviado.", text: "Guarda una lista de las diferencias encontradas y de cuánto valían. Es la justificación más fácil que escribirás nunca." },
    },
    "chasing-suppliers": {
      heading: "Deja de pedir el mismo certificado.",
      signs: "Lo pides. Te envían otro. Lo vuelves a pedir. Mientras tanto, el material está en cuarentena.",
      fix: { title: "Enseña a tus proveedores qué estás esperando.", text: "Cada proveedor ve su lista, sube el documento y recibe un aviso antes de que caduque. Tú solo te enteras de los que no lo hacen." },
      steps: [["Haz la lista de lo que necesitas", "Certificados, seguros, declaraciones. Nada más."], ["Invita a diez proveedores", "Los que más correos generan."], ["Decide qué bloquea una entrega", "Y qué solo necesita un recordatorio."]],
      measure: { title: "Cuenta los recordatorios que escribes a mano.", text: "Busca «te recuerdo» en tus enviados. Ese número debería bajar, igual que los días que el material espera un papel." },
    },
    "slow-quotes": {
      heading: "La oferta llevó 25 minutos. Esperó tres días.",
      signs: "Poner el precio casi nunca es lo lento. Las ofertas esperan a que alguien las abra, busque datos y haga una pregunta.",
      fix: { title: "Ten el borrador listo antes de abrir el correo.", text: "La solicitud se lee, los artículos se buscan en tu tarifa y se aplica el descuento del cliente. Ves de dónde sale cada precio y cambias lo que no te convence." },
      steps: [["Coge las solicitudes del mes pasado", "Apunta cuándo llegó cada una y cuándo respondiste."], ["Busca dónde esperaron", "Suele ser en uno o dos sitios."], ["Empieza por las sencillas", "Artículos estándar y clientes conocidos. Las raras, para tu experto."]],
      measure: { title: "Mide desde su correo hasta tu respuesta.", text: "Cuenta horas, no esfuerzo. Y cuenta cuántas ganas, porque responder rápido y mal no ayuda a nadie." },
    },
    "machine-stops": {
      heading: "La máquina avisó durante 35 minutos.",
      signs: "Se calentaba, iba lenta o hacía ruido. Alguien lo habría notado si hubiera estado allí.",
      fix: { title: "Avisa a alguien mientras hay tiempo.", text: "Unas pocas lecturas se vigilan todo el día. Cuando una se queda fuera de lo normal, recibe un mensaje quien puede ir a mirar. Qué hacer lo decide esa persona." },
      steps: [["Elige la máquina que más duele", "Con una basta."], ["Pregunta quién la oye venir", "Esa persona te dirá qué medir."], ["Acuerda el rango y la espera", "Así un pico de dos segundos no despierta a nadie."]],
      measure: { title: "Cuenta las paradas que viste venir.", text: "Apunta cada parada, cuánto duró y si hubo aviso. A los tres meses, mira cuántas alertas sirvieron y cuántas eran ruido." },
    },
  },
});

const usProblems: Record<ProblemPageId, Pick<ProblemCopy, "heading" | "signs" | "measure">> = {
  "retyping-paper": {
    heading: "How many times did you enter that PO number?",
    signs: "A vendor sends a PDF. Receiving prints it, marks it up and hands it to someone who keys the same information into a spreadsheet.",
    measure: { title: "Compare a week of packing slips.", text: "Count transposed digits and missing quantities. Compare the time spent entering each slip with the time it takes to review extracted fields." },
  },
  "spreadsheet-few-people": {
    heading: "The meeting starts in ten minutes. Who knows Excel?",
    signs: "You need a list of past-due jobs. Only one person knows which tabs to open and which canceled orders to leave out.",
    measure: { title: "Time one recurring question.", text: "Ask two shift leads for the same backlog figure. Compare how long it takes and whether they include the same orders." },
  },
  "know-how-in-heads": {
    heading: "What happens when your lead tech retires?",
    signs: "The repair history says “fixed.” The person who remembers which part failed is about to leave.",
    measure: { title: "Count repeat calls to the lead tech.", text: "Pick a recurring fault. Track how often a crew has to call for the same instructions after the repair notes become searchable." },
  },
  "forms-not-filled": {
    heading: "The crew left. The checklist is still blank.",
    signs: "By Friday, three sites blur together. The office has the photos but can’t tell which work order they belong to.",
    measure: { title: "Count the callbacks after each inspection.", text: "For one crew, compare two weeks of paper checklists with two weeks of mobile forms. Count missing photos, unsigned checks and calls to fill in the gaps." },
  },
  "invoice-mismatch": {
    heading: "Why are we paying for parts we never got?",
    signs: "A partial shipment lands at the dock. The bill covers the entire order, and accounts payable has no easy way to see the difference.",
    measure: { title: "Separate billing errors from timing issues.", text: "Review a month of flagged invoices. Count confirmed overcharges separately from shipments that arrived after the invoice." },
  },
  "chasing-suppliers": {
    heading: "Is that vendor’s insurance still current?",
    signs: "The COI in the shared folder expired last week. A replacement may be sitting in a buyer’s inbox.",
    measure: { title: "Count the last-minute renewals.", text: "Review the vendors scheduled for next month. How many need a follow-up now, and how many do you first hear about on the day of the job?" },
  },
  "slow-quotes": {
    heading: "The buyer needs a quote. Who’s working on it?",
    signs: "A repeat order waits behind a custom bid because both landed in the same inbox and nobody sorted them.",
    measure: { title: "Track time to the first usable quote.", text: "Compare repeat orders with other repeat orders. Measure from receipt of the RFQ to the reviewed quote, including time spent waiting for a price." },
  },
  "machine-stops": {
    heading: "The line stopped. Was there a warning?",
    signs: "The shift log records when the line went down. The temperature trend may show when the problem started.",
    measure: { title: "Measure the warning time.", text: "Compare the first unusual reading with the time the line stopped. Track how many alerts led to a useful inspection and how many were false alarms." },
  },
};

export function getProblemCopy(lang: Locale, id: ProblemPageId): ProblemCopy {
  const shared = sharedProblemCopy[lang][id];
  return lang === "en-us" ? { ...shared, ...usProblems[id] } : shared;
}
