import type { ProblemPageId } from "@/lib/catalogue/structure";
import type { Locale } from "@/lib/i18n/config";

type ProblemPageCopy = {
  title: string;
  description: string;
  introduction: string;
  outcome: string;
  outcomeAccent: string;
  steps: [string, string, string];
  startingPoint: string;
};

export const problemPageUi = {
  en: {
    breadcrumb: "Problems we solve",
    how: "A practical way forward",
    solution: "Explore the solution",
    start: "Start with one process",
    control: "Your people stay in control",
    contactTitle: "Let’s work through it together.",
    contactText: "Tell us where the work slows down. We’ll explore a practical starting point for your team.",
    contact: "Book a call",
    demos: "Explore demos",
    allProblems: "See all problems",
    details: "Explore this problem",
  },
  es: {
    breadcrumb: "Problemas que resolvemos",
    how: "Una forma práctica de avanzar",
    solution: "Conoce la solución",
    start: "Empieza con un proceso",
    control: "Tu equipo mantiene el control",
    contactTitle: "Veamos cómo resolverlo juntos.",
    contactText: "Cuéntanos dónde se atasca el trabajo y buscaremos un punto de partida práctico para tu equipo.",
    contact: "Reserva una llamada",
    demos: "Explora las demos",
    allProblems: "Ver todos los problemas",
    details: "Conoce este problema",
  },
} satisfies Record<Locale, Record<string, string>>;

export const problemPageCopy: Record<Locale, Record<ProblemPageId, ProblemPageCopy>> = {
  en: {
    "retyping-paper": {
      title: "Stop re-typing paper and PDFs.",
      description: "Read paper forms and PDFs into structured data, check the results and pass verified information to your existing systems.",
      introduction: "The same information arrives on paper or in PDFs, then someone has to enter it again. Each handoff takes attention away from the work that needs it.",
      outcome: "From incoming documents to usable data.",
      outcomeAccent: "usable data.",
      steps: [
        "Start with a document your team handles regularly, such as a delivery note or inspection record.",
        "Read the information into structured fields and check it against the rules you set.",
        "Send verified data to your existing systems, with exceptions available for a person to review.",
      ],
      startingPoint: "Choose one document type and use real examples to agree what should be captured and reviewed.",
    },
    "spreadsheet-few-people": {
      title: "Get answers from the numbers you already have.",
      description: "Ask questions of your spreadsheets and business data in plain English, with the figures and their source visible.",
      introduction: "When the figures live in spreadsheets that only one or two people understand, everyone else has to wait for an answer.",
      outcome: "Make the figures easier to ask about.",
      outcomeAccent: "easier to ask about.",
      steps: [
        "Choose the spreadsheets or structured data sources that hold the figures you need.",
        "Agree the questions your team asks most and test the answers against figures you already know.",
        "Ask in plain English and see the numbers and the source behind each answer.",
      ],
      startingPoint: "Begin with a fixed set of questions across one or two of your own data sources.",
    },
    "know-how-in-heads": {
      title: "Find the answer without finding the expert first.",
      description: "Ask your manuals, procedures and past job records questions and see the source behind each answer.",
      introduction: "When practical knowledge sits with a few people and manuals are hard to search, familiar questions interrupt the same experts again and again.",
      outcome: "Put written knowledge within reach.",
      outcomeAccent: "within reach.",
      steps: [
        "Choose the manuals, procedures and job records your team already relies on.",
        "Ask a question in everyday language instead of searching through folders.",
        "See the answer with its source so the person doing the work can check it.",
      ],
      startingPoint: "Start with a set of approved documents and the questions your team asks most often.",
    },
    "forms-not-filled": {
      title: "Make forms easier to complete where the work happens.",
      description: "Replace paper checklists with electronic web forms on phones and tablets, capturing consistent records at the source.",
      introduction: "A paper form can be forgotten when someone is busy on site or on the shop floor. Later, the details are harder to recover.",
      outcome: "Capture the record at the source.",
      outcomeAccent: "at the source.",
      steps: [
        "Turn a familiar checklist into a web form that works on a phone or tablet.",
        "Fill in available details such as the person, time and asset, and attach photos where needed.",
        "Review the completed record and pass the information to your existing systems.",
      ],
      startingPoint: "Begin with one inspection, job or visit checklist and test it with the people who use it.",
    },
    "invoice-mismatch": {
      title: "Catch invoice mismatches before they reach the books.",
      description: "Read supplier invoices, check them against orders and deliveries, and bring discrepancies to your team for review.",
      introduction: "A supplier invoice, purchase order and delivery record can each tell a different story. Checking every line by hand takes time.",
      outcome: "Bring the differences to the surface.",
      outcomeAccent: "to the surface.",
      steps: [
        "Read the invoice and capture the items, quantities, prices and tax.",
        "Compare the information with the purchase order and accepted delivery records.",
        "Flag differences for a person to verify and approve before an invoice moves on.",
      ],
      startingPoint: "Start with one supplier or invoice type and agree the checks and review steps with your finance team.",
    },
    "chasing-suppliers": {
      title: "Stop chasing suppliers for the same documents.",
      description: "Give suppliers a place to share requested information and see permitted invoice updates, with your team in control of access.",
      introduction: "Documents, confirmations and invoice questions are scattered across inboxes. Your team chases missing information while suppliers wait for updates.",
      outcome: "Give both sides a clearer view.",
      outcomeAccent: "a clearer view.",
      steps: [
        "Choose which supplier documents and information your team needs to collect.",
        "Give suppliers a way to upload information and check the invoice status you choose to share.",
        "See what is missing and route exceptions to the right person.",
      ],
      startingPoint: "Start with a small group of suppliers and one recurring document or status request.",
    },
    "slow-quotes": {
      title: "Prepare quotes without building every price by hand.",
      description: "Turn RFQs into draft quotations using your price list and customer discounts, with your team reviewing every quote.",
      introduction: "Quotations slow down when requests, price lists, customer discounts and templates have to be brought together manually.",
      outcome: "From RFQ to a draft your team can review.",
      outcomeAccent: "your team can review.",
      steps: [
        "Read the requested items and quantities from the incoming enquiry.",
        "Prepare a draft using your price list and the relevant customer discounts.",
        "Show where prices came from so your team can check and approve the quotation.",
      ],
      startingPoint: "Begin with one type of request and a price list your team already uses.",
    },
    "machine-stops": {
      title: "See equipment readings before a stoppage.",
      description: "Bring sensor readings into one view and receive alerts when equipment moves outside an agreed range.",
      introduction: "If equipment readings are checked only occasionally, a change can go unnoticed until the machine stops.",
      outcome: "Make changes visible while there is time to act.",
      outcomeAccent: "time to act.",
      steps: [
        "Choose the equipment and readings that matter for a first monitoring point.",
        "Bring the readings into a live view and agree the operating range with your team.",
        "Alert the right people when a reading crosses the agreed threshold so they can decide what to do.",
      ],
      startingPoint: "Start with one machine or sensor and a clearly defined threshold.",
    },
  },
  es: {
    "retyping-paper": {
      title: "Deja de reescribir datos de papeles y PDF.",
      description: "Lee formularios y PDF, comprueba los datos extraídos y envía la información verificada a tus sistemas actuales.",
      introduction: "La misma información llega en papel o en PDF y después alguien tiene que introducirla otra vez. Cada paso consume tiempo y atención.",
      outcome: "De los documentos a datos que puedes utilizar.",
      outcomeAccent: "datos que puedes utilizar.",
      steps: [
        "Empieza con un documento habitual, como un albarán o un registro de inspección.",
        "Extrae la información en campos estructurados y compruébala con las reglas que definas.",
        "Envía los datos verificados a tus sistemas y deja las excepciones para que una persona las revise.",
      ],
      startingPoint: "Elige un tipo de documento y utiliza ejemplos reales para acordar qué datos se capturan y revisan.",
    },
    "spreadsheet-few-people": {
      title: "Obtén respuestas de las cifras que ya tienes.",
      description: "Pregunta en lenguaje normal a tus hojas de cálculo y datos de negocio, con las cifras y su origen a la vista.",
      introduction: "Cuando las cifras están en hojas que solo entienden una o dos personas, los demás tienen que esperar para obtener respuestas.",
      outcome: "Pregunta por tus cifras con más facilidad.",
      outcomeAccent: "con más facilidad.",
      steps: [
        "Elige las hojas de cálculo o fuentes de datos estructurados que contienen las cifras.",
        "Acordad las preguntas habituales y comprobad las respuestas con datos que ya conocéis.",
        "Pregunta en lenguaje normal y consulta las cifras y la fuente de cada respuesta.",
      ],
      startingPoint: "Empieza con un conjunto fijo de preguntas sobre una o dos fuentes de datos propias.",
    },
    "know-how-in-heads": {
      title: "Encuentra la respuesta sin buscar primero al experto.",
      description: "Pregunta a tus manuales, procedimientos y registros de trabajos anteriores y consulta la fuente de cada respuesta.",
      introduction: "Cuando el conocimiento depende de unas pocas personas y cuesta buscar en los manuales, las mismas preguntas interrumpen siempre a los mismos expertos.",
      outcome: "Pon el conocimiento escrito al alcance del equipo.",
      outcomeAccent: "al alcance del equipo.",
      steps: [
        "Elige los manuales, procedimientos y registros que tu equipo ya utiliza.",
        "Formula una pregunta con tus palabras en lugar de buscar entre carpetas.",
        "Consulta la respuesta y su fuente para que quien realiza el trabajo pueda comprobarla.",
      ],
      startingPoint: "Empieza con documentos aprobados y las preguntas que el equipo hace con más frecuencia.",
    },
    "forms-not-filled": {
      title: "Facilita rellenar formularios donde se hace el trabajo.",
      description: "Sustituye listas de papel por formularios web para móvil y tableta y captura registros coherentes en origen.",
      introduction: "Un formulario en papel puede quedarse sin rellenar cuando hay mucho trabajo en planta o en las instalaciones del cliente. Recuperar los detalles después es más difícil.",
      outcome: "Captura el registro en el lugar de trabajo.",
      outcomeAccent: "en el lugar de trabajo.",
      steps: [
        "Convierte una lista conocida en un formulario web para móvil o tableta.",
        "Rellena los datos disponibles, como persona, hora y equipo, y adjunta fotos cuando haga falta.",
        "Revisa el registro completado y envía la información a tus sistemas actuales.",
      ],
      startingPoint: "Empieza con una lista de inspección, trabajo o visita y pruébala con quienes la utilizan.",
    },
    "invoice-mismatch": {
      title: "Detecta diferencias en las facturas antes de contabilizarlas.",
      description: "Lee facturas de proveedor, compáralas con pedidos y entregas y muestra las discrepancias para que tu equipo las revise.",
      introduction: "Una factura, un pedido y un registro de entrega pueden contar historias distintas. Revisar cada línea a mano lleva tiempo.",
      outcome: "Pon las diferencias a la vista.",
      outcomeAccent: "a la vista.",
      steps: [
        "Lee la factura y extrae artículos, cantidades, precios e impuestos.",
        "Compara la información con el pedido y las recepciones aceptadas.",
        "Señala las diferencias para que una persona las verifique y apruebe antes de continuar.",
      ],
      startingPoint: "Empieza con un proveedor o tipo de factura y acuerda las comprobaciones con tu equipo de administración.",
    },
    "chasing-suppliers": {
      title: "Deja de reclamar los mismos documentos a proveedores.",
      description: "Ofrece a tus proveedores un lugar para compartir documentos y consultar el estado permitido de sus facturas.",
      introduction: "Documentos, confirmaciones y consultas sobre facturas se pierden entre correos. Tu equipo reclama lo que falta mientras los proveedores esperan noticias.",
      outcome: "Una visión más clara para ambas partes.",
      outcomeAccent: "para ambas partes.",
      steps: [
        "Elige qué documentos e información necesitas recoger de tus proveedores.",
        "Permite que suban información y consulten el estado de las facturas que decidas compartir.",
        "Comprueba qué falta y deriva las excepciones a la persona adecuada.",
      ],
      startingPoint: "Empieza con un grupo reducido de proveedores y un documento o consulta recurrente.",
    },
    "slow-quotes": {
      title: "Prepara ofertas sin calcular cada precio a mano.",
      description: "Convierte solicitudes en borradores de oferta usando tu tarifa y descuentos por cliente, para que tu equipo los revise.",
      introduction: "Preparar una oferta lleva tiempo cuando hay que reunir solicitudes, tarifas, descuentos y plantillas de forma manual.",
      outcome: "De la solicitud a un borrador para revisar.",
      outcomeAccent: "para revisar.",
      steps: [
        "Lee los artículos y cantidades solicitados en la consulta recibida.",
        "Prepara un borrador con tu tarifa y los descuentos correspondientes al cliente.",
        "Muestra de dónde sale cada precio para que tu equipo compruebe y apruebe la oferta.",
      ],
      startingPoint: "Empieza con un tipo de solicitud y una tarifa que tu equipo ya utilice.",
    },
    "machine-stops": {
      title: "Consulta las lecturas antes de una parada.",
      description: "Reúne las lecturas de sensores y recibe avisos cuando un equipo sale del rango acordado.",
      introduction: "Si las lecturas de un equipo solo se comprueban de vez en cuando, un cambio puede pasar desapercibido hasta que la máquina se detiene.",
      outcome: "Haz visibles los cambios para poder actuar.",
      outcomeAccent: "para poder actuar.",
      steps: [
        "Elige el equipo y las lecturas importantes para un primer punto de monitorización.",
        "Reúne las lecturas en una vista en directo y acuerda el rango de funcionamiento con tu equipo.",
        "Avisa a las personas adecuadas cuando una lectura supere el umbral para que decidan qué hacer.",
      ],
      startingPoint: "Empieza con una máquina o un sensor y un umbral claramente definido.",
    },
  },
};
