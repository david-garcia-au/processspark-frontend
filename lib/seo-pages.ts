import { commercial } from "./i18n/br-commercial";
import { isUS, type Locale } from "@/lib/i18n/config";
import { mx } from "./i18n/mx";
import { us } from "@/lib/i18n/us";

/**
 * Title and description of every indexed page, in one place. Pages, share
 * cards, the sitemap and llms.txt all read this table.
 *
 * Titles: 45 characters at most, because " | ProcessSpark" is added. Lead with
 * the searched phrase. Descriptions: 70 to 160 characters. In English avoid
 * words the US and Australia spell differently (digitise, catalogue, labour,
 * analyse, organise). Evidence: docs/seo-page-ownership.md.
 */
type Seo = [title: string, description: string];
type Entry = { en: Seo; es: Seo };

const e = (en: Seo, es: Seo): Entry => ({ en, es });

export const seoPages = {
  // Solutions and services
  "/solutions/crm-manufacturers": e(
    ["CRM for Manufacturers", "A CRM for manufacturers and industrial suppliers. Keep every customer’s emails, quotes, orders and projects together, and follow up before the deal goes quiet."],
    ["CRM para pymes industriales", "Un CRM para pymes industriales. Reúne los correos, las ofertas, los pedidos y los proyectos de cada cliente, y haz seguimiento antes de que se enfríe la venta."]),
  "/solutions/email-automation": e(
    ["AI Email Automation for Business", "AI email automation that sorts incoming messages, alerts the right person and prepares the next step, from a draft quote to a follow-up task. You decide."],
    ["Automatización de correos con IA", "Automatización de correos con IA: clasifica los mensajes, avisa a la persona adecuada y prepara el siguiente paso, desde una oferta hasta una tarea."]),
  "/solutions/social-media": e(
    ["Social Media Management for Manufacturers", "Social media management for companies without a marketing team. Post to LinkedIn, Instagram, YouTube and more from one place."],
    ["Gestión de redes sociales para pymes", "Gestión de redes sociales para pymes. Publica en LinkedIn, Instagram, YouTube y otras desde un solo sitio, sin compartir contraseñas."]),
  "/solutions/health-safety": e(
    ["Safety Management Software and SWMS", "Safety management software for site and factory teams. Report hazards, prepare SWMS, run toolbox talks and keep every signature, in one place and on any device."],
    ["Software PRL para pymes", "Software PRL para pymes. Avisa de riesgos, prepara procedimientos de trabajo, registra charlas de seguridad y guarda cada firma desde cualquier dispositivo."]),
  "/solutions/job-management": e(
    ["Job Management Software", "Job management software for installers, contractors and service teams. Plan people day by day and keep quotes, purchases, safety records and invoices together."],
    ["Gestión de proyectos para pymes", "Software de gestión de proyectos para instaladores y equipos de servicio. Planifica a las personas y reúne ofertas, compras, seguridad y facturas."]),
  "/solutions/production-tracking": e(
    ["Production Tracking Software", "Production tracking and traceability software for manufacturers. See where every unit is, what went into it, who built it and which checks it passed."],
    ["Sistema MES para pymes industriales", "Sistema MES para pymes: controla cada orden de fabricación y la trazabilidad de cada unidad, con sus piezas, sus controles y la persona que la montó."]),
  "/solutions/purchasing": e(
    ["Purchase Order Software", "Purchase order software for SMEs. Approve requests, compare supplier quotes, inspect deliveries and match each invoice to what actually arrived."],
    ["Gestión de proveedores y compras", "Software de compras y homologación de proveedores para pymes. Aprueba solicitudes, compara ofertas, inspecciona entregas y concilia cada factura."]),
  "/solutions/time-attendance": e(
    ["Time and Attendance Software", "Time and attendance software for field and factory teams. Clock in, split hours by project, request leave and approve the whole team’s week in one place."],
    ["Software de control horario", "Software de control horario para pymes. Ficha la entrada y la salida, reparte las horas por proyecto, pide vacaciones y aprueba la semana del equipo."]),
  "/solutions/training-skills": e(
    ["Training Matrix Software", "Training matrix software for manufacturers and field teams. See who is trained for each task, draft exams from your procedures and renew skills in time."],
    ["Matriz de competencias y formación", "Software de formación con matriz de competencias. Consulta quién está formado para cada tarea, crea exámenes con tus procedimientos y renueva a tiempo."]),
  "/services/ai-consulting": e(
    ["AI Consulting and Automation Services", "AI consulting and automation services for SMEs. Find out which jobs AI can help with, test one on your own examples and measure the result."],
    ["Consultoría de IA para pymes", "Consultoría de IA y automatización para pymes. Descubre qué tareas puede mejorar la IA, prueba una con tus propios ejemplos y mide el resultado."]),
  "/services/custom-software": e(
    ["Custom Software Development Services", "Custom software development for SMEs. Replace the spreadsheet only one person understands with a simple web application built around how you work."],
    ["Desarrollo de software a medida", "Desarrollo de software a medida y aplicaciones web para pymes. Sustituye la hoja de cálculo que solo entiende una persona por un programa sencillo."]),
  "/services/implementation": e(
    ["Software Implementation Services", "Software implementation for SMEs. Start with one team, bring your data across, train people on real work and measure the result before you expand."],
    ["Implantación de software para pymes", "Implantación de software para pymes. Empieza con un equipo, trae tus datos, forma a las personas con trabajo real y mide el resultado antes de ampliar."]),
  "/services/integration": e(
    ["Systems Integration Services", "Systems integration services for SMEs. Connect your email, spreadsheets, accounting and production records so the same order isn’t typed four times."],
    ["Integración de sistemas para pymes", "Integración de sistemas para pymes. Conecta el correo, las hojas de cálculo, la contabilidad y la producción para no escribir cuatro veces el mismo pedido."]),
  // Solutions that already had a page
  "/solutions/quotes-rfqs": e(
    ["Manufacturing Quoting Software with AI", "Quoting software for manufacturers and distributors. AI reads each RFQ email and drafts a quote from your price list and customer discounts. You approve it."],
    ["Software de presupuestos comerciales", "Software de presupuestos para fabricantes y distribuidores. La IA lee cada solicitud y prepara la oferta con tu tarifa y tus descuentos. Tú la apruebas."]),
  "/solutions/invoice-bookkeeping": e(
    ["3-Way Invoice Matching Software", "Invoice matching software for SMEs. Compare each supplier invoice with the order and the delivery, and see what doesn’t match before you pay."],
    ["Automatización de facturas de proveedores", "Automatiza las facturas de proveedores: lectura OCR, conciliación con pedidos y albaranes, y aviso de diferencias antes de pagar. Tu equipo aprueba."]),
  "/solutions/estimating-bids": e(
    ["AI Estimating Software for Custom Work", "AI estimating software set up around your past jobs. Find similar past work, draft the estimate and list every assumption. Your estimator makes the final call."],
    ["Presupuestos a medida y licitaciones con IA", "Prepara presupuestos a medida y licitaciones con IA. Encuentra trabajos parecidos, redacta un primer presupuesto y enumera los supuestos. Tú decides."]),
  "/solutions/customer-portal": e(
    ["Customer Portal Software", "Customer portal software built around your own systems. Customers check orders, deliveries and invoices or send documents themselves, so you get fewer calls."],
    ["Portal del cliente B2B para pymes", "Portal del cliente B2B a medida de tus sistemas. Tus clientes consultan pedidos, entregas y facturas y suben documentos sin tener que llamarte."]),
  "/solutions/supplier-portal": e(
    ["Supplier Portal Software", "Supplier portal software built around how you work. Vendors check invoice status, see what is missing and upload certificates without emailing you."],
    ["Portal de proveedores para pymes", "Portal de proveedores a medida. Tus proveedores consultan sus facturas, ven qué falta y suben certificados. Menos correos y menos llamadas."]),
  "/solutions/contractor-portal": e(
    ["Contractor Management and Compliance Software", "Contractor management software built for your sites. Collect insurance, permits and inductions, track expiry dates and see who is cleared to start work."],
    ["Software CAE y gestión documental", "Software CAE adaptado a tus centros. Reúne la documentación CAE de cada contratista, controla las caducidades y comprueba quién puede entrar."]),
  "/solutions/digitise-paperwork": e(
    ["Digital Forms Software for Field Teams", "Digital forms software for inspections, checklists and job sheets. Fill them in on a phone or tablet, turn paper forms into web forms and stop retyping."],
    ["Formularios digitales y partes de trabajo", "Formularios digitales para inspecciones y partes de trabajo. Rellénalos en el móvil o la tableta, convierte los de papel y deja de pasarlos a mano."]),
  "/solutions/quality-management": e(
    ["Non-Conformance Report (NCR) Software", "Non-conformance report software for manufacturers. Record defects with photos, hold affected parts, find the cause and follow each corrective action to close."],
    ["Software de no conformidades", "Software de no conformidades para fabricantes. Registra el defecto con fotos, retén las piezas, busca la causa y sigue las acciones correctivas."]),
  "/solutions/iso-9001": e(
    ["ISO 9001 Software for Small Manufacturers", "Software that supports ISO 9001 in small manufacturers. Training, suppliers, calibration and defects leave their own evidence, ready when the auditor asks."],
    ["Software ISO 9001 para pymes industriales", "Software para apoyar la ISO 9001 en pymes industriales. Formación, proveedores, calibración y no conformidades, con la evidencia lista para la auditoría."]),
  "/solutions/sensors-iot": e(
    ["Machine Monitoring System and Alerts", "Machine monitoring built around your equipment. See pressure, temperature and vibration in one view and alert someone when a reading leaves its range."],
    ["IoT industrial: monitorización de máquinas", "IoT industrial a medida de tus equipos. Consulta presión, temperatura y vibración en una vista y avisa a alguien cuando una lectura se sale de rango."]),
  "/solutions/employee-service-desk": e(
    ["HR Help Desk Software with AI", "HR help desk software that answers staff questions from your own policies and shows the source. Requests go to the right person, and so does anything unclear."],
    ["Portal del empleado con IA", "Portal del empleado con IA: responde las dudas del equipo con tus propias normas y muestra la fuente. Las solicitudes llegan a la persona adecuada."]),
  "/solutions/talk-to-your-documents": e(
    ["AI Knowledge Base for Manuals and Documents", "An AI knowledge base built from your own manuals, procedures and job records. Ask in plain words and get the answer with the page it came from."],
    ["Base de conocimiento con IA para empresas", "Base de conocimiento con IA a partir de tus manuales, procedimientos y trabajos. Pregunta con tus palabras y recibe la respuesta con su página."]),
  "/solutions/talk-to-your-data": e(
    ["AI Data Analysis for Excel and Databases", "AI data analysis for people who don’t write reports. Ask a question about your spreadsheets or systems and see the number and the records behind it."],
    ["Análisis de datos con IA para pymes", "Análisis de datos con IA: pregunta a tus hojas de Excel y a tus programas con tus palabras y comprueba la cifra y los registros de los que sale."]),

  // Industries
  "/industries": e(
    ["Software for Manufacturing and Service Firms", "Practical software for manufacturers, equipment maintenance companies and accounting firms. See the everyday problems we solve in your industry."],
    ["Software por sector: industria y servicios", "Software para fabricantes, empresas de mantenimiento y despachos contables. Descubre qué problemas del día a día resolvemos en tu sector."]),
  "/industries/manufacturing": e(
    ["Manufacturing Software for SMEs", "Manufacturing software for SMEs: quotes, production tracking, quality, purchasing and training in one place. Start with one process."],
    ["Software para fábricas y pymes industriales", "Software industrial para pymes: ofertas, órdenes de fabricación, calidad, compras y formación en un mismo sitio. Empieza por un solo proceso."]),
  "/industries/equipment-maintenance": e(
    ["Equipment Maintenance Software", "Equipment maintenance software for service companies. Digital job sheets, preventive maintenance checklists and a searchable history for every machine."],
    ["Software de mantenimiento de equipos", "Software de mantenimiento de equipos para empresas de servicio. Partes de trabajo digitales, mantenimiento preventivo e historial de cada máquina."]),
  "/industries/accounting-firms": e(
    ["Accounting Automation Software for Firms", "Accounting automation for firms and bookkeepers. Collect client documents without chasing, read invoices and check them before they reach the books."],
    ["Software para asesorías y despachos", "Software para asesorías y despachos contables. Recoge la documentación de tus clientes sin perseguirlos y revisa las facturas antes de contabilizarlas."]),

  // Main pages
  "/pricing": e(
    ["Software Pricing for SMEs", "Approximate ProcessSpark pricing by module and user. Subscriptions include three operational users. Ask for a personalised quote."],
    ["Precios del software para pymes", "Precios orientativos de ProcessSpark por módulo y usuario. La suscripción incluye tres usuarios operativos. Pide tu presupuesto."]),
  "/platform": e(
    ["Business Management Software Platform", "One business management platform for SMEs: CRM, quotes, purchasing, production, quality, training, time and projects. Use only what you need."],
    ["Plataforma de gestión para pymes", "Una plataforma de gestión para pymes: CRM, ofertas, compras, producción, calidad, formación, control horario y proyectos. Usa solo lo que necesitas."]),
  "/solutions": e(
    ["Business Operations Software Solutions", "Business operations software for SMEs. Practical solutions for sales, finance, production, people and data. Start with one."],
    ["Software de gestión empresarial para pymes", "Software de gestión empresarial para pymes. Soluciones prácticas para ventas, finanzas, producción, personas y datos. Empieza por una."]),
  "/services": e(
    ["AI Automation and Integration Services", "AI automation services for SMEs: consulting, implementation, systems integration and custom software. Start small and measure the result."],
    ["Servicios de automatización con IA", "Servicios de automatización con IA para pymes: consultoría, implantación, integración de sistemas y software a medida. Empieza por algo pequeño."]),
  "/about": e(
    ["About Us: Manufacturing and IT Experience", "Meet ProcessSpark: more than 40 years of combined experience in manufacturing, process engineering and IT, with teams in Australia and Spain."],
    ["Sobre nosotros: industria y tecnología", "Conoce ProcessSpark: más de 40 años de experiencia combinada en fabricación, ingeniería de procesos y tecnología, en España y Australia."]),
  "/partners": e(
    ["Partner Programme for Consultants & Advisers", "Join the ProcessSpark partner programme. Introduce a client, charge for your own services and earn a commission on their software subscription."],
    ["Programa de partners para consultores", "Programa de partners de ProcessSpark. Presenta a un cliente, cobra por tus propios servicios y gana una comisión por su suscripción al software."]),
  "/demos": e(
    ["Interactive Software Demos", "Try 15 interactive software demos without booking a call. Follow a quote, an invoice check, a factory job or a leave request from start to finish."],
    ["Demos interactivas de software", "Prueba 15 demos interactivas de software sin reservar una llamada. Sigue una oferta, una factura, una orden de fabricación o unas vacaciones."]),
  "/privacy": e(
    ["Privacy Policy", "How ProcessSpark handles the personal data you share through this website: what we collect, why, how long we keep it and how to contact us."],
    ["Política de privacidad", "Cómo trata ProcessSpark los datos personales que compartes en esta web: qué recogemos, para qué, cuánto tiempo los guardamos y cómo contactarnos."]),

  // Problems
  "/problems": e(
    ["Business Process Automation Examples", "Twenty business process automation examples from real working days: late quotes, wrong invoices, lost forms and repeat faults. Which one is yours?"],
    ["Ejemplos de automatización de procesos", "Veinte ejemplos de automatización de procesos del día a día: ofertas que tardan, facturas erróneas, partes perdidos y averías repetidas."]),
  "/problems/retyping-paper": e(
    ["How to Extract Data from PDFs Automatically", "Learn how to extract data from PDFs and scanned documents without retyping it, check the result and send it to the spreadsheet or system you already use."],
    ["Cómo extraer datos de PDF automáticamente", "Aprende a extraer datos de PDF y documentos escaneados sin volver a escribirlos, a comprobar el resultado y a enviarlo a tu sistema."]),
  "/problems/spreadsheet-few-people": e(
    ["AI for Excel: Get Answers from Spreadsheets", "How to use AI with Excel when only one person understands the spreadsheet. Get answers in plain words and check the figures behind them."],
    ["IA para Excel: pregunta a tus datos", "Cómo usar la inteligencia artificial con Excel cuando solo una persona entiende la hoja. Pregunta con tus palabras y comprueba las cifras."]),
  "/problems/know-how-in-heads": e(
    ["Knowledge Retention: Capture Know-How", "What happens when your best technician leaves? A practical guide to knowledge retention: capture tribal knowledge and make it easy for the team to find."],
    ["Transferencia de conocimiento en la empresa", "¿Qué pasa cuando se va tu mejor técnico? Guía práctica de transferencia de conocimiento: recoge lo que sabe y haz que el equipo lo encuentre."]),
  "/problems/forms-not-filled": e(
    ["How to Replace Paper Inspection Checklists", "Paper checklists filled in later, or never? See how to move inspections and job sheets to a phone or tablet, with photos, times and names included."],
    ["Cómo digitalizar los partes de trabajo", "¿Partes de trabajo que se rellenan tarde o nunca? Cómo pasar inspecciones y partes al móvil o la tableta, con fotos, hora y nombre incluidos."]),
  "/problems/invoice-mismatch": e(
    ["How to Find Supplier Invoice Discrepancies", "Which invoice discrepancies should you look for, and how do you catch them before paying? Check totals, prices, quantities and deliveries step by step."],
    ["Cómo detectar errores en facturas", "Qué errores buscar en las facturas de proveedores y cómo detectarlos antes de pagar: totales, precios, cantidades y entregas, paso a paso."]),
  "/problems/chasing-suppliers": e(
    ["How to Track Supplier Certificate Expiry", "How to keep track of supplier certificates, insurance and missing documents without chasing people by email, and spot what is about to expire."],
    ["Cómo controlar la caducidad de documentos", "Cómo controlar certificados, seguros y documentación de proveedores sin perseguir a nadie por correo, y ver qué está a punto de caducar."]),
  "/problems/slow-quotes": e(
    ["How to Respond to RFQs Faster", "Quotes taking days? See where an RFQ gets stuck, which steps you can automate and what a person should still check before the quote goes out."],
    ["Cómo preparar ofertas más rápido", "¿Tardas días en enviar una oferta? Descubre dónde se atasca cada solicitud, qué pasos puedes automatizar y qué debe revisar una persona."]),
  "/problems/machine-stops": e(
    ["How to Reduce Machine Downtime", "Some stoppages give a warning first. See how to reduce machine downtime by watching the right readings and alerting someone who can act on them."],
    ["Cómo reducir las paradas de máquina", "Algunas paradas avisan antes. Cómo reducir las paradas no planificadas vigilando las lecturas adecuadas y avisando a quien puede actuar."]),

  // Resources
  "/resources": e(
    ["Process Automation Guides and Demos", "Free guides, worked examples and interactive demos on process automation for manufacturers and service companies. No sign-up needed."],
    ["Guías y recursos de automatización", "Guías gratuitas, ejemplos y demos interactivas sobre automatización de procesos para pymes industriales y de servicios. Sin registro."]),
  "/resources/articles": e(
    ["How-To Guides for Process Automation", "Step-by-step guides to automating quotes, invoices, non-conformance reports, traceability and maintenance checks, with worked examples and checklists."],
    ["Artículos sobre automatización de procesos", "Guías paso a paso para automatizar ofertas, facturas, no conformidades, trazabilidad y mantenimiento, con ejemplos y listas de comprobación."]),
  "/resources/downloads": e(
    ["Free Process Improvement Guides (PDF)", "Five free two-page PDF guides: shop floor visibility, team know-how, paperwork, handovers and traceability. Download them without filling in a form."],
    ["Guías gratuitas de mejora de procesos (PDF)", "Cinco guías PDF gratuitas de dos páginas: visibilidad en planta, conocimiento, papeleo, relevos y trazabilidad. Descárgalas sin formularios."]),
  "/resources/cybersecurity": e(
    ["Data Security and Recovery", "How ProcessSpark protects your business data: separate customer data, encryption, two-step sign-in and recovery to any second in the last 35 days."],
    ["Seguridad y protección de datos", "Cómo protege ProcessSpark los datos de tu empresa: datos separados, cifrado, acceso en dos pasos y recuperación a cualquier segundo de 35 días."]),
  "/resources/articles/automate-rfqs": e(
    ["RFQ Automation: A Step-by-Step Guide", "Automate the RFQ process without losing control: measure the delay, read the request, check prices and send exceptions to a person. With a checklist."],
    ["Qué es una RFQ y cómo automatizarla", "Qué significa RFQ y cómo automatizar las solicitudes de oferta sin perder el control: mide el retraso, comprueba precios y separa las excepciones."]),
  "/resources/articles/automate-supplier-invoice-verification": e(
    ["How to Automate Invoice Processing", "How to automate invoice processing step by step: read each invoice, compare it with orders and receipts, and review only the exceptions. With a checklist."],
    ["Cómo automatizar facturas de proveedores", "Cómo automatizar las facturas de proveedores paso a paso: lectura, comparación con pedidos y albaranes, y revisión de las excepciones."]),
  "/resources/articles/manufacturing-processes-to-automate": e(
    ["7 Manufacturing Processes to Automate", "Seven examples of manufacturing process automation you can start without replacing your ERP, from quotes and invoices to traceability and quality."],
    ["7 procesos de fabricación para automatizar", "Siete ejemplos de automatización industrial que puedes empezar sin cambiar de ERP, desde ofertas y facturas hasta trazabilidad y calidad."]),
  "/resources/articles/digitise-non-conformance-management": e(
    ["Non-Conformance Report: Example and Steps", "What to write in a non-conformance report, with a worked example. Record the evidence, contain the problem, find the cause and check the corrective action."],
    ["Informe de no conformidad: ejemplo y pasos", "Qué incluir en un informe de no conformidad, con un ejemplo. Registra las evidencias, contén el problema, busca la causa y comprueba la acción."]),
  "/resources/articles/digital-production-traceability": e(
    ["Manufacturing Traceability: A Practical Guide", "How to move from paper job cards to digital manufacturing traceability. Decide what to record, link lots and serial numbers, and test a recall."],
    ["Trazabilidad en la industria: guía práctica", "Cómo pasar de la hoja de ruta en papel a la trazabilidad digital. Decide qué registrar, vincula lotes y números de serie, y prueba una retirada."]),
  "/resources/articles/digital-maintenance-inspections": e(
    ["Digital Maintenance Checklists: A Guide", "How to turn a preventive maintenance checklist into a digital inspection that reports defects on the spot and makes sure someone follows them up."],
    ["Mantenimiento preventivo: listas digitales", "Cómo convertir una lista de mantenimiento preventivo en una inspección digital que avisa de los defectos al momento y asigna el seguimiento."]),
  "/resources/articles/iso-9001-2026-changes": e(
    ["ISO 9001:2026 Changes and What to Do", "What changes in ISO 9001:2026, clause by clause and in plain words, what stays the same, the deadlines to 2029 and what a small company should do first."],
    ["ISO 9001 2026: cambios y qué hacer", "Qué cambia en la ISO 9001:2026, apartado por apartado y sin tecnicismos, qué sigue igual, los plazos hasta 2029 y qué hacer primero en una pyme."]),
  "/resources/articles/ai-business-process-automation-guide": e(
    ["AI Process Automation: Where to Start", "A practical guide to AI process automation. Choose one process, measure it, run a small pilot and decide with real numbers."],
    ["IA para pymes: por dónde empezar", "Guía práctica de inteligencia artificial para empresas pequeñas. Elige un proceso, mídelo, haz un piloto pequeño y decide con datos reales."]),
} satisfies Record<string, Entry>;

/** Pages with their own US copy. Only these are offered to Google as /en-us;
 * every other US page names the English one as the original. */
export const usSeo: Partial<Record<keyof typeof seoPages, Seo>> = {
  "/problems": [
    "20 Workflow Automation Examples for SMBs",
    "Explore 20 everyday delays in purchasing, production and field service. Find a manual step your team can automate and see how to measure the change."],
  "/problems/retyping-paper": [
    "Stop Retyping Packing Slips and PDFs",
    "Extract PO numbers and quantities from scanned packing slips. Compare the results with the original before entering them into your receiving records."],
  "/problems/spreadsheet-few-people": [
    "Get Answers From Excel Without the Expert",
    "Find out which work orders are late without waiting for the person who built the spreadsheet. Ask a question and check the rows behind the answer."],
  "/problems/know-how-in-heads": [
    "How to Capture Maintenance Know-How",
    "Keep repair notes, photos and equipment manuals searchable so a new technician can find what worked on the last service call."],
  "/problems/forms-not-filled": [
    "Replace Paper Checklists on Service Calls",
    "Replace paper checklists with phone-based inspections. See how to capture photos, flag missing details and keep a record for each service call."],
  "/problems/invoice-mismatch": [
    "How to Catch Vendor Invoice Discrepancies",
    "Compare vendor bills with purchase orders and receipts. Catch duplicate invoices, incorrect unit prices and charges for items still on back order."],
  "/problems/chasing-suppliers": [
    "Track Vendor Insurance and Certificate Dates",
    "Keep vendor certificates of insurance and qualifications current. Set renewal reminders and see which documents still need review before work starts."],
  "/problems/slow-quotes": [
    "How to Cut RFQ Response Time in a Job Shop",
    "See where RFQs stall between the inbox and estimating. Separate repeat parts from custom work and give estimators a draft they can verify."],
  "/problems/machine-stops": [
    "How to Spot Early Signs of Machine Downtime",
    "Use equipment readings to spot changes before a line stops. Start with one recurring fault and decide which readings need a maintenance review."],
  "/platform": [
    "Business Process Automation Platform for SMBs",
    "Follow a customer PO from sales to shipping. Give buyers, production leads and quality teams one place to check the status of each order."],
  "/solutions": [
    "Workflow Automation Solutions for SMBs",
    "Find software for the work slowing down your team, from estimating jobs and matching invoices to documenting defects and tracking training."],
  "/industries": [
    "Industry Software for Small Businesses",
    "Explore workflows for US manufacturers, field service teams and accounting firms. See how each team handles orders, inspections and client paperwork."],
  "/services": [
    "Business Automation Services for SMBs",
    "Get help choosing an AI use case, connecting business systems or rolling out a new workflow. Start with one process and a clear way to measure results."],
  "/partners": [
    "Software Partner Program for US Consultants",
    "Help clients put your recommendations to work. Keep your consulting fees and earn software commissions through the ProcessSpark partner program."],
  "/solutions/digitise-paperwork": [
    "Digital Inspection Forms and Checklists",
    "Replace paper checklists with mobile inspection forms. Capture photos and job details at the work site and review completed records back at the office."],
  "/solutions/training-skills": [
    "Employee Training and Skills Matrix Software",
    "See who can run each operation, track certificate expiration dates and check operator qualifications before a work order starts."],
  "/solutions/time-attendance": [
    "Time Clock and Timesheet Approval Software",
    "Let employees clock in from a browser. Review missing punches and breaks, approve weekly timesheets and export hours for payroll."],
  "/solutions/purchasing": [
    "Purchase Order Management Software for SMBs",
    "Approve purchases, track partial deliveries and check vendor invoices against purchase orders and receiving records before payment."],
  "/solutions/iso-9001": [
    "ISO 9001 Audit Evidence Software",
    "Find training records, inspection results and corrective actions by job. Show auditors who performed the work and how your team verified it."],
  "/solutions/job-management": [
    "Job Scheduling Software for Field Crews",
    "Schedule technicians and subcontractors, spot time-off conflicts and give crews the site details and checklists they need for each job."],
  "/solutions/contractor-portal": [
    "Contractor Document Management Portal",
    "Collect certificates of insurance, permits and orientation records before contractors arrive. Flag missing paperwork for your site team to review."],
  "/solutions/email-automation": [
    "AI Email Routing for Shared Inboxes",
    "Sort incoming email by request type, route messages to the right team and review drafted replies before they go to customers."],
  "/solutions/estimating-bids": [
    "Job Estimating and Bid Software",
    "Use completed jobs to draft estimates for custom work. Review labor hours, materials and scope before sending a bid to a customer."],
  "/solutions/sensors-iot": [
    "Industrial Equipment Monitoring Software",
    "Track pressure, temperature and vibration across your equipment. See readings outside your operating limits and investigate the cause."],
  "/solutions/social-media": [
    "Social Media Scheduling for Small Teams",
    "Schedule posts for LinkedIn, Instagram and YouTube. Give teammates access to publish company updates without sharing account passwords."],
  "/solutions/talk-to-your-data": [
    "AI Business Data Analysis for SMBs",
    "Ask which jobs ran late or which orders are open. Check the records behind each answer using your existing access permissions."],
  "/solutions/talk-to-your-documents": [
    "AI Document Search for Operations Teams",
    "Find answers in equipment manuals, contracts and procedures. Open the source document to verify details before acting on an AI response."],
  "/services/custom-software": [
    "Custom Business Software Development",
    "Replace a hard-to-maintain spreadsheet with a web app built around your workflow. Agree on screens, rules and integrations before development."],
  "/services/implementation": [
    "Business Software Implementation Services",
    "Pilot one workflow with one team. Plan data migration, train users and compare results before rolling ProcessSpark out to other departments."],
  "/services/integration": [
    "Business Systems Integration Services",
    "Connect order entry, purchasing and accounting workflows. Check API access, file formats and permissions before committing to an integration."],
  "/industries/manufacturing": [
    "Manufacturing Workflow Software for SMBs",
    "Track work orders from quote to shipment. See what’s running, what’s on hold and which parts are missing on your shop floor."],
  "/solutions/quality-management": [
    "Nonconformance Management Software for SMBs",
    "Document defects, put parts on hold and assign corrective actions. Track each NCR from receiving inspection through verification."],
  "/industries/equipment-maintenance": [
    "Work Order Software for Maintenance Teams",
    "Work order software for equipment service companies. Send the right tech, see the full history of every machine and invoice the job the day it’s done."],
  "/resources/articles/digital-maintenance-inspections": [
    "Preventive Maintenance Checklist with Example",
    "A preventive maintenance checklist you can copy, with a worked pump example, how often to check each item, and how to make sure every problem gets fixed."],
  "/industries/accounting-firms": [
    "Accounting Automation Software for CPA Firms",
    "Accounting automation software for CPA firms and bookkeepers. Collect client documents without chasing, read invoices and check them before they hit the books."],
  "/services/ai-consulting": [
    "AI Automation Consultants for Industrial SMBs",
    "AI automation consultants who know the shop floor. Test one job on your own examples, measure the result and decide with real numbers. The first call is free."],
  "/solutions/invoice-bookkeeping": [
    "3-Way Match Software for Vendor Invoices",
    "3-way match software for AP teams. Compare every vendor invoice with the PO and the receiving record, and see what doesn’t agree before you pay."],
  "/solutions/supplier-portal": [
    "Supplier Portal Software for AP Teams",
    "Supplier portal software built around your AP process. Vendors check invoice status, upload W-9s and insurance certificates, and stop filling your inbox."],
  "/solutions/customer-portal": [
    "Customer Portal Software for B2B Companies",
    "Customer portal software for B2B companies. Customers look up orders, invoices and documents on their own, any time of day, and your phone rings less."],
  "/solutions/crm-manufacturers": [
    "CRM for Manufacturing Companies",
    "A CRM for manufacturing companies that quote before they sell. Keep emails, quote revisions, purchase orders and jobs together for every customer."],
  "/solutions/employee-service-desk": [
    "HR Help Desk Software for Hourly Teams",
    "HR help desk software for shift, field and plant employees. They ask about PTO, pay or IT on a phone and get an answer from your own policies."],
  "/solutions/health-safety": [
    "Job Hazard Analysis (JHA) Software",
    "Job hazard analysis software for contractors and plants. Prepare JHAs, report hazards, record toolbox talks and keep every signature with the job."],
  "/solutions/quotes-rfqs": [
    "Manufacturing Quoting Software for RFQs",
    "Manufacturing quoting software that reads each RFQ, prices it from your own price list and drafts the reply. Your team approves every quote."],
  "/solutions/production-tracking": [
    "Production Tracking Software for Job Shops",
    "Production tracking software for job shops and small-batch assembly. See where each job is, what went into it and which checks it passed. Keep your ERP."],
};
export const mxSeo: Partial<Record<keyof typeof seoPages, Seo>> = {
  "/industries/equipment-maintenance": ["Órdenes de trabajo de mantenimiento", "Programa servicios, asigna técnicos y consulta el historial de cada equipo. Registra fotos y resultados en la orden de trabajo desde el celular."],
  "/solutions/quotes-rfqs": ["Sistema de cotizaciones industriales", "Convierte las solicitudes que llegan por correo en cotizaciones con tus precios y descuentos. Revisa cada partida antes de enviar la propuesta."],
  "/solutions/quality-management": ["Gestión de no conformidades en manufactura", "Registra una no conformidad con fotos, identifica el lote afectado y verifica las acciones correctivas antes de cerrar el reporte."],
  "/solutions/training-skills": ["Matriz de habilidades para operadores", "Consulta la capacitación de cada operador, revisa la vigencia de sus certificados y verifica quién puede trabajar en cada estación."],
  "/solutions/supplier-portal": ["Gestión de proveedores y documentos", "Centraliza el alta de proveedores, solicita documentos y revisa su vigencia antes de autorizar una orden de compra."],
  "/industries/manufacturing": ["Control de producción para pymes", "Consulta el avance de cada orden de producción, identifica faltantes y rastrea los lotes desde la recepción de materiales hasta la entrega."],
};
export const isMxPage = (path: string) => path === "/" || Object.hasOwn(mxSeo, path);

export const isUsPage = (path: string) => path === "/" || path in usSeo;

export type SeoPath = keyof typeof seoPages;
export const seoPaths = Object.keys(seoPages) as SeoPath[];
export const isSeoPath = (path: string): path is SeoPath => path in seoPages;

/** Brazilian commercial SEO overrides; keep translated page and paid landing copy independent. */
const brSeo: Partial<Record<keyof typeof seoPages, Seo>> = {
  "/industries/equipment-maintenance": ["Software de gestão de manutenção de equipamentos", "Planeje manutenção preventiva, organize ordens de serviço e consulte inspeções, manuais e históricos de falhas com sua equipe técnica."],
  "/solutions/digitise-paperwork": ["Formulários e checklists digitais", "Crie formulários e checklists digitais para inspeções e ordens de serviço. Registre fotos, medições e pendências no local do trabalho."],
  "/solutions/invoice-bookkeeping": ["Conferência automática de notas fiscais", "Compare itens, preços e quantidades com pedidos de compra e recebimentos. Identifique duplicidades e divergências antes de aprovar o pagamento."],
  "/solutions/job-management": ["Sistema de ordem de serviço e gestão de equipes", "Distribua ordens de serviço, reúna instruções e acompanhe horas, materiais e pendências em um só lugar."],
  "/solutions/production-tracking": ["Controle de produção e rastreabilidade industrial", "Acompanhe ordens e operações no chão de fábrica, registre materiais e unidades e identifique desvios de produção e qualidade."],
  "/solutions/purchasing": ["Sistema de compras e aprovações", "Organize solicitações e pedidos de compra, aprove aquisições e compare preços e quantidades com os documentos dos fornecedores."],
  "/solutions/quality-management": ["Software de gestão de não conformidades", "Registre relatórios de não conformidade, investigue causas e acompanhe ações corretivas, responsáveis, prazos e evidências de eficácia."],
  "/solutions/quotes-rfqs": ["Sistema de orçamentos comerciais com IA", "Transforme solicitações de cotação em orçamentos com IA. Consulte tabelas de preços e descontos, revise os itens e aprove antes de enviar."],
  "/solutions/supplier-portal": ["Gestão e homologação de fornecedores", "Centralize o cadastro, a homologação e a avaliação de fornecedores. Controle documentos, certificados, vencimentos e pendências em um só lugar."],
  "/solutions/time-attendance": ["Controle de ponto e horas para PMEs", "Controle entradas, saídas, horas trabalhadas e registros por projeto. Acompanhe pendências, aprove horas e consulte o histórico da equipe."],
  "/pricing": ["Preços do software para PMEs", "Preços aproximados da ProcessSpark por módulo e usuário. A assinatura inclui três usuários operacionais. Peça um orçamento."],
  "/platform": ["Plataforma de gestão empresarial com IA", "Conecte vendas, compras, produção, qualidade e pessoas. Automatize tarefas repetitivas e mantenha os registros em uma única plataforma."],
  "/solutions/iso-9001": ["Software para gestão da qualidade ISO 9001", "Reúna registros de treinamentos, fornecedores, documentos e ações corretivas para apoiar seu sistema de gestão da qualidade e auditorias."],
};

export function pageSeo(lang: Locale, path: SeoPath) {
  if (lang === "pt-br") {
    const override = brSeo[path];
    if (override) {
      const [title, description] = override;
      return { title, description };
    }
    const { title, description } = commercial[path];
    return { title, description };
  }
  if (lang === "es-mx") {
    const [title, description] = mxSeo[path] ?? seoPages[path].es.map(mx);
    return { title, description };
  }
  if (isUS(lang)) {
    const [title, description] = usSeo[path] ?? seoPages[path].en.map(us);
    return { title, description };
  }
  const [title, description] = seoPages[path][lang === "es" ? "es" : "en"];
  return { title, description };
}

for (const [path, entry] of Object.entries(seoPages)) {
  for (const [title, description] of [entry.en, entry.es, ...(usSeo[path as SeoPath] ? [usSeo[path as SeoPath]!] : [])]) {
    if (title.length > 45 || description.length < 70 || description.length > 160) {
      throw new Error(`SEO length out of range on ${path}: title ${title.length}, description ${description.length}`);
    }
  }
}
