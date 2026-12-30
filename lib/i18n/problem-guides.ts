import type { ProblemPageId } from "@/lib/catalogue/structure";
import type { Locale } from "@/lib/i18n/config";
import { withUS } from "@/lib/i18n/us";

type Guide = {
  seoTitle: string;
  description: string;
  heading: string;
  diagnosticHeading: string;
  diagnostic: [string, string, string][];
  exampleHeading: string;
  example: string;
  evidence: string;
  measure: string;
  questions: { question: string; answer: string }[];
  visual?: { file: string; alt: string };
};

// Problem intent is diagnostic/educational. Commercial software queries belong
// to the linked solution pages; the examples are illustrative, not case studies.
export const problemGuides: Record<Locale, Record<ProblemPageId, Guide>> = withUS({
  en: {
    "retyping-paper": {
      seoTitle: "How to automate manual data entry from PDFs",
      description: "Reduce manual data entry by extracting information from PDFs, delivery notes and paper documents with AI, ready for review and processing.",
      heading: "Stop entering the same information twice.",
      diagnosticHeading: "Where manual data entry goes wrong",
      diagnostic: [
        ["Repeated transcription", "A delivery note arrives by email; someone copies the supplier, reference, quantities and dates into a spreadsheet.", "Time is lost before the real work starts."],
        ["Inconsistent documents", "Different suppliers use different layouts, scans and field names. A fixed spreadsheet template cannot explain every variation.", "Errors and missing fields are easy to overlook."],
        ["Disconnected records", "The original file and the data entered into the business system may be stored in different places.", "Checking a disputed quantity later becomes another manual task."],
      ],
      exampleHeading: "A delivery note, from PDF to checked record",
      example: "Consider a purchasing team receiving supplier delivery notes. Start by identifying the fields needed for the receipt: supplier, purchase order reference, item, quantity and delivery date. Extract those fields from the document, then compare the reference and quantities with the order. If the scan is unclear or an item is missing, keep the original document beside the extracted data and send the exception to a person. Once verified, the record can be passed to the chosen system.",
      evidence: "ProcessSpark demonstration: existing paper and PDF forms can be turned into structured records. The exact extraction rules are configured for the documents you actually receive.",
      measure: "Count documents handled per week, minutes spent entering and checking each one, and corrections caused by transcription. Compare a pilot against that baseline, including time spent reviewing exceptions rather than counting extraction alone.",
      questions: [
        {question:"Can AI extract data from different PDF layouts?",answer:"Yes, document extraction can interpret fields across layouts, but handwriting, poor scans and ambiguous references need testing. Define required fields and send uncertain results to review."},
        {question:"Do we have to replace our existing ERP or spreadsheets?",answer:"No. Start with the extraction and validation workflow, then agree how verified fields should reach the existing system."},
      ],
      visual:{file:"digital-forms.jpg",alt:"ProcessSpark demonstration of a paper form converted to a structured record"},
    },
    "spreadsheet-few-people": {
      seoTitle: "How to analyse Excel and business data with AI",
      description: "Use AI to analyse Excel spreadsheets and business data, answer operational questions and understand where your figures come from.",
      heading: "Get answers from Excel and business data without waiting.",
      diagnosticHeading: "When a spreadsheet becomes a bottleneck",
      diagnostic: [
        ["One person knows the logic", "The workbook contains hidden formulas, lookups and tabs that only its owner understands.", "Managers depend on somebody else's availability."],
        ["Reports age quickly", "A weekly export may not reflect today's open jobs, orders or stock movements.", "Decisions are based on a snapshot rather than the relevant record."],
        ["Different definitions", "Two people can calculate outstanding orders using different dates or status filters.", "The business debates the numbers instead of acting on them."],
      ],
      exampleHeading: "Ask a question about outstanding jobs",
      example: "Imagine a service manager asking which jobs are still open by customer, and how many have been waiting more than a defined period. Agree first what counts as open, which date starts the clock and which data source is authoritative. Test the numbers against a manually verified report. The team can then ask the agreed question in plain English and review the source figures, instead of asking a colleague to build another pivot table.",
      evidence: "Use the interactive data demo on the related solution page to explore questions against a structured dataset. Unlike an assistant answering from memory, the workflow should point back to the relevant records.",
      measure: "Track hours spent producing recurring reports, the delay between asking and receiving an answer, and whether answers match the agreed business definitions. Start with a limited set of trusted questions.",
      questions: [
        {question:"Can AI analyse Excel without making up figures?",answer:"Use structured calculations against known data rather than relying on generated numbers. Test outputs against existing reports and make the source visible."},
        {question:"Can we connect more than one data source?",answer:"Start with one or two reliable sources. Joining systems requires agreed identifiers, permissions and definitions; expand only after the initial questions are reliable."},
      ],
    },
    "know-how-in-heads": {
      seoTitle: "How to capture and share technical knowledge with AI",
      description: "Make technical manuals, procedures and previous job records searchable with AI, reducing dependence on individual experts.",
      heading: "Find technical answers without finding the expert first.",
      diagnosticHeading: "Why technical knowledge becomes difficult to access",
      diagnostic: [
        ["Knowledge leaves with people", "Engineers and technicians build up valuable experience that is not always captured in job records.", "The next team repeats the same investigation."],
        ["Manuals are difficult to search", "The answer is buried in a long PDF, a service bulletin or a previous job report.", "People interrupt a colleague instead of locating the evidence."],
        ["Outdated instructions", "Several revisions of a procedure may circulate in folders and email.", "A plausible answer may be based on the wrong version."],
      ],
      exampleHeading: "Find the relevant instruction for a known equipment fault",
      example: "A technician encounters an alarm on a machine. Instead of searching through several manuals, they ask what the alarm means and where the approved troubleshooting instructions are located. The assistant retrieves the relevant manual passage and shows its source. If the documents do not contain an answer, the technician escalates the question rather than treating a guess as an instruction. Capturing the eventual repair in a job record makes that experience searchable next time.",
      evidence: "The interactive document assistant demo shows how a question can be answered using supplied manuals and references. The system does not replace approved procedures or competent technical judgement.",
      measure: "Record time spent looking for instructions, repeated questions sent to experienced technicians, and the proportion of questions answered with a verifiable source. Include unanswered questions as candidates for improving documentation.",
      questions: [
        {question:"Can AI capture knowledge that has never been written down?",answer:"Not reliably. First capture expertise in approved procedures, job histories and lessons learned. The assistant makes that material accessible; it cannot recover undocumented knowledge by itself."},
        {question:"Can the answer cite the source document?",answer:"That is the goal of the document retrieval workflow. Check the relevant passage and revision before using an answer for consequential work."},
      ],
    },
    "forms-not-filled": {
      seoTitle: "How to replace paper inspection checklists with digital forms",
      description: "Replace paper inspection checklists and job sheets with digital forms that capture photos, asset details and inspection results on site.",
      heading: "Replace unfinished paper checklists with digital forms.",
      diagnosticHeading: "What happens when inspection records are incomplete?",
      diagnostic: [
        ["Records are filled in later", "Technicians remember to complete the paperwork after leaving the asset or site.", "Details such as time, condition and location may be lost."],
        ["Evidence is scattered", "Photos sit in a phone gallery while the paper checklist goes into another folder.", "The next person cannot easily see what was found."],
        ["Defects stay on paper", "An abnormal reading or failed check is written down but not routed to the responsible team.", "Follow-up depends on someone noticing the record."],
      ],
      exampleHeading: "A failed inspection check that needs follow-up",
      example: "A technician identifies a damaged component during a maintenance inspection. A short digital checklist records the asset, inspection result, notes and a photo while the technician is still at the equipment. A failed item can trigger a follow-up for review; the original inspection remains associated with the issue. Form design should reflect what the operator really needs to record, not simply reproduce every box from an old paper sheet.",
      evidence: "The ProcessSpark demonstration shows a digital form and its structured record. The related paperwork solution includes an interactive non-conformance workflow.",
      measure: "Compare completed inspections against those expected, time from failed check to review, records missing required information, and time spent re-entering results. Test the form on the actual devices and connectivity available at the site.",
      questions: [
        {question:"Can technicians use forms on a phone or tablet?",answer:"Yes, the web-form approach is designed for both. Test the devices, gloves, lighting and network conditions in which the form will be used."},
        {question:"What is the difference between digital forms and PDF extraction?",answer:"Digital forms capture data at the source. PDF extraction reads paperwork that already exists, often received from another organisation. The two workflows can work together."},
      ],
      visual:{file:"digital-forms.jpg",alt:"ProcessSpark structured digital form record"},
    },
    "invoice-mismatch": {
      seoTitle: "How to detect supplier invoice discrepancies",
      description: "Identify supplier invoice discrepancies, incorrect totals and differences against purchase orders and delivery records before approval.",
      heading: "Catch supplier invoice errors before you pay.",
      diagnosticHeading: "What should your invoice checks look for?",
      diagnostic: [
        ["Arithmetic and tax", "Check line extensions, subtotal, tax and final amount using the invoice's own rules.", "A document can look correct while its amounts do not reconcile."],
        ["Price and quantity differences", "Compare each relevant line with the purchase order, agreed prices and recorded receipts.", "Overcharges or an invoice for undelivered items may need clarification."],
        ["Missing or ambiguous references", "An invoice may reference several orders, use a different item description or have no matching receipt.", "A person must resolve ambiguous matches before approval."],
      ],
      exampleHeading: "An invoice whose lines do not add up",
      example: "In the ProcessSpark demonstration, a supplier invoice has been read into structured fields, but the sum of its line amounts does not agree with the final total. The discrepancy is flagged for human review instead of silently treating the extracted values as correct. The reviewer can inspect the original invoice and decide whether to correct an extraction, request a revised document or resolve another legitimate adjustment. Where order and delivery data are available, the same review can include purchase order matching and receipt checks.",
      evidence: "Actual ProcessSpark staging demonstration: invoice total discrepancy flagged for review. The illustration is not a claim of savings or a customer result.",
      measure: "Track minutes spent reviewing invoices, the number of discrepancies by type, and how long exceptions take to resolve. The objective is to focus attention on exceptions while maintaining the approval process, not to remove financial controls.",
      questions: [
        {question:"What is three-way invoice matching?",answer:"It compares the supplier invoice, purchase order and goods receipt or delivery record. A mismatch in quantity or price is an exception to investigate; it does not automatically prove an overcharge."},
        {question:"Does AI automatically approve or pay an invoice?",answer:"No. ProcessSpark prepares and flags information for review. Your finance team's approval and payment controls remain in place."},
        {question:"Can an invoice be checked when there is no purchase order?",answer:"Arithmetic and field validation can still be useful. Agree alternative checks for non-PO invoices and route exceptions to the appropriate approver."},
      ],
      visual:{file:"invoice-check.jpg",alt:"ProcessSpark demonstration flagging a mismatch between invoice lines and the stated total"},
    },
    "chasing-suppliers": {
      seoTitle: "How to track missing and expired supplier documents",
      description: "Track missing documents, certificate expiry dates and supplier compliance information without repeatedly chasing suppliers by email.",
      heading: "Know which supplier documents need attention.",
      diagnosticHeading: "Where supplier document management breaks down",
      diagnostic: [
        ["Documents in inboxes", "Certificates, insurance records and supplier information arrive in different email threads.", "The current evidence is difficult to locate."],
        ["Expiry dates missed", "A certificate may have been valid when it was uploaded but has since expired.", "Purchasing teams can discover the issue only when they need to place an order."],
        ["Repeated requests", "Teams ask for the same document or invoice update because there is no shared status.", "Both sides spend time checking and answering emails."],
      ],
      exampleHeading: "Spot an overdue supplier certificate",
      example: "In the ProcessSpark demonstration, a sample supplier has a red status indicator. Opening its document record reveals an overdue document. The purchasing team can identify which item requires attention, request updated evidence and review the replacement rather than searching through mail history. Start by defining which documents are required for each supplier category and what counts as current; an expired record is a prompt for investigation, not an automatic legal or quality judgement.",
      evidence: "Actual sample supplier record in ProcessSpark staging: document status makes an overdue record visible. Supplier self-service can also reduce repeated upload and invoice-status requests.",
      measure: "Track outstanding required documents, expired records, time to obtain updated evidence and repeated status requests. Use these measures to assess whether a shared document process reduces chasing.",
      questions: [
        {question:"Can supplier certificate expiry dates be tracked?",answer:"Yes, when the relevant document dates are captured and status rules agreed. A person should review evidence where the date or document type is ambiguous."},
        {question:"Is a supplier portal the same as supplier qualification?",answer:"No. A portal collects and shares information. Qualification decisions depend on the business's purchasing, quality and compliance requirements."},
      ],
      visual:{file:"supplier-documents.jpg",alt:"ProcessSpark sample supplier documents with an overdue record"},
    },
    "slow-quotes": {
      seoTitle: "How to reduce manual quoting and RFQ processing time",
      description: "Reduce quotation preparation time by extracting incoming RFQs, applying price lists and customer discounts, and preparing drafts for review.",
      heading: "Reduce the time between an RFQ and a quotation.",
      diagnosticHeading: "Why quotations take longer than they should",
      diagnostic: [
        ["Requests arrive in different formats", "An RFQ might be an email, PDF or spreadsheet containing multiple item lines.", "The sales team must first interpret and re-enter the request."],
        ["Prices are assembled by hand", "Product codes, price lists, quantity breaks and customer discounts are checked separately.", "Small mistakes can affect margin or require a corrected quote."],
        ["Exceptions delay the whole enquiry", "An unclear part number or unusual request can hold up otherwise straightforward lines.", "A customer waits while the team works through the detail."],
      ],
      exampleHeading: "A multi-line RFQ using an existing price list",
      example: "Consider a distributor receiving an enquiry for several catalogue items. Extract the requested product references and quantities, match them to the price list and apply the customer's agreed discounts. Flag unmatched codes or ambiguous requests instead of inventing a price. Prepare a draft with each price traceable to its source. The salesperson checks technical suitability, delivery commitments and commercial exceptions before sending. This is different from estimating bespoke work with no fixed tariff: that requires assumptions and estimator judgement.",
      evidence: "Try the existing interactive quotation demonstration on the solution page to follow an enquiry into a priced draft. It is a demonstration of the workflow, not a guarantee of turnaround time.",
      measure: "Measure time from RFQ receipt to first draft, time to send the approved quotation, rework caused by pricing mistakes and the proportion of enquiries requiring exceptions. Compare like-for-like requests during the pilot.",
      questions: [
        {question:"What is the difference between RFQ processing and quoting?",answer:"RFQ processing captures and interprets the request. Quoting prepares the commercial response, including prices and terms. A workflow can connect them without sending anything before approval."},
        {question:"Can we automate quotes for bespoke engineered products?",answer:"Fixed-price catalogue work is a good starting point. Bespoke products usually need an estimating workflow and technical review rather than automatic price-list matching."},
        {question:"Can the team still approve the final quotation?",answer:"Yes. The draft is prepared for a person to verify prices, scope and commercial conditions before sending."},
      ],
    },
    "machine-stops": {
      seoTitle: "How to detect equipment anomalies before breakdown",
      description: "Monitor equipment readings and receive alerts when operating conditions move outside agreed limits, helping identify potential faults earlier.",
      heading: "Detect abnormal equipment readings before a stoppage.",
      diagnosticHeading: "Why abnormal equipment conditions go unnoticed",
      diagnostic: [
        ["Infrequent checks", "An operator records pressure, temperature or vibration only during scheduled rounds.", "A change between checks may remain invisible."],
        ["Data without context", "Readings sit in separate equipment displays or spreadsheets without a useful operating range.", "A team cannot easily tell which readings deserve attention."],
        ["Alerts without ownership", "A threshold is crossed, but nobody is sure who should respond or how to record the investigation.", "The warning may not lead to timely action."],
      ],
      exampleHeading: "A pressure reading outside the agreed range",
      example: "Imagine a pump system where the engineering team defines an acceptable pressure range for normal operation. Bring the relevant readings into a shared view and configure an alert for sustained deviation, taking account of normal start-up conditions. The maintenance team can inspect the trend, compare it with the operating state and decide whether investigation is needed. The alert is not a diagnosis, a safety interlock or a prediction of remaining equipment life.",
      evidence: "ProcessSpark's sensor and IoT solution focuses on live readings and agreed thresholds. Any connection, signal quality and alert behaviour must be tested with the actual equipment.",
      measure: "Record how many relevant abnormal conditions are detected, time from alert to review, and unnecessary alarms. Tune thresholds with the responsible engineering team rather than assuming that more alarms mean better monitoring.",
      questions: [
        {question:"Is threshold monitoring predictive maintenance?",answer:"Not necessarily. Threshold monitoring highlights abnormal readings. Predictive maintenance requires evidence of a model's ability to predict a particular failure mode, which is not promised here."},
        {question:"Do we need to replace existing sensors or PLCs?",answer:"Not automatically. Assess available interfaces, signals and access with the equipment owner. Some systems will require additional instrumentation or integration."},
      ],
    },
  },
  es: {
    "retyping-paper": {
      seoTitle:"Cómo automatizar la extracción de datos de PDF",
      description:"Reduce la introducción manual de datos extrayendo información de PDF, albaranes y documentos en papel con IA, para su revisión y procesamiento.",
      heading:"Deja de introducir dos veces la misma información.",
      diagnosticHeading:"Dónde falla la introducción manual de datos",
      diagnostic:[
        ["Transcripción repetida","Llega un albarán por correo y alguien copia el proveedor, la referencia, las cantidades y las fechas en una hoja de cálculo.","Se pierde tiempo antes de empezar el trabajo que aporta valor."],
        ["Formatos diferentes","Cada proveedor utiliza un diseño, una calidad de escaneo y unos nombres de campo distintos.","Es fácil pasar por alto errores o información incompleta."],
        ["Registros desconectados","El documento original y los datos introducidos en el sistema pueden quedar en sitios distintos.","Comprobar una cantidad más adelante exige otra búsqueda manual."],
      ],
      exampleHeading:"Del albarán en PDF al registro comprobado",
      example:"Pensemos en un equipo de compras que recibe albaranes de proveedores. Primero se definen los datos necesarios: proveedor, referencia del pedido, artículo, cantidad y fecha de entrega. Se extraen estos campos y se contrastan las referencias y cantidades con el pedido. Si el escaneo no es claro o falta un artículo, el documento original queda junto a los datos extraídos para que una persona revise la excepción. Una vez verificado, el registro puede enviarse al sistema acordado.",
      evidence:"Demostración de ProcessSpark: transformación de documentos y formularios en registros estructurados. Las reglas de extracción se configuran con ejemplos reales de tus documentos.",
      measure:"Mide el número de documentos semanales, los minutos dedicados a introducir y comprobar cada uno y las correcciones por transcripción. Compara el piloto con esa situación inicial, incluyendo el tiempo de revisión de excepciones.",
      questions:[
        {question:"¿Puede la IA extraer datos de PDF con formatos diferentes?",answer:"Sí, puede interpretar campos de distintos diseños, pero los escaneos deficientes, la escritura manual y las referencias ambiguas deben probarse. Las dudas se envían a revisión."},
        {question:"¿Hay que cambiar el ERP o las hojas de cálculo?",answer:"No. Se puede empezar por la extracción y validación de datos y acordar después cómo enviar los campos verificados al sistema actual."},
      ],
      visual:{file:"digital-forms.jpg",alt:"Demostración de ProcessSpark de un formulario convertido en registro estructurado"},
    },
    "spreadsheet-few-people": {
      seoTitle:"Cómo analizar datos de Excel con inteligencia artificial",
      description:"Analiza hojas de Excel y datos de negocio con IA, responde preguntas operativas y consulta el origen de las cifras.",
      heading:"Consulta tus datos de Excel sin esperar a que alguien prepare el informe.",
      diagnosticHeading:"Cuando Excel se convierte en un cuello de botella",
      diagnostic:[
        ["Una persona entiende la lógica","El fichero contiene fórmulas, búsquedas y pestañas que solo domina quien lo creó.","Los responsables dependen de su disponibilidad."],
        ["Informes que se quedan atrás","Una exportación semanal puede no reflejar las órdenes o trabajos abiertos de hoy.","Las decisiones se basan en datos que pueden estar desactualizados."],
        ["Definiciones distintas","Dos personas calculan los pedidos pendientes utilizando fechas o estados diferentes.","Se discuten las cifras en lugar de tomar decisiones."],
      ],
      exampleHeading:"Consulta los trabajos pendientes por cliente",
      example:"Un responsable de servicio quiere saber qué trabajos están abiertos por cliente y cuáles llevan pendientes más de un plazo determinado. Primero se acuerda qué significa abierto, qué fecha inicia el plazo y cuál es la fuente fiable. Se prueban las cifras contra un informe comprobado. Después el equipo puede formular la consulta en lenguaje natural y revisar el origen de las cifras sin pedir otra tabla dinámica a un compañero.",
      evidence:"La demo interactiva de la solución de datos permite explorar preguntas sobre datos estructurados. El objetivo es consultar los registros pertinentes, no generar cifras de memoria.",
      measure:"Registra las horas de preparación de informes recurrentes, el tiempo desde la consulta hasta la respuesta y si las cifras coinciden con las definiciones acordadas. Empieza con pocas preguntas fiables.",
      questions:[
        {question:"¿Puede la IA analizar Excel sin inventar cifras?",answer:"Utiliza cálculos sobre datos conocidos, no números generados. Comprueba los resultados frente a informes existentes y muestra el origen."},
        {question:"¿Se pueden conectar varias fuentes?",answer:"Empieza con una o dos fuentes fiables. Cruzar sistemas requiere acordar identificadores, permisos y definiciones; amplía cuando las primeras consultas funcionen bien."},
      ],
    },
    "know-how-in-heads": {
      seoTitle:"Cómo gestionar el conocimiento técnico con IA",
      description:"Haz consultables los manuales técnicos, procedimientos e históricos de trabajo con IA y reduce la dependencia de expertos individuales.",
      heading:"Encuentra respuestas técnicas sin buscar primero al experto.",
      diagnosticHeading:"Por qué cuesta acceder al conocimiento técnico",
      diagnostic:[
        ["La experiencia se va con las personas","Técnicos e ingenieros acumulan experiencia que no siempre queda en los partes de trabajo.","El siguiente equipo repite la investigación."],
        ["Manuales difíciles de consultar","La respuesta está en un PDF largo, un boletín de servicio o un parte anterior.","Se interrumpe a un compañero en lugar de buscar la evidencia."],
        ["Instrucciones desactualizadas","Conviven varias revisiones de un procedimiento en carpetas y correos.","Una respuesta aparentemente válida puede basarse en la revisión equivocada."],
      ],
      exampleHeading:"Encuentra la instrucción pertinente para una alarma",
      example:"Un técnico se encuentra con una alarma en una máquina. En lugar de buscar en varios manuales, pregunta qué significa y dónde están las instrucciones aprobadas. El asistente recupera el fragmento pertinente e indica su fuente. Si los documentos no contienen la respuesta, el técnico deriva la consulta en vez de utilizar una suposición como instrucción. Registrar la reparación finalmente realizada permite consultar esa experiencia la próxima vez.",
      evidence:"La demo interactiva de documentos muestra cómo responder preguntas con manuales y referencias aportadas. El asistente no sustituye los procedimientos aprobados ni el criterio técnico competente.",
      measure:"Mide el tiempo de búsqueda de instrucciones, las consultas repetidas a técnicos experimentados y la proporción de respuestas con una fuente verificable. Las preguntas sin respuesta ayudan a detectar lagunas documentales.",
      questions:[
        {question:"¿Puede la IA recuperar conocimiento que nunca se ha documentado?",answer:"No de forma fiable. Primero hay que recoger la experiencia en procedimientos, históricos y lecciones aprendidas. La IA facilita el acceso a esos documentos."},
        {question:"¿La respuesta puede indicar el documento de origen?",answer:"Ese es el objetivo de la búsqueda documental. Comprueba el fragmento y su revisión antes de usar una respuesta en trabajos que tengan consecuencias."},
      ],
    },
    "forms-not-filled": {
      seoTitle:"Cómo digitalizar inspecciones y partes de trabajo",
      description:"Sustituye las listas de inspección y los partes en papel por formularios digitales que recogen fotos, equipos y resultados en el lugar de trabajo.",
      heading:"Sustituye las listas de inspección en papel por formularios digitales.",
      diagnosticHeading:"Qué ocurre cuando faltan registros de inspección",
      diagnostic:[
        ["Se rellenan más tarde","El técnico completa el papel después de abandonar el equipo o las instalaciones.","Se pierden detalles de la hora, el estado o el lugar."],
        ["Evidencias dispersas","Las fotos quedan en el móvil mientras la lista de inspección se archiva en otra carpeta.","Cuesta averiguar qué se encontró."],
        ["Defectos que se quedan en papel","Un fallo queda anotado, pero nadie lo deriva al responsable de resolverlo.","El seguimiento depende de que alguien vea el parte."],
      ],
      exampleHeading:"Una inspección que detecta un defecto",
      example:"Durante una inspección de mantenimiento, un técnico detecta un componente dañado. Un formulario breve recoge el equipo, resultado, observaciones y una foto junto a la máquina. Un punto no conforme puede generar una revisión posterior y conservar el vínculo con el registro original. El diseño del formulario debe reflejar lo que realmente necesita registrar el operario, no reproducir todas las casillas de un documento antiguo.",
      evidence:"La demostración de ProcessSpark muestra un formulario digital y su registro estructurado. La solución de digitalización incluye una demo interactiva de no conformidades.",
      measure:"Compara las inspecciones realizadas con las previstas, el tiempo entre una incidencia y su revisión, los registros incompletos y las horas de transcripción. Prueba los dispositivos y la conectividad del lugar de trabajo.",
      questions:[
        {question:"¿Se pueden rellenar formularios desde el móvil o la tableta?",answer:"Sí, el planteamiento web está pensado para ambos. Prueba los dispositivos, guantes, iluminación y condiciones de red reales."},
        {question:"¿En qué se diferencian los formularios digitales y la extracción de PDF?",answer:"El formulario recoge datos en origen. La extracción lee documentos que ya existen, a menudo recibidos de terceros. Ambos procesos se complementan."},
      ],
      visual:{file:"digital-forms.jpg",alt:"Registro de formulario digital en ProcessSpark"},
    },
    "invoice-mismatch": {
      seoTitle:"Cómo detectar errores en facturas de proveedores",
      description:"Detecta descuadres de importes y diferencias entre facturas de proveedores, pedidos y albaranes antes de aprobarlas.",
      heading:"Detecta errores en facturas de proveedores antes de pagar.",
      diagnosticHeading:"Qué debes comprobar en una factura",
      diagnostic:[
        ["Importes e impuestos","Comprueba cantidades por precio, subtotal, impuestos e importe final según las reglas de la factura.","Un documento puede parecer correcto aunque no cuadren los importes."],
        ["Diferencias de precio y cantidad","Contrasta las líneas con el pedido, los precios acordados y las recepciones registradas.","Un cargo de más o una entrega pendiente puede requerir aclaración."],
        ["Referencias ausentes o ambiguas","Una factura puede incluir varios pedidos, descripciones distintas o una recepción que no se encuentra.","Una persona debe resolver las dudas antes de aprobar."],
      ],
      exampleHeading:"Una factura cuyas líneas no suman el total",
      example:"En la demostración de ProcessSpark se extraen los datos de una factura de proveedor, pero la suma de las líneas no coincide con el importe final. La discrepancia se señala para revisión en lugar de aceptar los datos automáticamente. El responsable comprueba el original y decide si corregir la extracción, pedir una factura rectificativa o aclarar un ajuste legítimo. Cuando están disponibles los pedidos y las recepciones, la revisión puede incluir también la conciliación de esas referencias.",
      evidence:"Captura real del entorno de demostración de ProcessSpark: descuadre del total de una factura marcado para revisión. No representa un ahorro medido ni un resultado de un cliente.",
      measure:"Registra minutos de revisión por factura, discrepancias por tipo y tiempo de resolución. El objetivo es centrar el esfuerzo en las excepciones manteniendo los controles de aprobación financiera.",
      questions:[
        {question:"¿Qué es la conciliación a tres bandas?",answer:"Compara factura, pedido de compra y recepción o albarán. Una diferencia de cantidad o precio debe investigarse; no implica automáticamente un cobro indebido."},
        {question:"¿La IA aprueba o paga automáticamente una factura?",answer:"No. ProcessSpark prepara y señala datos para revisión. Se mantienen los controles de aprobación y pago del equipo financiero."},
        {question:"¿Se puede comprobar una factura sin pedido de compra?",answer:"Se pueden comprobar importes y campos. Acordad controles alternativos para facturas sin pedido y derivad las excepciones al responsable."},
      ],
      visual:{file:"invoice-check.jpg",alt:"Demostración de ProcessSpark que señala un descuadre entre las líneas de una factura y su total"},
    },
    "chasing-suppliers": {
      seoTitle:"Cómo controlar la documentación de proveedores",
      description:"Controla documentos pendientes, caducidades de certificados y documentación de proveedores sin tener que reclamarla repetidamente por correo.",
      heading:"Identifica qué documentos de proveedores necesitan atención.",
      diagnosticHeading:"Dónde falla el control de documentación de proveedores",
      diagnostic:[
        ["Documentos en el correo","Certificados, seguros e información de proveedores llegan en distintos hilos.","Cuesta localizar la evidencia vigente."],
        ["Caducidades inadvertidas","Un certificado era válido cuando se recibió, pero ya ha caducado.","Compras puede descubrirlo justo al necesitar un pedido."],
        ["Solicitudes repetidas","Se vuelve a pedir el mismo documento o el estado de una factura porque no hay una visión compartida.","Ambas partes dedican tiempo a correos de seguimiento."],
      ],
      exampleHeading:"Detecta un certificado de proveedor vencido",
      example:"En la demostración de ProcessSpark, un proveedor de ejemplo presenta un indicador rojo. Al abrir su documentación aparece un documento vencido. Compras puede identificar qué evidencia necesita actualizar, pedirla y revisar el nuevo documento sin buscar en el histórico de correo. Primero se definen los documentos exigidos por categoría de proveedor y qué significa vigente: una caducidad requiere investigación, no constituye por sí sola una decisión legal o de calidad.",
      evidence:"Captura de un proveedor de ejemplo en ProcessSpark: el estado documental hace visible un registro vencido. El autoservicio del proveedor puede reducir solicitudes repetidas de documentos y estado de facturas.",
      measure:"Mide documentos exigidos pendientes, registros vencidos, tiempo para obtener evidencias actualizadas y consultas repetidas. Evalúa si el proceso compartido reduce el seguimiento manual.",
      questions:[
        {question:"¿Se pueden controlar las caducidades de certificados?",answer:"Sí, si se capturan las fechas relevantes y se acuerdan las reglas de estado. Una persona revisa la documentación ambigua."},
        {question:"¿Un portal equivale a homologar un proveedor?",answer:"No. El portal recoge y comparte información. La homologación depende de los requisitos de compras, calidad y cumplimiento de la empresa."},
      ],
      visual:{file:"supplier-documents.jpg",alt:"Documentación de un proveedor de ejemplo con registro vencido en ProcessSpark"},
    },
    "slow-quotes": {
      seoTitle:"Cómo agilizar la elaboración de presupuestos comerciales",
      description:"Reduce el tiempo de elaboración de presupuestos extrayendo solicitudes, aplicando tarifas y descuentos y preparando borradores para revisión.",
      heading:"Reduce el tiempo entre una solicitud y una oferta.",
      diagnosticHeading:"Por qué preparar presupuestos comerciales lleva tanto tiempo",
      diagnostic:[
        ["Solicitudes en distintos formatos","La consulta llega por correo, PDF o Excel con varias líneas de artículos.","Ventas debe interpretar y volver a introducir los datos."],
        ["Precios calculados a mano","Se comprueban por separado códigos, tarifas, tramos de cantidad y descuentos.","Un error puede reducir el margen o exigir rehacer la oferta."],
        ["Excepciones que frenan toda la consulta","Un código poco claro o una petición especial retrasa líneas sencillas.","El cliente espera mientras el equipo resuelve los detalles."],
      ],
      exampleHeading:"Una solicitud con varios artículos y una tarifa existente",
      example:"Un distribuidor recibe una consulta de varios productos de catálogo. Se extraen referencias y cantidades, se relacionan con la tarifa y se aplican los descuentos acordados para ese cliente. Se señalan los códigos sin coincidencia o ambiguos en lugar de inventar un precio. Se prepara un borrador con el origen de cada importe. El comercial comprueba la adecuación técnica, plazos y excepciones antes de enviar. Es distinto de presupuestar un trabajo a medida sin tarifa, donde se necesitan supuestos y el criterio de quien estima.",
      evidence:"La demo interactiva de ofertas de la solución muestra cómo pasar de la consulta al borrador valorado. Es una demostración del proceso, no una promesa de tiempos de respuesta.",
      measure:"Mide el tiempo desde la solicitud hasta el primer borrador y el envío aprobado, las correcciones por errores de precio y la proporción de consultas con excepciones. Compara peticiones similares durante el piloto.",
      questions:[
        {question:"¿Qué diferencia hay entre gestionar una RFQ y preparar una oferta?",answer:"La RFQ recoge e interpreta la solicitud de oferta; la oferta prepara la respuesta comercial con precios y condiciones. Se pueden conectar ambos pasos sin enviar nada antes de aprobar."},
        {question:"¿Se pueden automatizar presupuestos de productos a medida?",answer:"El catálogo con tarifa es un buen punto de partida. Un producto a medida suele necesitar estimación y revisión técnica, no solo búsqueda de precios."},
        {question:"¿El equipo comercial conserva la aprobación final?",answer:"Sí. El borrador se prepara para que una persona compruebe importe, alcance y condiciones antes del envío."},
      ],
    },
    "machine-stops": {
      seoTitle:"Cómo detectar anomalías en equipos industriales",
      description:"Monitoriza lecturas de equipos y recibe avisos cuando salen de los límites acordados para identificar posibles anomalías con antelación.",
      heading:"Detecta lecturas anómalas antes de una parada.",
      diagnosticHeading:"Por qué pasan desapercibidas las anomalías de los equipos",
      diagnostic:[
        ["Comprobaciones espaciadas","El operario anota presión, temperatura o vibración únicamente en rondas programadas.","Una variación entre rondas puede quedar oculta."],
        ["Datos sin contexto","Las lecturas están en pantallas o ficheros separados sin un rango de funcionamiento útil.","Cuesta distinguir qué lecturas merecen atención."],
        ["Alertas sin responsable","Se supera un límite pero no está claro quién responde ni dónde registrar la investigación.","El aviso puede no traducirse en una actuación."],
      ],
      exampleHeading:"Una lectura de presión fuera del rango acordado",
      example:"En un sistema de bombeo, ingeniería define un rango de presión aceptable durante el funcionamiento normal. Se integran las lecturas pertinentes en una vista compartida y se configura un aviso ante una desviación sostenida, teniendo en cuenta el arranque normal. Mantenimiento puede revisar la tendencia, compararla con el estado de operación y decidir si investigar. El aviso no es un diagnóstico, un enclavamiento de seguridad ni una predicción de vida útil.",
      evidence:"La solución de sensores e IoT de ProcessSpark se centra en lecturas en directo y umbrales acordados. La conectividad, calidad de señal y alertas deben probarse con los equipos reales.",
      measure:"Registra condiciones anómalas relevantes detectadas, tiempo entre aviso y revisión y alertas innecesarias. Ajusta los umbrales con ingeniería en lugar de asumir que más avisos equivalen a mejor monitorización.",
      questions:[
        {question:"¿La monitorización por umbrales es mantenimiento predictivo?",answer:"No necesariamente. Los umbrales señalan lecturas anómalas. La predicción requiere demostrar que un modelo anticipa un modo de fallo concreto; aquí no se promete esa capacidad."},
        {question:"¿Es necesario cambiar sensores o PLC existentes?",answer:"No necesariamente. Hay que evaluar interfaces, señales y acceso con el responsable del equipo. Algunos sistemas requieren instrumentación o integración adicional."},
      ],
    },
  },
});
