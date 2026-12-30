import type { ArticleCatalogue } from "./articles";

export const spanishArticles: ArticleCatalogue = {
  "automate-rfqs": {
    title:
      "Cómo automatizar las solicitudes de presupuesto y reducir los retrasos en las ofertas",
    seoTitle: "Cómo automatizar las solicitudes de presupuesto (RFQ)",
    description:
      "Diseña un flujo desde la solicitud hasta la oferta: mide los plazos, extrae requisitos, comprueba precios, gestiona excepciones y conserva la aprobación comercial.",
    category: "Ventas y atención al cliente",
    intro:
      "Un cliente envía una solicitud de presupuesto (RFQ) con una hoja de cálculo adjunta. Ventas lee el correo, comprueba referencias, busca la tarifa vigente, consulta la disponibilidad y prepara la propuesta. Gran parte de ese esfuerzo ocurre antes de que nadie tome una decisión comercial. La oportunidad consiste en reducir el trabajo repetitivo sin permitir que una herramienta prometa por su cuenta un precio, una especificación o una fecha de entrega.",
    takeaway:
      "Automatiza primero la preparación de ofertas estándar. Mantén la interpretación de licitaciones, la idoneidad técnica, las excepciones comerciales y la aprobación final en manos de las personas autorizadas.",
    imageAlt:
      "Diseñador de automatizaciones de ProcessSpark clasificando correos y solicitudes de presupuesto según su intención",
    imageCaption:
      "Pantalla real de demostración de ProcessSpark: clasificación de correos con IA. Las solicitudes pueden dirigirse al flujo correspondiente; el cálculo del precio y la aprobación son pasos separados.",
    sections: [
      {
        heading: "Mide los retrasos antes de cambiar el proceso",
        paragraphs: [
          "Selecciona un conjunto representativo de solicitudes ya resueltas. Anota cuándo llegó cada una, cuándo comenzó a tramitarse, cuándo se resolvió la información que faltaba, cuándo estuvo listo el borrador y cuándo se envió. Distingue el tiempo transcurrido del trabajo activo. Una solicitud que espera toda la noche puede requerir solo quince minutos de preparación, mientras que otra compleja exige una hora de revisión técnica.",
          "Como ejemplo ilustrativo, supón que llegan 40 solicitudes estándar por semana y cada una requiere 25 minutos de preparación. Si un piloto reduce esa tarea a 10 minutos, incluida la revisión, la diferencia son 600 minutos, es decir, 10 horas de preparación. Es una estimación de capacidad liberada, no una previsión de ventas ni un ahorro garantizado. Mide la mediana, el cuartil de solicitudes más lentas y el porcentaje atendido en plazo, sin perder de vista la exactitud de las ofertas.",
        ],
      },
      {
        heading: "Define qué información necesita una solicitud completa",
        paragraphs: [
          "Acuerda los campos mínimos: cliente, contacto, artículo o servicio, cantidad, unidad de medida, fecha de entrega solicitada, destino y documentación aplicable. Conserva el correo original y los adjuntos para que la persona que revise la oferta pueda comprobar de dónde procede cada dato. Si el cliente cita una revisión antigua de un plano o facilita cantidades contradictorias, señala el conflicto en lugar de resolverlo sin avisar.",
          "Separa las solicitudes de catálogo o tarifa, las que necesitan aclaración y los trabajos a medida. La primera categoría es una buena candidata para generar un borrador. Las otras necesitan dirigirse a la persona con los conocimientos adecuados. Es especialmente importante en fabricantes y distribuidores que reciben especificaciones, acabados especiales o requisitos de certificación.",
        ],
      },
      {
        heading: "Conecta la solicitud con una fuente de precios controlada",
        paragraphs: [
          "La IA puede clasificar correos y extraer líneas de documentos en distintos formatos. Contrasta esos campos con el catálogo o maestro de artículos autorizado, en lugar de pedir al modelo que invente códigos de producto o precios. Una referencia antigua de cliente solo debe convertirse en un código interno cuando exista una correspondencia aprobada.",
          "Los precios, descuentos, monedas, conversiones de unidades, impuestos y condiciones de validez deben proceder de la fuente autorizada. Calcula los importes con reglas explícitas. Si una tarifa está caducada, el artículo está descatalogado, la cantidad supera un límite acordado o hay varias correspondencias posibles, deriva el caso a revisión. No envíes una oferta solo porque el modelo parece seguro de su respuesta.",
        ],
      },
      {
        heading: "Diseña el flujo en torno a las excepciones",
        paragraphs: [
          "Una secuencia útil es recibir, clasificar, extraer, contrastar, calcular, preparar el borrador, revisar y enviar. Define un estado en cada etapa y un responsable para las excepciones. Muestra el texto extraído junto al borrador para que se pueda corregir una correspondencia incorrecta. Es posible preparar preguntas sobre los datos que faltan, pero los compromisos comerciales requieren aprobación.",
          "El flujo también puede comparar un pedido posterior con la oferta aceptada mediante la referencia, las líneas y las condiciones. Un cambio no implica necesariamente un error: muestra la diferencia a ventas en vez de sobrescribirla. Conserva la revisión aceptada para evitar que un pedido se compare con una oferta que ya no está vigente.",
        ],
        points: [
          "Referencia conocida y precio vigente: preparar un borrador para revisión.",
          "Referencia desconocida o cantidad ausente: solicitar aclaración.",
          "Condiciones especiales, ingeniería o excepción de margen: derivar a la persona autorizada.",
        ],
      },
      {
        heading: "Prueba con un segmento pequeño antes de ampliar",
        paragraphs: [
          "Elige un buzón, una familia de productos y una tarifa fiable. Vuelve a procesar solicitudes históricas y compara los resultados con las ofertas aprobadas antes de utilizar solicitudes reales. Mide exactitud de extracción y de correspondencia de precios, tiempo de primera respuesta, tiempo activo, excepciones y correcciones posteriores. Incluye unidades poco habituales, diferentes monedas y documentos sustituidos.",
          "Comienza en modo borrador mientras el equipo verifica los resultados. Cuando el proceso sea fiable, valora automatizar la clasificación y los recordatorios de menor riesgo sin eliminar los controles comerciales. Un buen piloto deja más tiempo para atender y hacer seguimiento a clientes sin renunciar al criterio que ayuda a conseguir el pedido.",
        ],
      },
    ],
    checklist: [
      "Identifica el tipo de solicitud más repetitivo.",
      "Acuerda qué tarifa y revisión son válidas.",
      "Enumera las excepciones que impiden preparar un borrador automáticamente.",
      "Mide tiempos de preparación y correcciones.",
      "Designa a la persona que aprueba la oferta.",
    ],
    solutionLabel: "Automatización de ofertas y solicitudes de presupuesto",
    demoLabel: "Explora la demostración de ofertas comerciales",
    cta: "Trae una solicitud de presupuesto habitual y un ejemplo de tarifa. Podemos identificar qué pasos conviene automatizar y cuáles debe seguir controlando ventas.",
  },
  "automate-supplier-invoice-verification": {
    title: "Cómo automatizar la verificación de facturas de proveedores",
    seoTitle: "Cómo automatizar la verificación de facturas de proveedores",
    description:
      "Prepara una lista de validación de facturas, compara pedidos y recepciones y utiliza IA para extraer datos sin delegar la aprobación de pagos.",
    category: "Finanzas y compras",
    intro:
      "Los equipos de administración y cuentas a pagar dedican tiempo a volver a introducir datos y comprobar facturas correctas, mientras que algunas discrepancias aparecen tarde en la aprobación. La automatización de facturas de proveedores debe facilitar la revisión de las evidencias, no reducir el control sobre los pagos. Un punto de partida práctico es automatizar la preparación y las comprobaciones, y destacar los casos que realmente necesitan investigarse.",
    takeaway:
      "Separa la extracción documental de la validación y de la autorización del pago. Aplica reglas explícitas para verificar cálculos y correspondencias, y remite los registros dudosos a una persona responsable.",
    imageAlt:
      "Factura de proveedor en ProcessSpark con una discrepancia entre la suma de líneas y el total indicado",
    imageCaption:
      "Pantalla real de demostración: las líneas suman 48,38 € y la factura indica 46,43 €. Se señala la diferencia para revisarla en lugar de aceptar el importe sin más.",
    sections: [
      {
        heading: "Conserva el documento original y su contexto",
        paragraphs: [
          "Una factura puede llegar como PDF, documento escaneado, adjunto de un correo reenviado o archivo descargado de un portal. Conserva el documento original y los datos de recepción, vincúlalo con el proveedor y extrae número de factura, fecha, moneda, importes, impuestos y líneas. La persona que revise debe poder consultar la evidencia original.",
          "El resultado de una extracción con IA no demuestra que la factura sea válida. Una imagen ilegible, páginas ausentes, líneas de descuento o distintos separadores decimales pueden generar errores. Señala la incertidumbre y solicita revisión o aclaración cuando sea necesario. Identifica al proveedor utilizando el maestro autorizado, no únicamente el nombre que aparece en el documento.",
        ],
      },
      {
        heading: "Crea una lista de validación de excepciones",
        paragraphs: [
          "Empieza por comprobaciones que tengan una fuente y una regla claras. ¿Se reconoce el número en el original? ¿Existe ya una factura del mismo proveedor con esa referencia? ¿Cuadra la suma de las líneas con el subtotal y los impuestos declarados, aplicando las reglas de redondeo de la moneda? ¿Están presentes las referencias de pedido exigidas? Una diferencia puede ser legítima, pero debe quedar visible.",
          "En el ejemplo de la pantalla, el total declarado es de 46,43 € pero las líneas suman 48,38 €. La diferencia de 1,95 € requiere investigación. Puede deberse a un descuento omitido, redondeo, una línea ausente o una extracción incorrecta; la comprobación no determina por sí sola la causa. Conserva ambos valores y el motivo de la resolución, en vez de modificar importes para eliminar el aviso.",
        ],
        points: [
          "Integridad: páginas ilegibles o ausentes y campos obligatorios.",
          "Duplicidad e identidad: identificador de proveedor, referencia y tipo de abono.",
          "Aritmética: cantidad, precio unitario, descuentos, impuestos y totales según reglas.",
          "Correspondencia comercial: precio, cantidad, moneda y revisión del pedido.",
        ],
      },
      {
        heading: "Compara lo pedido, lo recibido y lo facturado",
        paragraphs: [
          "La validación a tres bandas compara factura, pedido de compra autorizado y recepción. Una comparación a dos bandas contrasta factura y pedido cuando la recepción no está disponible o no aplica. Define qué método corresponde a cada categoría de compra. En un servicio, un acta de conformidad puede sustituir al albarán de recepción de mercancías.",
          "Trata expresamente entregas parciales, facturas fraccionadas, unidades y abonos. Si se han pedido 100 unidades y recibido 60, una factura por 100 no constituye automáticamente un fraude, pero puede ser prematura según las condiciones acordadas. Revisa las reglas y deriva la diferencia a compras o recepción. Documenta los límites de tolerancia y controla quién puede modificarlos.",
        ],
      },
      {
        heading: "Asigna cada excepción a su responsable",
        paragraphs: [
          "Una diferencia de precio corresponde a compras; una discrepancia de cantidad puede requerir confirmación de almacén; una duda fiscal o duplicidad necesita revisión de finanzas. Evita una bandeja donde todo se asigna a todo el mundo. Ofrece el documento, los registros comparados, la diferencia, el responsable y el estado en un mismo contexto.",
          "Los cambios de datos bancarios son un proceso sensible independiente. Sigue los procedimientos establecidos de verificación por canales independientes y autorización, especialmente ante peticiones por correo. No delegues un cambio bancario o el pago en texto extraído o en la valoración del modelo. Conserva la aprobación de pagos en el flujo financiero autorizado.",
        ],
      },
      {
        heading: "Evalúa el piloto con documentos normales y difíciles",
        paragraphs: [
          "Utiliza facturas representativas y casos con discrepancias conocidas. Mide minutos de preparación por factura, porcentaje que necesita corrección, tiempo de resolución de excepciones y errores que llegan a aprobación. Registra tanto falsas alertas como fallos de detección. Una regla que señala demasiadas diferencias legítimas puede sustituir un trabajo manual por otro.",
          "Empieza en modo revisión con un grupo de proveedores. Acuerda quién puede corregir datos extraídos, modificar tolerancias y declarar resuelta una incidencia. Integra los resultados aprobados en el sistema contable solo cuando se hayan revisado la exactitud y el historial de controles. El objetivo es reducir comprobaciones repetitivas y mejorar visibilidad, no eliminar la responsabilidad financiera.",
        ],
      },
    ],
    checklist: [
      "Reúne facturas, pedidos autorizados y recepciones de ejemplo.",
      "Define reglas de redondeo, tolerancia y entrega parcial.",
      "Clasifica las excepciones según el responsable.",
      "Utiliza identificadores controlados de proveedor y factura.",
      "Mantén los cambios bancarios y la autorización de pagos fuera de la IA.",
    ],
    solutionLabel: "Automatización de facturas de proveedores",
    demoLabel: "Explora la demostración de verificación de facturas",
    cta: "Trae tres facturas que hayan supuesto trabajo adicional. Podemos evaluar qué comprobaciones automatizar y cómo dirigir las discrepancias a la persona adecuada.",
  },
  "manufacturing-processes-to-automate": {
    title:
      "7 procesos de fabricación que puedes automatizar sin sustituir tu ERP",
    seoTitle: "7 procesos de fabricación que automatizar sin sustituir tu ERP",
    description:
      "Prioriza siete procesos industriales y administrativos alrededor del ERP actual: ofertas, facturas, registros de producción, formación, calidad, inspecciones e informes.",
    category: "Fabricación",
    intro:
      "Muchos fabricantes ya disponen de un ERP para gestionar pedidos, inventario y operaciones financieras. Sin embargo, quienes realizan el trabajo pueden seguir dependiendo de hojas de ruta en papel, Excel compartidos, correos y comprobaciones manuales entre sistemas. Sustituir todo el sistema no siempre es el primer paso adecuado. Empieza por los traspasos repetitivos en los que la información existente permite mejorar el flujo de trabajo.",
    takeaway:
      "Automatiza alrededor del ERP cuando aporte valor en la captura, validación o coordinación. Decide qué sistema es la fuente autorizada de cada registro y evita crear una segunda fuente de verdad.",
    imageAlt:
      "Pantalla real de ProcessSpark con estado de una orden de fabricación y registros operativos",
    imageCaption:
      "Demostración de visibilidad de una orden de fabricación. El objetivo es vincular el trabajo con la orden autorizada y registrar evidencias útiles durante su ejecución.",
    sections: [
      {
        heading: "1. Convierte solicitudes estándar en borradores de oferta",
        paragraphs: [
          "Ventas puede dedicar más tiempo a leer solicitudes, buscar productos y aplicar tarifas que a conversar con el cliente. Clasifica los correos, extrae artículo y cantidad, contrasta con el catálogo y los precios autorizados y prepara una oferta para revisar. Envía las especificaciones a medida a ingeniería en lugar de automatizar el criterio técnico.",
          "Mide el tiempo activo y las correcciones. Conserva la oferta aceptada y su versión para comprobar si los pedidos posteriores del cliente incorporan cambios no previstos.",
        ],
      },
      {
        heading: "2. Comprueba las facturas antes de aprobarlas",
        paragraphs: [
          "Los documentos de proveedores llegan en múltiples formatos. Extrae los campos relevantes, comprueba los cálculos y compara las referencias, el precio y la cantidad recibida con las fuentes acordadas. En lugar de enviar toda factura a una segunda comprobación manual, destaca las excepciones para compras, almacén o finanzas.",
          "Utiliza tolerancias definidas y conserva el documento original. La automatización prepara las evidencias, pero no sustituye la autorización del pago por la confianza del modelo.",
        ],
      },
      {
        heading: "3. Registra la producción en el puesto de trabajo",
        paragraphs: [
          "Una hoja de ruta de fabricación puede indicar la operación y la orden, pero a menudo vuelve a la oficina cuando el trabajo ya ha avanzado. Un puesto de trabajo digital puede registrar orden, operación, operario, finalización y resultados de inspección vinculados al registro de producción autorizado. Mantén el ERP como origen de la orden liberada si es su función.",
          "Diseña para el puesto real: instrucciones legibles, lectura de códigos cuando corresponda, revisiones correctas y tratamiento explícito de interrupciones y rechazos. Mide cuánto tarda el registro en estar disponible después de realizar el trabajo.",
        ],
      },
      {
        heading: "4. Comprueba la cualificación al iniciar el trabajo",
        paragraphs: [
          "Una matriz de formación es útil cuando los requisitos se aplican en el momento de trabajar. Asocia las operaciones a las competencias o niveles requeridos y comprueba la cualificación de la persona asignada antes de empezar. El flujo de puesto de trabajo demostrado por ProcessSpark puede impedir el inicio cuando falta la formación exigida.",
          "Define quién gestiona las cualificaciones, cómo se comprueban caducidades y autorizaciones y cómo se escalan las excepciones. La herramienta apoya un control definido; no sustituye la supervisión competente ni los procedimientos de seguridad.",
        ],
      },
      {
        heading: "5. Vincula las no conformidades con el trabajo afectado",
        paragraphs: [
          "Ante una inspección no conforme, registra la incidencia asociada a la orden, material o lote, con evidencias y requisito aplicable. Sigue el tratamiento, la investigación, las acciones correctivas y su verificación dentro del mismo flujo. Mantén la decisión sobre la aceptación del producto con calidad.",
          "Una mejora útil es consultar incidencias abiertas y acciones vencidas sin conciliar varias listas. Empieza por una categoría de defecto recurrente y evalúa la integridad del registro y el plazo de contención.",
        ],
      },
      {
        heading: "6. Digitaliza las inspecciones de mantenimiento",
        paragraphs: [
          "Reduce el traspaso entre la inspección de un equipo y la acción de mantenimiento. Una condición registrada contra un activo puede generar una tarea de revisión con evidencias, responsable y plazo. Define umbrales y procedimientos de escalado urgente antes de automatizar avisos. Si el sistema de mantenimiento gestiona las órdenes, conecta las tareas aprobadas en lugar de duplicarlas.",
        ],
      },
      {
        heading: "7. Facilita las consultas sobre la operación",
        paragraphs: [
          "Un responsable de producción puede tener que esperar a que alguien combine varias hojas de cálculo para saber qué órdenes están retrasadas o qué acciones siguen abiertas. Acuerda las definiciones, periodos y fuentes fiables detrás de cada pregunta. Un cuadro de mando o consulta asistida por IA puede preparar una respuesta desde datos autorizados, mostrando su origen y limitaciones cuando corresponda.",
          "Elige el primer proceso con una matriz sencilla: frecuencia, tiempo repetitivo, impacto del error, calidad de datos y esfuerzo de integración. Prioriza uno con responsable claro y resultado medible. Una mejora que funciona alrededor de los sistemas actuales ofrece una base más sólida que una sustitución ambiciosa sin una medición contrastada.",
        ],
      },
    ],
    checklist: [
      "Identifica qué sistema es responsable de cada dato maestro.",
      "Selecciona un flujo repetitivo de alcance limitado.",
      "Mide volumen, tiempo activo e impacto del error.",
      "Define roles, excepciones y aprobaciones.",
      "Prueba con un grupo pequeño antes de integrar la escritura de registros.",
    ],
    solutionLabel: "Automatización de procesos de fabricación",
    demoLabel:
      "Explora la demostración de trazabilidad en el puesto de trabajo",
    cta: "Cuéntanos qué traspaso de fabricación consume más tiempo. Podemos evaluar una mejora práctica alrededor de los sistemas que ya utilizas.",
  },
  "digitise-non-conformance-management": {
    title: "Cómo digitalizar la gestión de no conformidades en fabricación",
    seoTitle: "Cómo digitalizar la gestión de no conformidades en fabricación",
    description:
      "Sigue un ejemplo práctico de no conformidad: evidencias, contención, investigación, acciones correctivas y verificación hasta el cierre.",
    category: "Calidad",
    intro:
      "Un informe de no conformidad es más que un registro de que algo ha ido mal. Relaciona el requisito, el producto o proceso afectado, la respuesta inmediata y la decisión posterior. Cuando los informes se reparten entre formularios, correos y hojas de cálculo, esa relación puede perderse. Un flujo digital debe facilitar el seguimiento desde la detección hasta el cierre autorizado, no limitarse a recoger más campos.",
    takeaway:
      "Diseña el flujo en torno a decisiones trazables y un seguimiento efectivo. Digitalizar el registro no sustituye tu sistema de calidad, las decisiones de tratamiento autorizadas ni los procedimientos normativos que correspondan.",
    imageAlt:
      "Registro de no conformidad de ProcessSpark con detalles de la incidencia y contexto de las acciones correctivas",
    imageCaption:
      "Pantalla real de demostración de gestión de no conformidades. Las evidencias, investigación y acciones pueden gestionarse en relación con el registro afectado.",
    sections: [
      {
        heading: "Empieza por un ejemplo concreto",
        paragraphs: [
          "Imagina un conjunto de fabricación que no supera una inspección dimensional. El inspector registra el requisito del plano, la medida real, el método de inspección, la orden y la referencia afectadas, y adjunta evidencias. Si otros materiales pueden estar afectados, conserva la relación con el lote de entrada o la operación. El procedimiento aprobado debe indicar qué trabajo queda retenido y a quién hay que informar.",
          "No exijas una investigación extensa en el momento de descubrir el defecto. El informe inicial debe poder completarse durante el trabajo y recoger la información suficiente para responder adecuadamente. La investigación y la decisión sobre el tratamiento son tareas diferentes que suelen corresponder a otras responsabilidades.",
        ],
      },
      {
        heading: "Distingue contención, tratamiento y corrección",
        paragraphs: [
          "La contención aborda el riesgo inmediato de que el material o trabajo afectado siga avanzando. El tratamiento es la decisión autorizada sobre el producto o proceso identificado. Una corrección resuelve el defecto observado; una acción correctiva aborda la causa cuando la investigación determina que procede. Tu sistema puede utilizar otros términos: configura el flujo según el procedimiento de calidad aprobado.",
          "El registro digital puede mostrar las decisiones, responsables y evidencias sin proponer automáticamente un tratamiento. Si se autoriza retrabajar un conjunto, conserva las instrucciones aprobadas y la inspección posterior en lugar de limitarte a cambiar su estado a conforme. Mantén el historial de la detección inicial.",
        ],
      },
      {
        heading: "Investiga la causa con evidencias",
        paragraphs: [
          "La investigación puede estudiar material, método, equipo, medición, entorno y formación. Reúne los registros pertinentes antes de concluir. Un síntoma repetido no implica necesariamente la misma causa raíz. Una dimensión fuera de tolerancia, por ejemplo, puede deberse a herramienta, revisión incorrecta o método de medición.",
          "La IA puede facilitar la organización de notas, la localización de informes relacionados o la preparación de un resumen. No debe afirmar una causa raíz que las evidencias no demuestren. La persona responsable determina el análisis apropiado y verifica el resumen asistido por IA contra las fuentes.",
        ],
      },
      {
        heading: "Define acciones y verificación de forma explícita",
        paragraphs: [
          "Cada acción acordada necesita responsable, plazo, prueba de finalización y criterio claro de verificación. Puede implicar actualizar instrucciones, reparar un útil o formar al personal. Define cómo se evaluará la eficacia y durante qué periodo; marcar una acción como completada no debería cerrar automáticamente la no conformidad.",
          "En el ejemplo dimensional, el equipo podría decidir comprobar un útil y revisar la siguiente muestra acordada tras la corrección. El tamaño concreto de la muestra y los criterios de aceptación deben ajustarse al procedimiento aplicable. Registra quién verifica el resultado y cierra solo cuando se hayan cumplido las decisiones y comprobaciones requeridas.",
        ],
      },
      {
        heading: "Utiliza los registros para mejorar el proceso",
        paragraphs: [
          "Revisa incidencias abiertas por antigüedad, acciones vencidas, tiempo de contención, defectos repetidos y porcentaje de expedientes con evidencia completa. Compara casos equivalentes: un aumento de informes tras introducir un mejor registro puede indicar mayor visibilidad, no necesariamente un deterioro del proceso. Analiza más allá del número total.",
          "Empieza por una no conformidad recurrente, identifica las responsabilidades reales y prueba el flujo con un caso conocido. Incluye excepciones: un defecto descubierto tras expedición, material de varias órdenes, tratamiento cuestionado y una acción que no resuelve el problema. El objetivo es que la siguiente persona entienda tanto el estado actual como las razones de cada decisión.",
        ],
      },
    ],
    checklist: [
      "Acuerda los datos mínimos al detectar un defecto.",
      "Define quién autoriza contención, tratamiento y cierre.",
      "Vincula incidencias con órdenes y materiales afectados.",
      "Asigna responsables, plazos y evidencias de verificación.",
      "Contrasta el flujo con los procedimientos de calidad aprobados.",
    ],
    solutionLabel: "Gestión de calidad y no conformidades",
    demoLabel: "Explora la demostración de no conformidades",
    cta: "Trae un formulario de no conformidad habitual y explica cómo seguís las acciones. Podemos evaluar un flujo digital conectado sin presuponer que necesitas sustituir tu sistema de calidad.",
  },
  "digital-production-traceability": {
    title:
      "De las hojas de ruta en papel a la trazabilidad digital de producción",
    seoTitle:
      "Trazabilidad digital de producción: de las hojas de ruta al registro",
    description:
      "Diseña registros de trazabilidad con órdenes, lotes, números de serie, operaciones y evidencias de inspección. Incluye una prueba práctica de recuperación.",
    category: "Fabricación",
    intro:
      "Cuando un cliente pregunta por un conjunto terminado, alguien puede tener que buscar la hoja de ruta de fabricación, consultar documentos de recepción, localizar la inspección y confirmar la revisión de las instrucciones. Puede que exista toda la documentación, pero es necesario reconstruir las relaciones entre registros. La trazabilidad digital comienza haciendo explícitas esas relaciones, no escaneando la hoja de ruta y guardándola en una carpeta.",
    takeaway:
      "Diseña el registro según las preguntas que tendrás que responder. Captura identificadores y acontecimientos en el puesto de trabajo y conserva el vínculo con su fuente original.",
    imageAlt:
      "Registro real de demostración de una orden de fabricación en ProcessSpark",
    imageCaption:
      "Demostración de una orden de producción. Los identificadores consistentes de orden y operación permiten relacionar materiales, ejecución e inspección.",
    sections: [
      {
        heading: "Define primero las preguntas de trazabilidad",
        paragraphs: [
          "La trazabilidad hacia atrás pregunta qué materiales entraron en una unidad o lote terminado y cómo se fabricó. La trazabilidad hacia delante pregunta dónde se utilizaron un lote o componente de entrada. Según el producto, también puede ser necesario identificar operario, equipo, revisión de instrucciones, resultado de inspección o tratamiento de una no conformidad.",
          "Define las preguntas junto con calidad, fabricación, compras y almacén. El detalle necesario depende del producto, los acuerdos con clientes y las obligaciones aplicables. No registres números de serie de todo únicamente porque un sistema puede almacenarlos. Recoge información con propósito definido y que se pueda mantener con exactitud.",
        ],
      },
      {
        heading: "Acuerda identificadores y fuentes autorizadas",
        paragraphs: [
          "El ERP puede gestionar la orden de producción, la lista de materiales liberada y el maestro de artículos; recepción, el lote de proveedor y albarán; el puesto de trabajo, el consumo real de material y la finalización de operaciones. Acuerda los identificadores que los conectan. Si una referencia se reutiliza entre plantas o proveedores, incorpora el contexto necesario para evitar confusiones.",
          "Un evento de trazabilidad puede incluir orden, operación, fecha y hora, operario o dispositivo autorizado, identificadores de entrada y salida, resultado y vínculo a evidencias. Conserva la revisión liberada y lo que se registró realmente. No presupongas que el material planificado coincide siempre con el consumido.",
        ],
      },
      {
        heading: "Ejemplo práctico: un lote de componentes, dos órdenes",
        paragraphs: [
          "Supón que se recibe y libera el lote L-014 según el procedimiento aplicable. Parte de sus componentes se consumen en la orden J-101 y otros en J-102. El operario escanea o selecciona el lote en la operación correspondiente; las unidades terminadas quedan vinculadas a su orden e identificadores de salida. También se registran las evidencias de inspección exigidas.",
          "Si aparece posteriormente un defecto vinculado a L-014, la trazabilidad hacia delante permite identificar órdenes y unidades relacionadas para que calidad las evalúe. Si un cliente consulta una unidad concreta, la trazabilidad hacia atrás muestra las entradas y acontecimientos registrados. Ninguna consulta demuestra que todas las unidades vinculadas estén afectadas: la investigación y la respuesta corresponden a las personas autorizadas.",
        ],
      },
      {
        heading: "Diseña para las excepciones, no solo para la ruta ideal",
        paragraphs: [
          "En producción hay finalizaciones parciales, retrabajos, sustituciones, rechazos y devoluciones. Registra la retirada o sustitución de material y conserva los acontecimientos anteriores. No elimines la asociación original. Utiliza correcciones explícitas con motivo y autorización para que una investigación posterior distinga lo ocurrido de lo planificado.",
          "En el puesto de trabajo, facilita confirmar la siguiente operación autorizada, validar orden y revisión y señalar información ausente o contradictoria. Los requisitos de formación pueden contrastarse con registros aprobados. Diseña además la recuperación ante interrupciones: un fallo de conexión no debe descartar un registro ni marcar una operación como terminada sin avisar.",
        ],
      },
      {
        heading: "Prueba la recuperación de evidencias antes de desplegar",
        paragraphs: [
          "Selecciona una orden conocida y reconstruye sus entradas, operaciones, inspecciones y salidas con el proceso actual. Mide el tiempo y anota las lagunas. Repite el ejercicio en un piloto con registros digitales. Comprueba preguntas hacia delante y hacia atrás, con una unidad retrabajada o un lote repartido entre órdenes.",
          "Las medidas útiles incluyen integridad del registro, identificadores ausentes, tiempo de recuperación de evidencias, resolución de discrepancias y tiempo entre finalización y disponibilidad del registro. Comprueba retención y acceso según las reglas exigidas. Un primer despliegue bien diseñado hace que el registro sea más fiable, no únicamente más fácil de buscar.",
        ],
      },
    ],
    checklist: [
      "Escribe una pregunta de trazabilidad hacia delante y otra hacia atrás.",
      "Identifica fuentes autorizadas de orden, lote, serie y revisión.",
      "Registra acontecimientos reales, no solo datos previstos.",
      "Define correcciones, división de lotes, retrabajo y rechazo.",
      "Prueba la recuperación con una orden conocida.",
    ],
    solutionLabel: "Procesos de fabricación conectados",
    demoLabel: "Explora la trazabilidad digital en el puesto de trabajo",
    cta: "Trae una hoja de ruta y una pregunta de trazabilidad que deba responder tu equipo. Podemos identificar qué relaciones faltan y un primer punto de mejora.",
  },
  "digital-maintenance-inspections": {
    title:
      "Cómo digitalizar las inspecciones de mantenimiento y automatizar la gestión de incidencias",
    seoTitle:
      "Inspecciones digitales de mantenimiento y gestión de incidencias",
    description:
      "Diseña un flujo de inspección a acción con activos, evidencias, reglas de escalado, órdenes de trabajo y verificación del cierre.",
    category: "Mantenimiento de equipos",
    intro:
      "Un técnico realiza una inspección, anota una condición anómala y entrega el formulario. Si el resultado espera a que alguien lo lea, transcriba o reenvíe, la incidencia puede perder su contexto. Un flujo de inspección digital útil vincula la observación con el activo y el proceso de mantenimiento responsable mientras la información sigue reciente. La ventaja no es solo evitar el papel, sino reducir el retraso entre la detección y una respuesta revisada.",
    takeaway:
      "Registra el hallazgo una vez, dirígelo usando reglas aprobadas y sigue la respuesta. Los formularios digitales deben apoyar, no sustituir, los procedimientos urgentes de seguridad y mantenimiento.",
    imageAlt:
      "Demostración de ProcessSpark de un formulario digital con información estructurada",
    imageCaption:
      "Ejemplo real de formulario digital de ProcessSpark. El registro estructurado puede recoger respuestas y evidencias para un flujo posterior de revisión.",
    sections: [
      {
        heading: "Diseña el formulario para las condiciones del trabajo",
        paragraphs: [
          "Identifica activo, ubicación, tipo de inspección, versión autorizada de la lista de comprobación, técnico y momento de ejecución. Registra las lecturas, observaciones, unidades y evidencias que realmente utiliza mantenimiento. Prioriza preguntas concretas: una medición con unidad y ubicación sirve más para el seguimiento que escribir simplemente «no funciona bien».",
          "Incluye una opción no aplicable cuando el procedimiento lo permita y recoge el motivo si no se completa una comprobación requerida. Un campo en blanco no debe interpretarse como conforme. Adapta la interfaz al dispositivo, red y entorno en que trabaja el técnico. Comprueba el acceso a las instrucciones correctas antes de depender de ellas en campo.",
        ],
      },
      {
        heading: "Acuerda qué constituye una excepción",
        paragraphs: [
          "Una lectura fuera de rango, inspección visual fallida, evidencia ausente o revisión vencida pueden requerir respuestas diferentes. Define reglas desde instrucciones de mantenimiento aprobadas y procedimientos del responsable del activo; no pidas a un modelo que invente umbrales de seguridad. Envía observaciones ambiguas a revisión humana.",
          "En un ejemplo ilustrativo de inspección de una bomba, el técnico registra una fuga visible y adjunta una fotografía. El formulario identifica bomba y ubicación y dirige el hallazgo con evidencias a mantenimiento. Si la situación es urgente, el técnico sigue los procedimientos de emergencia o aislamiento de la instalación sin esperar un aviso de la aplicación.",
        ],
      },
      {
        heading: "Vincula el hallazgo a una tarea con responsable",
        paragraphs: [
          "Asigna a cada incidencia revisada un identificador, responsable, prioridad de acuerdo con el procedimiento, plazo y estado. Conserva el vínculo con la inspección original para que planificación pueda consultar la observación sin pedir al técnico que vuelva a describirla. Notifica al rol correspondiente y registra la recepción si forma parte del flujo.",
          "Un hallazgo no siempre necesita una nueva orden. El responsable puede detectar una incidencia abierta o una acción relacionada y decidir el tratamiento. Si tu GMAO gestiona las órdenes de trabajo, transfiere la información aprobada a ese sistema o establece un vínculo claro. Evita llevar dos listas de estado que compitan entre sí.",
        ],
      },
      {
        heading:
          "Usa IA para preparar información, no para autorizar diagnósticos",
        paragraphs: [
          "La IA puede ayudar a organizar observaciones, preparar un resumen para revisión o buscar información relevante en manuales autorizados. Una explicación generada por el modelo no equivale a un diagnóstico verificado. El técnico o ingeniero competente debe evaluar el equipo y seguir las instrucciones aplicables antes de decidir la intervención.",
          "Distingue la monitorización de condición de la predicción: un aviso de umbral indica que una medida puede necesitar investigación, pero no predice por sí mismo una avería futura. Conserva las lecturas, umbrales y referencias. Configura los avisos de modo que las condiciones urgentes se traten mediante el escalado exigido por la instalación.",
        ],
      },
      {
        heading: "Cierra el ciclo y mide el traspaso",
        paragraphs: [
          "Después de revisar e intervenir, registra el resultado y la verificación requerida. Si la incidencia sigue abierta, haz visibles su responsable y estado. Cuando sea necesaria una inspección posterior, vincúlala con el hallazgo anterior. No cierres un defecto solo porque se haya enviado una notificación.",
          "Prueba una inspección recurrente en un grupo reducido de activos. Mide cumplimiento, evidencias ausentes, tiempo desde detección hasta aceptación, tiempo hasta acción y defectos repetidos. Compara con el proceso anterior y comprueba escalados omitidos además de respuestas más rápidas. Amplía a más tipos de equipos cuando el equipo confirme que tanto el registro como el traspaso son fiables.",
        ],
      },
    ],
    checklist: [
      "Identifica el activo y la versión actual de la lista de comprobación.",
      "Define límites autorizados y rutas de escalado.",
      "Acuerda quién revisa y quién es responsable de cada incidencia.",
      "Vincula las órdenes existentes sin duplicar registros.",
      "Prueba casos urgentes, incompletos y sin conexión.",
    ],
    solutionLabel: "Automatización de procesos de mantenimiento de equipos",
    demoLabel: "Explora la demostración de inspecciones digitales",
    cta: "Trae un formulario de inspección y una incidencia que resultara difícil de seguir. Podemos analizar cómo conectar la observación con la respuesta de mantenimiento correspondiente.",
  },
  "ai-business-process-automation-guide": {
    title:
      "Cómo automatizar procesos empresariales con IA en una pyme: guía práctica",
    seoTitle: "Cómo automatizar procesos empresariales con IA en pymes",
    description:
      "Elige un primer piloto de automatización con IA, separa IA, reglas y decisiones humanas, calcula la capacidad potencial y evalúa los resultados.",
    category: "IA y automatización de procesos",
    intro:
      "Adquirir una herramienta de IA no equivale a mejorar un proceso empresarial. Para una pyme, el mejor punto de partida puede ser una tarea conocida que se repite cada día: clasificar solicitudes, comprobar documentos, encontrar un procedimiento o preparar información para aprobarla. En lugar de empezar por un modelo o una lista de funcionalidades, empieza por un problema empresarial definido y una forma de medir su mejora.",
    takeaway:
      "Selecciona un flujo acotado con datos fiables y un resultado medible. Permite que la IA interprete información no estructurada, usa reglas explícitas para comprobaciones y cálculos y mantén las decisiones con las personas responsables.",
    imageAlt:
      "Diseñador de flujos de automatización de ProcessSpark con pasos de procesamiento conectados",
    imageCaption:
      "Pantalla real de diseño de automatizaciones de ProcessSpark. Un flujo puede combinar interpretación con IA, pasos explícitos y decisiones de revisión en vez de depender de una sola instrucción sin límites.",
    sections: [
      {
        heading: "Encuentra un proceso que merezca la pena mejorar",
        paragraphs: [
          "Pregunta al equipo dónde copia datos repetidamente entre sistemas, busca siempre la misma información, espera un documento o comprueba registros que suelen ser correctos. Observa un ejemplo real de principio a fin. Anota el desencadenante, datos de origen, acciones, traspasos, excepciones y resultado esperado. Identifica qué esfuerzo aporta valor al cliente y qué parte es administración repetitiva.",
          "Prioriza candidatos según frecuencia, tiempo activo, impacto del error o retraso, repetibilidad, calidad de los datos y complejidad de integración. Un flujo de correo a borrador estándar puede ser un mejor piloto que una decisión poco frecuente de alto riesgo. Elige un problema relevante para el negocio y con una persona responsable del resultado.",
        ],
      },
      {
        heading: "Separa la interpretación con IA de las reglas de negocio",
        paragraphs: [
          "La automatización tradicional resuelve bien los pasos conocidos: comprobar un campo, aplicar una regla de precio, dirigir un registro o crear un recordatorio acordado. La IA ayuda cuando las entradas no están estructuradas, por ejemplo para identificar qué solicita un correo, extraer datos de facturas de diferentes formatos o encontrar información en manuales aprobados.",
          "Combina ambos enfoques. En una solicitud de presupuesto, la IA clasifica el correo y extrae posibles líneas; las referencias y precios proceden de registros autorizados; los importes se calculan mediante reglas claras; ventas revisa el borrador. Esta estructura permite definir puntos de control mucho más claros que pedir a la IA que ejecute todo un proceso sin restricciones.",
        ],
      },
      {
        heading: "Estima la oportunidad con tus propios datos",
        paragraphs: [
          "Como ejemplo ilustrativo, un equipo tramita 80 peticiones semanales con 12 minutos de preparación repetitiva cada una. Si un flujo probado reduce ese tiempo a cinco minutos, incluida la revisión, la diferencia es de 560 minutos, o 9 horas y 20 minutos semanales. Es una estimación de capacidad liberada, no un ahorro económico directo ni una promesa de rendimiento.",
          "Incluye el coste y esfuerzo de configuración, operación, revisión y mantenimiento. Mide también errores y retrabajo. Un proceso más rápido que produce más errores puede destruir valor. Acuerda cómo se aprovecharía el tiempo liberado: respuestas más rápidas a clientes, menos trabajo pendiente o tareas que requieren conocimientos especializados.",
        ],
      },
      {
        heading: "Define límites de datos, acceso y aprobación",
        paragraphs: [
          "Identifica los datos realmente necesarios, quién puede acceder a ellos, dónde pueden procesarse y qué información no debe enviarse a servicios externos. Acuerda con los responsables las reglas de retención, acceso, revisión e incidencias antes de manejar información de clientes o empleados. No presupongas que adquirir tecnología establece automáticamente estos controles.",
          "Define qué puede leer, preparar, escribir o enviar el flujo. Limita permisos y establece rutas de escalado explícitas. Las decisiones comerciales, financieras, de calidad o de seguridad relevantes deben corresponder a las personas designadas. Prueba entradas erróneas, ausentes o manipuladas además de los casos normales.",
        ],
      },
      {
        heading: "Realiza un piloto que permita demostrar o descartar valor",
        paragraphs: [
          "Selecciona ejemplos históricos representativos, define la situación de partida y acuerda criterios de éxito antes del despliegue. En modo borrador, compara resultados con las decisiones aprobadas y registra excepciones. Pide a quienes realizan el trabajo que revisen la interfaz y no solo que valoren si la respuesta del modelo parece razonable.",
          "Una vez entendido el resultado, amplía gradualmente y supervisa el rendimiento cuando cambien las entradas o reglas de negocio. Conserva una alternativa manual y asigna responsable de mantenimiento. Si el piloto no es fiable o el esfuerzo supera el beneficio, modifica el diseño o detén la iniciativa. El objetivo es una mejora útil del negocio, no automatizar por automatizar.",
        ],
      },
    ],
    checklist: [
      "Selecciona un flujo con responsable y esfuerzo repetido.",
      "Mide tiempo, volumen, errores y excepciones actuales.",
      "Elige fuentes de datos y permisos autorizados.",
      "Define límites de decisión, revisión y procedimiento alternativo.",
      "Acuerda un criterio medible de aceptación del piloto.",
    ],
    solutionLabel: "Explora los problemas empresariales que puedes automatizar",
    demoLabel: "Explora las demostraciones de ProcessSpark",
    cta: "Cuéntanos un proceso recurrente que consume tiempo de tu equipo. Podemos evaluar la oportunidad y diseñar un piloto práctico alrededor de tus sistemas actuales.",
  },
  "iso-9001-2026-changes": {
    title: "ISO 9001:2026: qué cambia y qué hacer",
    seoTitle: "ISO 9001:2026: qué cambia y qué hacer",
    description: "Qué cambia en la ISO 9001:2026, qué sigue igual, los plazos y los primeros pasos para una pyme industrial.",
    category: "Calidad",
    intro:
      "La ISO 9001:2026 se publicó el 16 de septiembre de 2026 y sustituye a la edición de 2015. Si recuerdas la última revisión como un año entero reescribiendo procedimientos, respira. El organismo que coordina la acreditación en todo el mundo califica los cambios de mínimos y espera que las empresas los cumplan con un esfuerzo razonable. Hay trabajo, sí, y se lleva mejor repartido entre dos auditorías que concentrado en el último mes.",
    takeaway:
      "La estructura se mantiene. Lo nuevo trata sobre todo de personas y de seguimiento: una cultura de la calidad que impulsa la dirección, riesgos y oportunidades por separado, y cambios que alguien comprueba después. Las empresas certificadas tienen hasta el 30 de septiembre de 2029.",
    imageAlt: "Registro de una no conformidad con su causa y su acción correctiva",
    imageCaption: "Una no conformidad en ProcessSpark, con su causa y su acción correctiva.",
    sections: [
      {
        heading: "Las fechas que importan",
        paragraphs: [
          "Tu certificado no deja de valer de un día para otro. La transición dura tres años y estas son las fechas que conviene apuntar.",
        ],
        points: [
          "16 de septiembre de 2026: se publica la nueva edición.",
          "30 de septiembre de 2027: fecha límite para que ENAC actualice la acreditación de las entidades de certificación. Hasta que la tuya la tenga, no puede emitir certificados acreditados con la nueva edición.",
          "31 de marzo de 2028: a partir de aquí, en España solo se audita y se certifica con la edición de 2026.",
          "30 de septiembre de 2029: los certificados de la edición de 2015 dejan de estar acreditados, aunque en el tuyo figure una fecha posterior.",
        ],
      },
      {
        heading: "Qué cambia, apartado por apartado",
        paragraphs: [
          "Esta lista sigue el resumen oficial de cambios principales. Las explicaciones son nuestras y sin tecnicismos. Compra la norma y trabaja con su texto, porque te auditarán con sus palabras exactas y no con las nuestras.",
        ],
        points: [
          "5.1.1, liderazgo: la alta dirección tiene que promover la cultura de la calidad y el comportamiento ético. Y la mejora que promueve pasa a ser mejora continua.",
          "5.2.1, política de la calidad: tener en cuenta el contexto y apoyar la dirección estratégica pasa a ser un punto propio.",
          "6.1, riesgos y oportunidades: primero se determinan y después hay una parte para actuar sobre los riesgos y otra para actuar sobre las oportunidades.",
          "6.3, planificación de los cambios: también se planifica cómo se comunica un cambio, cómo se comprueba que ha funcionado y cómo se revisan los resultados.",
          "7.3, toma de conciencia: además de la política y los objetivos, las personas deben conocer la cultura de la calidad y el comportamiento ético que se espera.",
          "9.3.2, revisión por la dirección: las entradas pasan a ser cosas que la revisión debe incluir. Hay una nueva: los cambios en lo que necesitan y esperan tus partes interesadas.",
          "Información documentada: se aclara qué significa que esté «disponible». El anexo A explica ahora los requisitos y el anexo B desaparece.",
        ],
      },
      {
        heading: "Qué sigue igual",
        paragraphs: [
          "Sigue siendo una norma que dice qué tienes que controlar, no cómo. No trae formularios obligatorios ni te pide que compres un programa. Si tus registros son claros y la gente los usa, consérvalos.",
          "La pregunta sobre el cambio climático tampoco es nueva. Se añadió a la edición de 2015 con una modificación de 2024 y ahora forma parte del texto. Si entonces la pasaste por alto, esa carencia ya existe hoy, te auditen con la edición que te auditen.",
        ],
      },
      {
        heading: "Cómo se ve en una fábrica pequeña",
        paragraphs: [
          "Piensa en Maria, que lleva la calidad en una empresa de válvulas inventadas y problemas muy reales. Estos son ejemplos nuestros de evidencias que podría enseñar. Tu auditor puede aceptar otras.",
        ],
        points: [
          "Cultura de la calidad: el informe del día en que un operario paró la línea, qué hizo la empresa después y que nadie le echó la bronca.",
          "Oportunidades: una lista corta, cada una con responsable y fecha, al lado de la de riesgos y no al final de ella.",
          "Cambios: cuando se cambia de proveedor, una fecha tres meses después para mirar devoluciones y plazos. Con un nombre al lado.",
          "Toma de conciencia: el soldador sabe explicar con sus palabras qué hace si ve algo mal. No hace falta un cartel.",
          "Revisión por la dirección: una línea más en el orden del día, «¿qué esperan ahora nuestros clientes que no esperaban hace un año?».",
        ],
      },
      {
        heading: "Qué hacer y cuándo",
        paragraphs: [
          "Necesitarás una auditoría de transición. Puede hacerse junto con la de seguimiento anual o con la renovación, así que pregunta antes de reservar una aparte. Es posible que tu entidad necesite más tiempo de auditoría, y más tiempo puede significar más coste.",
        ],
        points: [
          "Este trimestre: compra la norma, lee el anexo A y marca en tus procedimientos los apartados de arriba.",
          "Después: pregunta a tu entidad de certificación cuándo prevé estar acreditada para la edición de 2026 y en cuál de tus auditorías conviene dar el paso.",
          "Antes de esa auditoría: haz los cambios, úsalos unos meses e inclúyelos en tu auditoría interna.",
          "¿Aún no tienes el certificado? Si tu primera auditoría va a ser a principios de 2028, pregunta con qué edición se hará. No te interesa pasar una transición al año de certificarte.",
        ],
      },
      {
        heading: "Dónde ayuda el software y dónde no",
        paragraphs: [
          "Ningún programa te va a dar una cultura de la calidad. Eso depende de lo que pasa cuando alguien trae una mala noticia. El software ayuda con los registros que hay debajo: quién estaba formado y cuándo, qué revisión se usaba, qué se hizo con un defecto y si funcionó.",
          "Si esos registros ya existen y se encuentran en cinco minutos, dedica el tiempo a las personas. Si encontrarlos te cuesta la semana anterior a la auditoría, empieza por ahí.",
        ],
      },
    ],
    checklist: [
      "Consigue tu propio ejemplar de la ISO 9001:2026.",
      "Comprueba que la pregunta sobre el clima de 2024 tiene respuesta.",
      "Dale a las oportunidades su lista, sus responsables y sus fechas.",
      "Añade «¿ha funcionado?» a la forma de planificar los cambios.",
      "Acuerda la fecha de la auditoría de transición mucho antes de septiembre de 2029.",
    ],
    solutionLabel: "Mira cómo apoya ProcessSpark la ISO 9001",
    demoLabel: "Sigue a una persona nueva hasta que está formada",
    cta: "Trae tu último informe de auditoría. Te diremos en qué hallazgos puede ayudar el software y en cuáles no.",
  },
};
