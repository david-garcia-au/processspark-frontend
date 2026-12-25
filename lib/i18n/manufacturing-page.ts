import type { Locale } from "@/lib/i18n/config";

type ScreenshotStep = {
  label: string;
  alt: string;
  highlight: "email" | "classify" | "route";
};

export type ManufacturingPageCopy = {
  breadcrumb: { root: string; current: string; label: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    calloutTitle: string;
    calloutText: string;
  };
  overview: {
    title: string;
    titleAccent: string;
    text: string;
    navLabel: string;
    links: string[];
  };
  automation: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    tourLabel: string;
    play: string;
    pause: string;
    tabs: string[];
    steps: ScreenshotStep[];
    capture: string;
  };
  production: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    calloutTitle: string;
    calloutText: string;
    capture: string;
  };
  competency: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    calloutTitle: string;
    calloutText: string;
    capture: string;
  };
  orders: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    steps: { title: string; text: string; status: string }[];
    capture: string;
  };
  invoices: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    capture: string;
    warning: string;
    warningText: string;
    stages: string[];
  };
  digitise: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    capture: string;
  };
  supplier: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    calloutTitle: string;
    calloutText: string;
    capture: string;
  };
  traceability: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    caption: string;
  };
  quality: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    benefits: string[];
    link: string;
    alt: string;
    caption: string;
    stages: string[];
  };
  connections: {
    title: string;
    titleAccent: string;
    text: string;
    cards: { title: string; text: string; link: string }[];
  };
  faq: {
    title: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  cta: { title: string; text: string; primary: string; secondary: string };
};

export const manufacturingPageCopy: Record<Locale, ManufacturingPageCopy> = {
  en: {
    breadcrumb: {
      root: "Industries",
      current: "Manufacturing",
      label: "Breadcrumb",
    },
    hero: {
      eyebrow: "AI-powered manufacturing operations software",
      title: "Manage manufacturing. Automate the paperwork.",
      lead: "Connect production, quality and traceability with AI-assisted quotations, document processing and workflow automation. Less manual administration. More control over every build.",
      primary: "Book a demo",
      secondary: "See how it works",
      calloutTitle: "Less manual work.",
      calloutText:
        "AI reads, checks and routes information for your team to review.",
    },
    overview: {
      title: "From incoming enquiries to the finished product.",
      titleAccent: "the finished product.",
      text: "One connected approach to the work on your shop floor — and the administrative work that keeps it moving.",
      navLabel: "Manufacturing capabilities",
      links: [
        "AI automation",
        "Production",
        "Operator competency",
        "Traceability",
        "Quality",
        "Supplier control",
        "Invoice checks",
      ],
    },
    automation: {
      eyebrow: "AI and workflow automation",
      title: "Let routine work happen automatically.",
      titleAccent: "automatically.",
      text: "Describe the workflow you need in plain language, review the proposed design in the visual designer, or start from a prebuilt template. Let configured rules and AI-assisted steps handle repetitive administration.",
      benefits: [
        "Identify RFQs, enquiries, complaints and orders in incoming emails.",
        "Route requests, draft replies and create tasks for the right people.",
        "Trigger notifications and approvals when business events happen.",
      ],
      link: "See the automation designer",
      tourLabel: "Workflow steps",
      play: "Play",
      pause: "Pause",
      tabs: ["Receive", "Classify", "Act"],
      steps: [
        {
          label: "Incoming email",
          alt: "ProcessSpark automation designer showing an incoming email and its route through a workflow.",
          highlight: "email",
        },
        {
          label: "AI understands the request",
          alt: "ProcessSpark email classification settings for quotation, brochure and other requests.",
          highlight: "classify",
        },
        {
          label: "Route it to the right team",
          alt: "ProcessSpark workflow with email forwarding, notification and dashboard logging actions.",
          highlight: "route",
        },
      ],
      capture: "Actual ProcessSpark staging screen",
    },
    production: {
      eyebrow: "Production management",
      title: "Give operators everything they need to build it right.",
      titleAccent: "build it right.",
      text: "Release the bill of materials, routing and instructions, then guide operators through each step. See production progress and recorded costs from the job itself.",
      benefits: [
        "Create serialised or batch-tracked jobs from released revisions.",
        "Record materials, labour, checks and qualified operator details.",
        "Compare standard and recorded cost; monitor yield, scrap and rework.",
      ],
      link: "See manufacturing execution",
      alt: "Released ProcessSpark sub-assembly job with five waiting units, standard and actual costs, and individual unit serials.",
      calloutTitle: "Track the job as work is recorded",
      calloutText: "Progress, materials and labour",
      capture: "Actual staging job · sample record",
    },
    competency: {
      eyebrow: "Training and competency",
      title: "Prevent unqualified operators from starting critical work.",
      titleAccent: "critical work.",
      text: "Connect operator training to the manufacturing routing. If someone tries to start an operation without the required qualification level, the workstation refuses access to that operation and explains what is missing.",
      benefits: [
        "Define the training and competency level each operation requires.",
        "Prevent an operator without valid qualifications from performing that operation.",
        "Keep training records and qualifying evidence linked to the production record.",
      ],
      link: "See competency-controlled manufacturing",
      alt: "Actual ProcessSpark workstation refusal: operator not trained for Assemble and needs Site induction Level 1 and Torque tightening Level 4.",
      calloutTitle: "Operation blocked",
      calloutText: "Required competency is missing.",
      capture:
        "Actual workstation message · sample operator screenshot supplied by ProcessSpark",
    },
    orders: {
      eyebrow: "AI-assisted sales administration",
      title: "Respond to RFQs faster. Check the orders you receive.",
      titleAccent: "Check the orders you receive.",
      text: "Turn incoming quotation requests into draft quotes using catalogue prices and customer discounts. Extract customer purchase-order lines, compare them with quotes or catalogue data and review price or product mismatches.",
      benefits: [
        "Read requested items, delivery requirements and quantities.",
        "Prepare draft quotations and replies with the quote attached.",
        "Flag missing products and price differences before accepting a customer order.",
      ],
      link: "Explore RFQ and order automation",
      steps: [
        {
          title: "Incoming RFQ or customer PO",
          text: "Email, PDF or upload",
          status: "Read",
        },
        {
          title: "Extract items and quantities",
          text: "Compare with catalogue and quote data",
          status: "Check",
        },
        {
          title: "Flag price or product discrepancies",
          text: "Review uncertain matches",
          status: "Review",
        },
        {
          title: "Prepare the draft",
          text: "Quotation, reply or order acceptance",
          status: "Approve",
        },
      ],
      capture: "Workflow illustration · not a screenshot",
    },
    invoices: {
      eyebrow: "AI-assisted supplier invoices",
      title: "Check supplier invoices before they become payments.",
      titleAccent: "before they become payments.",
      text: "Read PDF and image invoices from selected mailboxes. Compare extracted line totals, tax and invoice details, and match against purchase orders and accepted receipts.",
      benefits: [
        "Capture line items, quantities, unit prices and tax.",
        "Flag arithmetic inconsistencies and order or receipt mismatches.",
        "Keep people in control of verification and approval; export approved invoices for accounting.",
      ],
      link: "See invoice verification",
      alt: "Actual ProcessSpark invoice totals warning that extracted lines do not match the invoice total.",
      capture: "Actual staging warning · cropped to exclude supplier details",
      warning: "€1.95 difference identified",
      warningText: "Check the extracted lines before approval.",
      stages: ["Read", "Check", "Review"],
    },
    digitise: {
      eyebrow: "AI document processing",
      title: "Turn paperwork into information your team can use.",
      titleAccent: "your team can use.",
      text: "Convert blank paper forms into editable web forms, or read completed typed and handwritten forms into structured records for review.",
      benefits: [
        "Convert PDF forms and photos into digital form fields.",
        "Extract completed inspection and maintenance records for verification.",
        "Search verified records together with project documents.",
      ],
      link: "Explore paper-to-digital automation",
      alt: "Actual ProcessSpark Digitise screen with options to convert a paper form, read completed forms and review records.",
      capture: "Actual Digitise screen · paper illustration",
    },
    supplier: {
      eyebrow: "Supplier compliance and procurement",
      title: "Stay ahead of expiring supplier documents.",
      titleAccent: "expiring supplier documents.",
      text: "Keep supplier qualification, certificates, insurance and agreements together. See expiring or expired documents and configure notifications to act before evidence becomes overdue.",
      benefits: [
        "See supplier approval and qualification at a glance.",
        "Flag upcoming and past document expiry dates.",
        "Automate purchase approvals, goods-inwards inspection alerts and supplier invoice exceptions.",
      ],
      link: "Explore supplier management",
      alt: "Actual sample supplier documents page in ProcessSpark.",
      calloutTitle: "Supplier document expired",
      calloutText: "Keep evidence visible and set expiry reminders.",
      capture: "Actual staging screen · sample supplier",
    },
    traceability: {
      eyebrow: "Product traceability",
      title: "Know exactly what went into every product.",
      titleAccent: "every product.",
      text: "Trace a finished unit back to the recorded components, material batches, checks and operators. Find every unit linked to a suspect material batch without searching folders.",
      benefits: [
        "Track serialised and batch-controlled materials.",
        "Trace components through multiple levels of production.",
        "Retain operator identity and qualifying training records.",
      ],
      link: "Explore traceability",
      alt: "Illustration of an industrial pump and motor assembly.",
      caption: "Traceability illustration",
    },
    quality: {
      eyebrow: "Quality and non-conformance",
      title: "Catch defects before they become bigger problems.",
      titleAccent: "bigger problems.",
      text: "Set checks into your production process, manage failed units and track non-conformances from investigation through corrective action and closure.",
      benefits: [
        "Record measured tolerances, inspections and supporting evidence.",
        "Manage hold, rework and scrap decisions.",
        "Assign corrective actions and follow them through to closure.",
      ],
      link: "Explore quality management",
      alt: "Illustration of an industrial production line.",
      caption: "Quality workflow illustration",
      stages: ["Report", "Investigate", "Correct", "Close"],
    },
    connections: {
      title: "Connect the work that keeps production moving.",
      titleAccent: "keeps production moving.",
      text: "From operator competency to material availability and equipment readiness.",
      cards: [
        {
          title: "Procurement and inventory",
          text: "Request missing parts, inspect incoming goods and track stock by location, batch and serial number.",
          link: "Explore solutions",
        },
        {
          title: "Training and competency",
          text: "Connect each operator’s qualifications to the operations they’re authorised to perform.",
          link: "See training in production",
        },
        {
          title: "Equipment and maintenance",
          text: "Use digital maintenance inspections and make equipment condition or overdue calibration visible to the operator.",
          link: "Explore digital inspections",
        },
      ],
    },
    faq: {
      title: "Questions about manufacturing software?",
      intro:
        "Not sure which part of your production process to tackle first? Start with your most persistent operational problem.",
      items: [
        {
          question: "What does ProcessSpark manage?",
          answer:
            "Manufacturing jobs, bills of materials and routings, digital work instructions, component traceability, stock movements, inspections, quality non-conformances and production cost reporting. Supporting modules connect training and procurement to production.",
        },
        {
          question: "Which manufacturing tasks can AI automate?",
          answer:
            "AI-assisted steps can classify incoming emails, extract RFQ and invoice information, draft replies and quotations, read customer purchase orders, convert paper forms and extract completed form data. Configurable workflows trigger notifications, tasks and approval requests. People review uncertain results.",
        },
        {
          question: "Can we track serial numbers and material batches?",
          answer:
            "Yes. Items can be serialised or batch tracked. Search a finished product to see the recorded components, or search a component batch to identify the finished units that used it.",
        },
        {
          question: "Can we start with one manufacturing process?",
          answer:
            "Start with a specific problem such as supplier invoice checks, quotation preparation, shop-floor traceability or digital inspections. Talk to us about your process, systems and information needs to identify a suitable starting point.",
        },
        {
          question: "How is production cost calculated?",
          answer:
            "The standard is based on the released bill of materials and routing. Recorded cost reflects consumed parts and consumables at standard cost, plus time recorded at the work-centre rate. It is not a substitute for financial accounting.",
        },
      ],
    },
    cta: {
      title: "Let’s make your manufacturing processes easier to run.",
      text: "Tell us how your production team works today. We’ll show you how ProcessSpark could help with the workflows that matter most to your business.",
      primary: "Book a demo",
      secondary: "Explore demos",
    },
  },
  es: {
    breadcrumb: {
      root: "Sectores",
      current: "Fabricación",
      label: "Ruta de navegación",
    },
    hero: {
      eyebrow: "Software de gestión de operaciones industriales con IA",
      title: "Gestiona la fabricación. Automatiza el papeleo.",
      lead: "Conecta producción, calidad y trazabilidad con ofertas asistidas por IA, gestión documental y automatización de flujos de trabajo. Menos tareas administrativas. Más control en cada fabricación.",
      primary: "Solicita una demo",
      secondary: "Así funciona",
      calloutTitle: "Menos trabajo manual.",
      calloutText:
        "La IA lee, comprueba y organiza la información para que tu equipo la revise.",
    },
    overview: {
      title: "Desde la primera consulta hasta el producto terminado.",
      titleAccent: "el producto terminado.",
      text: "Una forma conectada de gestionar el trabajo en planta y las tareas administrativas que lo mantienen en marcha.",
      navLabel: "Capacidades para fabricación",
      links: [
        "Automatización con IA",
        "Producción",
        "Competencias",
        "Trazabilidad",
        "Calidad",
        "Control de proveedores",
        "Revisión de facturas",
      ],
    },
    automation: {
      eyebrow: "IA y automatización de flujos",
      title: "Automatiza las tareas rutinarias.",
      titleAccent: "las tareas rutinarias.",
      text: "Describe en lenguaje sencillo el flujo que necesitas, revisa el diseño propuesto en el editor visual o empieza con una plantilla. Combina reglas configuradas con pasos asistidos por IA para gestionar tareas administrativas repetitivas.",
      benefits: [
        "Identifica solicitudes de oferta, consultas, reclamaciones y pedidos en los correos entrantes.",
        "Dirige cada solicitud, prepara respuestas y crea tareas para las personas adecuadas.",
        "Activa avisos y aprobaciones cuando se producen determinados eventos.",
      ],
      link: "Ver el editor de automatizaciones",
      tourLabel: "Pasos del flujo",
      play: "Reproducir",
      pause: "Pausar",
      tabs: ["Recibir", "Clasificar", "Actuar"],
      steps: [
        {
          label: "Llega un correo",
          alt: "Editor de automatizaciones de ProcessSpark con un correo entrante y su recorrido por un flujo.",
          highlight: "email",
        },
        {
          label: "La IA interpreta la solicitud",
          alt: "Configuración de clasificación de correo de ProcessSpark para ofertas, catálogos y otras consultas.",
          highlight: "classify",
        },
        {
          label: "Se dirige al equipo adecuado",
          alt: "Flujo de ProcessSpark con acciones para reenviar el correo, avisar y registrar la solicitud en un panel.",
          highlight: "route",
        },
      ],
      capture: "Captura real de ProcessSpark en el entorno de prueba",
    },
    production: {
      eyebrow: "Gestión de la producción",
      title: "Da al equipo de planta lo necesario para fabricar correctamente.",
      titleAccent: "fabricar correctamente.",
      text: "Libera la lista de materiales, la ruta y las instrucciones, y guía al operario por cada paso. Consulta el avance y los costes registrados desde la propia orden.",
      benefits: [
        "Crea órdenes con seguimiento por número de serie o lote a partir de revisiones liberadas.",
        "Registra materiales, mano de obra, comprobaciones y datos del operario cualificado.",
        "Compara costes estándar y registrados; consulta rendimiento, rechazos y retrabajos.",
      ],
      link: "Ver la gestión de fabricación",
      alt: "Orden de subconjunto liberada en ProcessSpark con cinco unidades pendientes, costes estándar y reales y números de serie individuales.",
      calloutTitle: "Sigue la orden a medida que se registra el trabajo",
      calloutText: "Avance, materiales y mano de obra",
      capture: "Orden real del entorno de prueba · datos de muestra",
    },
    competency: {
      eyebrow: "Formación y competencias",
      title: "Impide que personal no cualificado inicie trabajos críticos.",
      titleAccent: "trabajos críticos.",
      text: "Vincula la formación del equipo a la ruta de fabricación. Si alguien intenta iniciar una operación sin el nivel requerido, el puesto de trabajo deniega el acceso y explica qué requisito falta.",
      benefits: [
        "Define la formación y el nivel de competencia que requiere cada operación.",
        "Impide que una persona sin una cualificación vigente realice esa operación.",
        "Vincula los registros de formación y las evidencias a la orden de fabricación.",
      ],
      link: "Ver el control de competencias en fabricación",
      alt: "Denegación real del puesto de trabajo de ProcessSpark: el operario no está formado para Montaje y necesita Inducción en planta nivel 1 y Apriete de par nivel 4.",
      calloutTitle: "Operación bloqueada",
      calloutText: "Falta la competencia requerida.",
      capture:
        "Mensaje real del puesto de trabajo · captura de muestra facilitada por ProcessSpark",
    },
    orders: {
      eyebrow: "Administración comercial asistida por IA",
      title:
        "Responde antes a las solicitudes de oferta y revisa los pedidos recibidos.",
      titleAccent: "los pedidos recibidos.",
      text: "Prepara borradores de oferta a partir de las solicitudes recibidas, usando los precios del catálogo y los descuentos de cada cliente. Extrae las líneas de los pedidos de compra y compáralas con las ofertas o el catálogo para revisar diferencias de producto o precio.",
      benefits: [
        "Lee los artículos solicitados, las cantidades y los requisitos de entrega.",
        "Prepara borradores de ofertas y respuestas con la oferta adjunta.",
        "Señala productos que faltan y diferencias de precio antes de aceptar un pedido.",
      ],
      link: "Ver automatización de ofertas y pedidos",
      steps: [
        {
          title: "Solicitud de oferta o pedido",
          text: "Correo, PDF o archivo",
          status: "Leer",
        },
        {
          title: "Extraer artículos y cantidades",
          text: "Comparar con el catálogo y las ofertas",
          status: "Comprobar",
        },
        {
          title: "Señalar diferencias",
          text: "Revisar las coincidencias dudosas",
          status: "Revisar",
        },
        {
          title: "Preparar el borrador",
          text: "Oferta, respuesta o aceptación del pedido",
          status: "Aprobar",
        },
      ],
      capture: "Ilustración del flujo · no es una captura de pantalla",
    },
    invoices: {
      eyebrow: "Facturas de proveedor asistidas por IA",
      title: "Revisa las facturas de proveedor antes de pagarlas.",
      titleAccent: "antes de pagarlas.",
      text: "Lee facturas en PDF o imagen recibidas en los buzones seleccionados. Compara líneas, impuestos y totales extraídos, y contrástalos con los pedidos y las recepciones aceptadas.",
      benefits: [
        "Extrae líneas, cantidades, precios unitarios e impuestos.",
        "Señala errores de cálculo y diferencias con pedidos o recepciones.",
        "Mantén la revisión y la aprobación en manos del equipo; exporta las facturas aprobadas a contabilidad.",
      ],
      link: "Ver la revisión de facturas",
      alt: "Aviso real de ProcessSpark: los importes extraídos de la factura no coinciden con su total.",
      capture:
        "Aviso real del entorno de prueba · recortado para excluir datos del proveedor",
      warning: "Diferencia de 1,95 €",
      warningText: "Revisa las líneas extraídas antes de aprobar.",
      stages: ["Leer", "Comprobar", "Revisar"],
    },
    digitise: {
      eyebrow: "Procesamiento documental con IA",
      title: "Convierte el papeleo en información útil para tu equipo.",
      titleAccent: "información útil para tu equipo.",
      text: "Convierte formularios en papel sin rellenar en formularios web editables o lee formularios completados, impresos o manuscritos, y conviértelos en registros estructurados para revisar.",
      benefits: [
        "Convierte formularios PDF y fotos en campos digitales.",
        "Extrae registros de inspección y mantenimiento para verificarlos.",
        "Busca los registros verificados junto con los documentos del proyecto.",
      ],
      link: "Ver la digitalización de formularios",
      alt: "Pantalla real de Digitaliza de ProcessSpark con opciones para convertir formularios en papel, leer formularios completados y consultar registros.",
      capture: "Pantalla real de Digitaliza · ilustración en papel",
    },
    supplier: {
      eyebrow: "Compras y cumplimiento de proveedores",
      title: "Anticípate al vencimiento de los documentos de proveedor.",
      titleAccent: "vencimiento de los documentos de proveedor.",
      text: "Reúne cualificaciones, certificados, seguros y acuerdos de cada proveedor. Consulta los documentos próximos a vencer o vencidos y configura avisos para actuar a tiempo.",
      benefits: [
        "Consulta de un vistazo la aprobación y cualificación del proveedor.",
        "Detecta documentos próximos a vencer o ya vencidos.",
        "Automatiza aprobaciones de compra, avisos de inspección de mercancía y excepciones en facturas.",
      ],
      link: "Ver la gestión de proveedores",
      alt: "Página real de documentos de un proveedor de muestra en ProcessSpark.",
      calloutTitle: "Documento de proveedor vencido",
      calloutText: "Mantén la documentación visible y configura recordatorios.",
      capture: "Pantalla real del entorno de prueba · proveedor de muestra",
    },
    traceability: {
      eyebrow: "Trazabilidad de producto",
      title: "Sabe exactamente qué lleva cada producto.",
      titleAccent: "cada producto.",
      text: "Sigue una unidad terminada hasta los componentes, lotes de material, comprobaciones y operarios registrados. Localiza todas las unidades vinculadas a un lote de material sospechoso sin buscar en carpetas.",
      benefits: [
        "Controla materiales por número de serie o lote.",
        "Sigue componentes a través de varios niveles de producción.",
        "Conserva la identidad del operario y los registros de formación vinculados.",
      ],
      link: "Ver la trazabilidad",
      alt: "Ilustración de un conjunto industrial de bomba y motor.",
      caption: "Ilustración de trazabilidad",
    },
    quality: {
      eyebrow: "Calidad y no conformidades",
      title:
        "Detecta defectos antes de que se conviertan en problemas mayores.",
      titleAccent: "problemas mayores.",
      text: "Incluye comprobaciones en el proceso de fabricación, gestiona unidades que no las superan y sigue las no conformidades desde la investigación hasta las acciones correctivas y el cierre.",
      benefits: [
        "Registra tolerancias medidas, inspecciones y evidencias.",
        "Gestiona decisiones de retención, retrabajo y desecho.",
        "Asigna acciones correctivas y realiza su seguimiento hasta el cierre.",
      ],
      link: "Ver la gestión de calidad",
      alt: "Ilustración de una línea de producción industrial.",
      caption: "Ilustración del flujo de calidad",
      stages: ["Notificar", "Investigar", "Corregir", "Cerrar"],
    },
    connections: {
      title: "Conecta los procesos que mantienen la producción en marcha.",
      titleAccent: "mantienen la producción en marcha.",
      text: "Desde las competencias del equipo hasta la disponibilidad de materiales y equipos.",
      cards: [
        {
          title: "Compras e inventario",
          text: "Solicita piezas, inspecciona las recepciones y controla existencias por ubicación, lote y número de serie.",
          link: "Ver soluciones",
        },
        {
          title: "Formación y competencias",
          text: "Vincula las cualificaciones de cada operario con las operaciones que puede realizar.",
          link: "Ver formación en producción",
        },
        {
          title: "Equipos y mantenimiento",
          text: "Digitaliza inspecciones de mantenimiento y muestra al operario el estado del equipo o una calibración vencida.",
          link: "Ver inspecciones digitales",
        },
      ],
    },
    faq: {
      title: "¿Qué necesitas saber sobre el software de fabricación?",
      intro:
        "¿No tienes claro por qué parte del proceso empezar? Empieza por el problema operativo que más se repite.",
      items: [
        {
          question: "¿Qué gestiona ProcessSpark?",
          answer:
            "Órdenes de fabricación, listas de materiales y rutas, instrucciones digitales, trazabilidad de componentes, movimientos de existencias, inspecciones, no conformidades y costes de producción. Los módulos de compras y formación se conectan con la producción.",
        },
        {
          question: "¿Qué tareas de fabricación puede automatizar la IA?",
          answer:
            "Los pasos asistidos por IA pueden clasificar correos, extraer datos de solicitudes de oferta y facturas, preparar respuestas y ofertas, leer pedidos de clientes, convertir formularios en papel y extraer datos de formularios completados. Los flujos configurados generan avisos, tareas y solicitudes de aprobación. El equipo revisa los resultados dudosos.",
        },
        {
          question: "¿Se pueden seguir números de serie y lotes?",
          answer:
            "Sí. Los artículos pueden controlarse por número de serie o lote. Busca un producto terminado para consultar los componentes registrados o busca un lote para localizar las unidades que lo utilizaron.",
        },
        {
          question: "¿Podemos empezar con un solo proceso?",
          answer:
            "Empieza por un problema concreto, como revisar facturas, preparar ofertas, seguir la trazabilidad en planta o digitalizar inspecciones. Cuéntanos cómo trabajáis y qué sistemas usáis para valorar un buen punto de partida.",
        },
        {
          question: "¿Cómo se calcula el coste de producción?",
          answer:
            "El coste estándar se basa en la lista de materiales y la ruta liberadas. El coste registrado refleja las piezas y consumibles utilizados al coste estándar, más el tiempo registrado a la tarifa del centro de trabajo. No sustituye a la contabilidad financiera.",
        },
      ],
    },
    cta: {
      title: "Hagamos más sencilla la gestión de tus procesos de fabricación.",
      text: "Cuéntanos cómo trabaja hoy tu equipo de producción. Te mostraremos cómo ProcessSpark puede ayudar con los procesos que más importan a tu empresa.",
      primary: "Solicita una demo",
      secondary: "Explora las demos",
    },
  },
};
