/* PPS · versión en inglés.
   El español es el idioma base y vive en index.html, data.js y chat.js.
   Este archivo solo actúa cuando el idioma elegido es "en": traduce los textos de la página,
   los datos (proceso, sectores, proyectos) y entrega el contenido del asistente en inglés.
   El idioma se elige con el interruptor ES / EN, se recuerda en el navegador y se puede
   fijar desde el enlace con ?lang=en o ?lang=es. */
(function () {
  "use strict";
  var root = document.documentElement, lang = "es";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "es") { lang = q; window.localStorage.setItem("pps_lang", q); }
    else if (window.localStorage.getItem("pps_lang") === "en") lang = "en";
  } catch (e) {}
  window.PPS_LANG = lang;

  /* ---------- Interruptor ES / EN ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (a) {
    var on = a.getAttribute("data-lang") === lang;
    a.classList.toggle("is-on", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var to = a.getAttribute("data-lang");
      if (to === lang) return;
      try { window.localStorage.setItem("pps_lang", to); } catch (err) {}
      window.location.href = window.location.pathname + "?lang=" + to + window.location.hash;
    });
  });

  var M = lang === "en" ? {
    /* Navegación */
    "Saltar al contenido": "Skip to content",
    "Proceso": "Process", "Capacidad": "Capacity", "Qué fabricamos": "What we make", "Proyectos": "Projects",
    "Planta": "Plant", "Nosotros": "About us", "Invierta": "Invest", "Preguntas": "FAQ",
    "Participe en nuestros proyectos": "Invest in our projects",
    "Agendar reunión": "Book a meeting",
    "Principal": "Main", "PPS, inicio": "PPS, home", "Abrir menú": "Open menu", "Cerrar menú": "Close menu",
    "Idioma": "Language",

    /* Portada */
    "Presentación": "Introduction",
    "Punta Negra, Lima · Perú": "Punta Negra, Lima · Peru",
    "Del isométrico al despacho, en una sola planta.": "From isometric to dispatch, in a single plant.",
    "Spools de piping, estructuras y equipos mecánicos en acero para minería, oil & gas, energía e industria.": "Pipe spools, steel structures and mechanical equipment for mining, oil & gas, energy and industry.",
    "9 años de trayectoria": "9 years in operation",
    "1.8 millones de pulgadas diametrales fabricadas.": "1.8 million diameter inches fabricated.",
    "Nueve años soldando para los proyectos que mueven la región.": "Nine years welding for the projects that move the region.",
    "Perú · Chile · Colombia": "Peru · Chile · Colombia",
    "155,288 pulgadas cruzaron la frontera.": "155,288 inches crossed the border.",
    "Fabricadas en Lima, montadas en Chile y Colombia.": "Fabricated in Lima, installed in Chile and Colombia.",
    "Lunes a viernes · 9:00 a 17:00, hora de Lima": "Monday to Friday · 9:00 to 17:00, Lima time",
    "Revisemos su proyecto en 30 minutos.": "Let's review your project in 30 minutes.",
    "Por videollamada o en nuestra planta. Traiga sus isométricos o el alcance que tenga.": "By video call or at our plant. Bring your isometrics or whatever scope you have.",
    "PD fabricadas": "DI fabricated",
    "Deslice": "Scroll",
    "Soldador de PPS trabajando una junta de tubería de gran diámetro": "PPS welder working on a large-diameter pipe joint",
    "Spools de piping, estructuras y equipos mecánicos en acero. Más de 1.8 millones de pulgadas diametrales fabricadas en nueve años.": "Pipe spools, steel structures and mechanical equipment. More than 1.8 million diameter inches fabricated in nine years.",

    /* Clientes y cifras */
    "Clientes": "Clients", "Clientes: ": "Clients: ",
    "Han fabricado con PPS": "They have built with PPS",
    "La planta en cuatro cifras": "The plant in four figures",
    "= junta. Cada sección de esta página lleva su número de junta, como las soldaduras en un isométrico: de la J-01 a la J-10.": "= joint. Every section of this page carries a joint number, like the welds on an isometric: from J-01 to J-10.",
    "años": "years",
    "de trayectoria fabricando para minería, oil & gas, energía, industria y sector público.": "fabricating for mining, oil & gas, energy, industry and the public sector.",
    "millones de PD": "million DI",
    "Más de 1.8 millones de pulgadas diametrales fabricadas y entregadas.": "More than 1.8 million diameter inches (DI) fabricated and delivered.",
    "m² de planta": "m² plant",
    "Un proceso continuo sobre la Panamericana Sur, del ingreso del material al camión.": "A continuous process on the Panamericana Sur highway, from material intake to the truck.",
    "PD al mes": "DI per month",
    "Capacidad mensual para sostener el ritmo de montaje de su obra.": "Monthly capacity to keep pace with erection on your site.",
    "PD": "DI",

    /* Proceso y capacidad */
    "Ocho etapas. Un solo responsable.": "Eight stages. One party accountable.",
    "Capacidad técnica": "Technical capacity",
    "Los datos que su ingeniería pide antes de la primera llamada.": "The data your engineering team asks for before the first call.",
    "Mantenga presionado para presurizar": "Press and hold to pressurize",
    "Prueba hidrostática en planta, con registro en carta de presión.": "In-plant hydrostatic test, recorded on a pressure chart.",
    "Presión de prueba alcanzada": "Test pressure reached",
    "5,000 PSI: la presión máxima de prueba en nuestra planta.": "5,000 PSI: the maximum test pressure at our plant.",
    "Diámetros": "Diameters", "½” a 72”": "½” to 72”",
    "Espesores": "Wall thickness", "3 a 50 mm": "3 to 50 mm",
    "hasta 900 mm": "up to 900 mm",
    "Prueba hidrostática": "Hydrostatic test", "hasta 5,000 PSI": "up to 5,000 PSI",
    "Horno propio": "In-house furnace", "hasta 6 TON": "up to 6 tonnes",
    "Materiales": "Materials",
    "Acero al carbono · Inoxidable · Dúplex y superdúplex · Aleados P5, P11, P22, P91": "Carbon steel · Stainless · Duplex and super duplex · Alloys P5, P11, P22, P91",
    "Gestión de calidad": "Quality management",

    /* Qué fabricamos */
    "Acero que llega a obra listo para montar.": "Steel that arrives on site ready to install.",
    "Spools de piping": "Pipe spools",
    "Acero al carbono, inoxidable, dúplex, aleados, uniones disímiles y HDPE.": "Carbon steel, stainless, duplex, alloys, dissimilar joints and HDPE.",
    "Estructuras": "Structures", "Livianas, medianas y pesadas.": "Light, medium and heavy.",
    "Equipos mecánicos": "Mechanical equipment", "Tanques, tolvas y chutes.": "Tanks, hoppers and chutes.",
    "Trampas de lanzamiento y recibo": "Pig launchers and receivers",
    "Fabricadas, probadas y pintadas en planta.": "Fabricated, tested and painted in-plant.",
    "Soportes": "Pipe supports", "En serie, junto con sus spools.": "In series, alongside your spools.",
    "Calderería metálica": "Platework", "Piezas a medida según su plano.": "Custom pieces built to your drawing.",
    "Spool de gran diámetro en la nave de fabricación": "Large-diameter spool in the fabrication bay",
    "Estructuras metálicas fabricadas en planta": "Steel structures fabricated in-plant",
    "Tanque metálico pintado, listo para despacho": "Painted steel tank, ready for dispatch",
    "Trampa de lanzamiento pintada de amarillo": "Pig launcher painted yellow",
    "Soportes de tubería fabricados en serie": "Pipe supports fabricated in series",
    "Pieza de calderería metálica terminada": "Finished platework piece",

    /* Proyectos */
    "Modernización de la Refinería de Talara.": "Talara Refinery Modernization.",
    "Nuestro proyecto más grande: 588,000 pulgadas diametrales para Técnicas Reunidas, en Piura, entre 2015 y 2017.": "Our largest project: 588,000 diameter inches for Técnicas Reunidas, in Piura, between 2015 and 2017.",
    "Filtrar por sector": "Filter by sector",
    "Ver todos los proyectos": "View all projects",
    "Todos": "All", "Exportación": "Export", " proyectos · ": " projects · ",
    "Ver menos": "Show less", "Ver los ": "View all ", " proyectos": " projects",

    /* Planta */
    "Vista aérea de la planta de PPS en Punta Negra": "Aerial view of the PPS plant in Punta Negra",
    "30,000 m² sobre la Panamericana Sur.": "30,000 m² on the Panamericana Sur.",
    "Km 46, Punta Negra, Lima. Suministro, ingeniería, fabricación, ensayos, pruebas, tratamiento térmico, pintura y despacho ocurren aquí, en una sola planta.": "Km 46, Punta Negra, Lima. Supply, engineering, fabrication, NDT, testing, heat treatment, painting and dispatch all happen here, in a single plant.",
    "TON al mes": "tonnes per month", "6 a 8": "6 to 8", "despachos diarios": "dispatches per day",
    "Ver la planta en el mapa": "See the plant on the map",

    /* Nosotros */
    "Una planta creada para fabricar spools.": "A plant built to fabricate spools.",
    "PPS nació con ingeniería, equipamiento y una distribución de planta pensados para la prefabricación de tuberías. Atendemos a Minería, Oil & Gas, Refinería y Energía, con aceros al carbono, inoxidables y aleados.": "PPS was founded with the engineering, equipment and plant layout designed for pipe prefabrication. We serve Mining, Oil & Gas, Refining and Energy, working carbon, stainless and alloy steels.",
    "Nuestros accionistas, socios fundadores y gestores cuentan con amplia experiencia en Ingeniería y Construcción y en Metalmecánica. Por eso ofrecemos, de forma complementaria, asesoría, ingeniería, supervisión en obra y acompañamiento, con una visión integral de las necesidades y prioridades de cada proyecto.": "Our shareholders, founding partners and managers have extensive experience in Engineering and Construction and in Metalworking. That is why we also offer advisory, engineering, on-site supervision and support, with a complete view of each project's needs and priorities.",
    "Misión": "Mission",
    "Contribuir al desarrollo del país, brindando a nuestros clientes productos y servicios de alta calidad, desarrollados con responsabilidad social y sostenibilidad ambiental y económica.": "To contribute to the country's development by providing our clients with high-quality products and services, developed with social responsibility and environmental and economic sustainability.",
    "Visión": "Vision",
    "Ser la empresa metalmecánica líder a nivel nacional y un referente regional, por nuestra capacidad productiva y por la alta calidad de nuestros productos y servicios.": "To be the leading metalworking company nationwide and a regional benchmark, for our production capacity and the high quality of our products and services.",
    "Valores": "Values",
    "Compromiso.": "Commitment.",
    "Buscamos la excelencia en nuestros resultados, comprometidos con las expectativas y necesidades de nuestros clientes, forjando relaciones basadas en la confianza.": "We pursue excellence in our results, committed to our clients' expectations and needs, building relationships based on trust.",
    "Pasión.": "Passion.",
    "Nos apasiona lo que hacemos y nos esforzamos día a día por mejorar los productos y servicios que ofrecemos.": "We are passionate about what we do and strive every day to improve the products and services we offer.",
    "Innovación.": "Innovation.",
    "Buscamos continuamente nuevas formas de hacer mejor las cosas, con responsabilidad social y medioambiental.": "We continually look for better ways of doing things, with social and environmental responsibility.",
    "También en obra y en planta": "Also on site and in-plant",
    "Soldeo supervisado en obra": "Supervised on-site welding",
    "Montaje en obra": "On-site erection",
    "Revestimiento interior en caucho, poliuretano y cerámico": "Internal lining in rubber, polyurethane and ceramic",
    "Radiografiado las 24 horas en búnker especial": "24-hour radiography in a dedicated bunker",
    "Avance de su proyecto en línea, 24/7": "Online project progress, 24/7",
    "Política de Calidad": "Quality Policy",
    "En Proyectos Productos Soluciones (PPS) nos preocupamos por brindar un servicio de alta calidad a nuestros clientes, que nos permita cumplir con sus necesidades, expectativas y exigencias. Por eso desarrollamos e implementamos una Política de Calidad, asegurando que cada actividad se ejecute en forma correcta. Nos comprometemos a alcanzar la excelencia en calidad mediante el logro de los siguientes objetivos:": "At Proyectos Productos Soluciones (PPS) we are committed to providing our clients with a high-quality service that meets their needs, expectations and requirements. That is why we developed and implemented a Quality Policy, ensuring that every activity is carried out correctly. We commit to achieving excellence in quality by meeting the following objectives:",
    "Asegurar la calidad de nuestros procesos mediante el cumplimiento de los lineamientos de la ISO 9001:2015, realizando auditorías y evaluaciones que permitan detectar y corregir a tiempo las desviaciones y así proponer una mejora continua del sistema de gestión de calidad.": "Ensure the quality of our processes by complying with the ISO 9001:2015 guidelines, carrying out audits and assessments that detect and correct deviations in time and so drive continuous improvement of the quality management system.",
    "Garantizar el cumplimiento de los requisitos y demandas de nuestros clientes de acuerdo con las especificaciones, normas, códigos o estándares aplicables en el proyecto.": "Guarantee compliance with our clients' requirements in accordance with the specifications, norms, codes or standards applicable to the project.",
    "Mejorar continuamente la eficacia de nuestros procesos constructivos aplicando puntos de control de calidad y analizando resultados.": "Continually improve the effectiveness of our construction processes by applying quality control points and analysing results.",
    "Promover el involucramiento, compromiso y responsabilidad del personal mediante capacitación y programas de desarrollo apropiados.": "Promote the involvement, commitment and responsibility of our people through appropriate training and development programmes.",
    "Fomentar la gestión del conocimiento y el manejo de la información que permita anticipar riesgos de calidad en los proyectos.": "Foster knowledge management and the handling of information that makes it possible to anticipate quality risks in projects.",
    "Establecer, documentar y mantener el modelo de gestión de calidad que considera a la calidad como parte del rol de producción.": "Establish, document and maintain a quality management model that treats quality as part of the production role.",
    "La Alta Dirección de PPS se hace responsable de la difusión de esta política, garantizando su comprensión y aplicación, a fin de lograr la satisfacción de sus clientes y de mejorar continuamente su competitividad.": "PPS Senior Management is responsible for communicating this policy and ensuring it is understood and applied, in order to achieve client satisfaction and continually improve the company's competitiveness.",

    /* Invierta */
    "Inversión · desde 2026": "Investment · from 2026",
    "Su capital, en pedidos": "Your capital, in orders",
    "que ya están": "that are already",
    "vendidos": "sold",
    "Nuestros clientes en Perú y Latinoamérica ya nos dieron sus órdenes de compra. Usted aporta capital para fabricarlas y recibe una parte de la rentabilidad cuando el cliente paga.": "Our clients in Peru and Latin America have already placed their purchase orders. You provide capital to fabricate them and receive a share of the return when the client pays.",
    "¿Qué es tokenizar?": "What is tokenizing?",
    "Es dividir un proyecto en partes iguales, llamadas tokens. Usted elige en qué proyecto participa y cuántas partes quiere. Cada parte le da derecho a su porción de la rentabilidad.": "It means dividing a project into equal parts, called tokens. You choose which project to join and how many parts you want. Each part entitles you to its share of the return.",
    "Orden de compra": "Purchase order", "Un cliente importante confirma el pedido.": "A major client confirms the order.",
    "Su aporte": "Your contribution", "Usted invierte en las partes que elija.": "You invest in the parts you choose.",
    "Fabricación": "Fabrication", "PPS fabrica, suelda y entrega el proyecto.": "PPS fabricates, welds and delivers the project.",
    "días": "days",
    "Cobro a 90 días": "Payment at 90 days", "El cliente paga según su plazo.": "The client pays on its terms.",
    "Su retorno": "Your return", "Recibe su capital más su rentabilidad.": "You receive your capital plus your return.",
    "Video: qué es la tokenización y cómo participa en los proyectos de PPS": "Video (in Spanish): what tokenization is and how you take part in PPS projects",
    "Cómo funciona la tokenización en PPS": "How tokenization works at PPS (video in Spanish)",
    "Quiero participar": "I want to take part",
    "La rentabilidad y las condiciones se informan en cada proyecto. Toda inversión tiene riesgos.": "Returns and terms are disclosed for each project. All investments carry risk.",
    "Quiero información para participar como inversionista en sus proyectos.": "I would like information on taking part as an investor in your projects.",

    /* Preguntas */
    "Preguntas frecuentes": "Frequently asked questions",
    "Lo que nos preguntan antes de adjudicar.": "What we are asked before award.",
    "Haga su propia pregunta al asistente": "Ask the assistant your own question",
    "¿Pueden encargarse del suministro del material?": "Can you handle the material supply?",
    "Sí. Compramos tubería, accesorios y bridas de origen local o importado, o fabricamos con el material que usted entregue. Todo ingresa a un almacén controlado por base de datos.": "Yes. We buy pipe, fittings and flanges, local or imported, or we fabricate with material you supply. Everything enters a database-controlled warehouse.",
    "¿Cómo sigo el avance de mi fabricación?": "How do I follow the progress of my fabrication?",
    "El avance se controla por etapas y usted puede consultarlo en línea. Cada spool mantiene su trazabilidad desde el ingreso del material hasta el despacho.": "Progress is tracked by stage and you can check it online. Every spool keeps its traceability from material intake to dispatch.",
    "¿Qué documentación recibo al cierre?": "What documentation do I receive at close-out?",
    "Un dossier de calidad con los reportes de ensayos no destructivos, pruebas hidrostáticas y tratamiento térmico. Elaboramos un plan de inspección (ITP) para cada proyecto, con inspectores CWI y Nivel 2.": "A quality dossier with the non-destructive testing, hydrostatic test and heat treatment reports. We prepare an inspection and test plan (ITP) for every project, with CWI and Level 2 inspectors.",
    "¿Despachan fuera del Perú?": "Do you ship outside Peru?",
    "Sí. Hemos exportado 155,288 pulgadas diametrales a Chile y Colombia. Nos encargamos del rotulado, el embalaje, la carga y el transporte hasta su obra.": "Yes. We have exported 155,288 diameter inches to Chile and Colombia. We handle tagging, packing, loading and transport to your site.",
    "¿Qué plazo de entrega manejan?": "What are your lead times?",
    "Depende del volumen, el material y el alcance de ensayos y pintura. En la reunión revisamos su cronograma y le damos una fecha concreta.": "It depends on volume, material and the scope of testing and painting. In the meeting we review your schedule and give you a firm date.",

    /* Agenda */
    "Agenda": "Schedule",
    "Reúnase con quien responderá por su fabricación.": "Meet the people who will answer for your fabrication.",
    "Treinta minutos por videollamada o en nuestra planta, de lunes a viernes entre las 9:00 y las 17:00, hora de Lima. Salimos de la reunión con los siguientes pasos definidos.": "Thirty minutes by video call or at our plant, Monday to Friday between 9:00 and 17:00, Lima time. We leave the meeting with the next steps defined.",
    "Gerente General": "General Manager", "Gerente de Proyectos": "Project Manager", "Gerente de Operaciones": "Operations Manager",
    "Solicite su reunión": "Request your meeting",
    "Nombre y apellido": "Full name", "Empresa": "Company", "Correo corporativo": "Work email",
    "Teléfono": "Phone", "(opcional)": "(optional)", "País": "Country",
    "Perú": "Peru", "Otro": "Other",
    "Minería": "Mining", "Energía": "Energy", "Industria": "Industry", "Sector público": "Public sector",
    "Modalidad": "Format", "(30 minutos)": "(30 minutes)",
    "Videollamada": "Video call", "Visita a planta": "Plant visit",
    "Día preferido": "Preferred day", "Hora preferida": "Preferred time", "(hora de Lima)": "(Lima time)",
    "¿Qué necesita fabricar?": "What do you need fabricated?",
    "Ej.: 12,000 PD en acero al carbono, con pintura, entrega en Arequipa": "E.g.: 12,000 DI in carbon steel, painted, delivered in Arequipa",
    "Al continuar se abre su correo con la solicitud ya redactada para ventas@ppssac.com. El equipo comercial le confirma la hora. No compartimos sus datos con terceros.": "When you continue, your email app opens with the request already drafted to ventas@ppssac.com. The sales team confirms the time. We do not share your data with third parties.",
    "Su solicitud está lista": "Your request is ready",
    "Envíela desde su correo. El equipo comercial le confirmará la reunión.": "Send it from your email. The sales team will confirm the meeting.",
    "Enviar por correo": "Send by email", "Enviar por WhatsApp": "Send via WhatsApp", "Editar datos": "Edit details",
    "Revise el correo: parece incompleto.": "Check the email address: it looks incomplete.",
    "Complete nombre, empresa y correo para poder confirmarle la reunión.": "Fill in name, company and email so we can confirm your meeting.",
    "Solicitud de reunión · PPS": "Meeting request · PPS", "Solicitud de reunión · ": "Meeting request · ",
    "Nombre:    ": "Name:      ", "Empresa:   ": "Company:   ", "País:      ": "Country:   ", "Sector:    ": "Sector:    ",
    "Correo:    ": "Email:     ", "Teléfono:  ": "Phone:     ", "Modalidad: ": "Format:    ", "Fecha:     ": "Date:      ",
    " (30 minutos)": " (30 minutes)", " (hora de Lima)": " (Lima time)", "Requerimiento:": "Requirement:",

    /* Pie */
    "Spools de piping, estructuras y equipos mecánicos en acero, fabricados en el Perú.": "Pipe spools, steel structures and mechanical equipment, made in Peru.",
    "Punta Negra, Lima, Perú": "Punta Negra, Lima, Peru",
    "Contacto": "Contact", "Comercial": "Sales", "Recursos Humanos": "Human Resources", "Proveedores": "Suppliers",
    "Libro de reclamaciones": "Complaints book",
    "Comunicado de Beneficiario Final": "Beneficial Owner Statement",
    "De acuerdo con lo establecido en el Decreto Legislativo N° 1372 y el Decreto Supremo N° 003-2019-EF, PPS S.A.C. ha cumplido con aplicar los procedimientos para la identificación del Beneficiario Final. Como resultado del análisis efectuado, ha concluido que no cuenta con Beneficiario Final por Propiedad ni por Control. Sobre la base de lo expuesto y en estricto cumplimiento del numeral 7.3 del artículo 7 del Decreto Supremo N° 003-2019-EF publicamos este comunicado en nuestro portal web. Diciembre de 2019.": "In accordance with Legislative Decree No. 1372 and Supreme Decree No. 003-2019-EF, PPS S.A.C. has applied the procedures for identifying its Beneficial Owner. As a result of that analysis, it has concluded that it has no Beneficial Owner by Ownership or by Control. On that basis, and in strict compliance with section 7.3 of article 7 of Supreme Decree No. 003-2019-EF, we publish this statement on our website. December 2019.",
    "Proyectos Productos Soluciones S.A.C. · Sistema de gestión certificado ISO 9001:2015": "Proyectos Productos Soluciones S.A.C. · ISO 9001:2015 certified management system",

    /* Asistente */
    "Consulte al asistente": "Ask the assistant",
    "Asistente de PPS": "PPS assistant", "Asistente PPS": "PPS Assistant",
    "Asistente automático · responde y agenda con ventas": "Automated assistant · answers and books with sales",
    "Cerrar asistente": "Close assistant", "Enviar": "Send",
    "Escriba su consulta": "Type your question", "Escriba su consulta…": "Type your question…",
    "Hola, soy el asistente automático de PPS. Puedo responder sobre lo que fabricamos, materiales, capacidad, calidad y experiencia, o agendarle una reunión con un representante de ventas.\n\n¿En qué le ayudo?": "Hello, I am the PPS automated assistant. I can answer questions about what we fabricate, materials, capacity, quality and experience, or book you a meeting with a sales representative.\n\nHow can I help?",
    "Hola. Cuénteme qué necesita fabricar o qué quiere saber de PPS.": "Hello. Tell me what you need fabricated or what you would like to know about PPS.",
    "Con gusto. Si necesita algo más, aquí estoy.": "My pleasure. If you need anything else, I am here.",
    "Con gusto. ¿Cuál es su nombre y apellido?": "Gladly. What is your full name?",
    "¿Me indica su nombre y apellido?": "Could you give me your full name?",
    "Gracias, ": "Thank you, ", ". ¿De qué empresa o entidad nos escribe?": ". Which company or organization are you with?",
    "¿Cuál es el nombre de su empresa?": "What is your company's name?",
    "¿Desde qué país?": "Which country are you in?",
    "¿A qué correo le enviamos la confirmación?": "Which email should we send the confirmation to?",
    "Ese correo parece incompleto. ¿Me lo escribe de nuevo?": "That email looks incomplete. Could you type it again?",
    "¿Prefiere videollamada o visitar la planta en Punta Negra?": "Would you prefer a video call or a visit to the plant in Punta Negra?",
    "¿Qué día le acomoda?": "Which day suits you?",
    "¿A qué hora? (hora de Lima)": "At what time? (Lima time)",
    "Indíqueme una hora, por ejemplo 10:00.": "Please give me a time, for example 10:00.",
    "Por último, ¿qué necesita fabricar? Una línea basta; si prefiere contarlo en la reunión, escriba «omitir».": "Lastly, what do you need fabricated? One line is enough; if you would rather discuss it in the meeting, type “skip”.",
    "Omitir": "Skip", "Cancelar": "Cancel",
    "Listo, cancelé la solicitud. ¿Le ayudo con algo más?": "Done, I have cancelled the request. Can I help with anything else?",
    "¿Me lo indica de nuevo?": "Could you tell me again?",
    "Su solicitud quedó así:\n\n<b>": "Here is your request:\n\n<b>",
    " hora de Lima\n\nEnvíela con un toque y el equipo comercial le confirmará la reunión en ": " Lima time\n\nSend it with one tap and the sales team will confirm the meeting at ",
    "Prefiero no darle un dato equivocado. Lo más útil es que lo vea directamente con un representante comercial: ¿le agendo una reunión?": "I would rather not give you a wrong figure. The most useful step is to go over it directly with a sales representative: shall I book you a meeting?",
    "Ese dato no lo tengo a la mano. Puedo contarle sobre fabricación, materiales, capacidad, calidad o experiencia, o agendarle una reunión con ventas para verlo en detalle.": "I do not have that information at hand. I can tell you about fabrication, materials, capacity, quality or experience, or book you a meeting with sales to go over it in detail."
  } : {};

  window.PPS_T = function (s) { return Object.prototype.hasOwnProperty.call(M, s) ? M[s] : s; };
  if (lang !== "en") { root.classList.add("i18n-ready"); return; }

  /* ---------- Página ---------- */
  root.lang = "en";
  document.title = "PPS · Pipe spools, steel structures and equipment";
  var meta = {
    'meta[name="description"]': "Peruvian fabricator of pipe spools, steel structures and mechanical equipment. More than 1.8 million diameter inches fabricated. 30,000 m² plant in Punta Negra, Lima. ISO 9001:2015.",
    'meta[property="og:title"]': "PPS · From isometric to dispatch, in a single plant",
    'meta[property="og:description"]': "Pipe spools, steel structures and mechanical equipment. More than 1.8 million diameter inches fabricated. Book a 30-minute meeting.",
    'meta[property="og:locale"]': "en_US"
  };
  Object.keys(meta).forEach(function (sel) { var el = document.querySelector(sel); if (el) el.setAttribute("content", meta[sel]); });

  var has = function (k) { return Object.prototype.hasOwnProperty.call(M, k); };
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), node, nodes = [];
  while ((node = walker.nextNode())) nodes.push(node);
  nodes.forEach(function (n) {
    var p = n.parentNode && n.parentNode.nodeName;
    if (p === "SCRIPT" || p === "STYLE") return;
    var raw = n.nodeValue, key = raw.replace(/\s+/g, " ").trim();
    if (!key || !has(key)) return;
    n.nodeValue = raw.match(/^\s*/)[0] + M[key] + raw.match(/\s*$/)[0];
  });
  ["alt", "aria-label", "placeholder", "title", "value"].forEach(function (attr) {
    Array.prototype.forEach.call(document.querySelectorAll(attr === "value" ? 'input[type="radio"][value]' : "[" + attr + "]"), function (el) {
      var v = el.getAttribute(attr), m = /^Junta (\d\d):/.exec(v);
      if (m) el.setAttribute(attr, "Joint " + m[1] + ": each section is numbered like a weld joint on an isometric");
      else if (has(v)) el.setAttribute(attr, M[v]);
    });
  });

  /* ---------- Datos ---------- */
  var D = window.PPS_DATA;
  var PROC = [
    { key: "Supply", alt: "Yard of sorted pipe fittings", title: "We buy the material for you, local or imported.",
      text: "Pipe, fittings and flanges enter a database-controlled warehouse. Every piece is logged and assigned to your project from the moment it enters the plant.",
      specs: [["Origin", "local and imported"], ["Control", "database-managed warehouse"]] },
    { key: "Engineering", alt: "Technical office team reviewing drawings", title: "We turn your isometrics into shop drawings.",
      text: "Spooling and detail drawings for fabrication, 3D modelling and material management. Progress is tracked by stage and can be checked online.",
      specs: [["Detail drawings", "Spoolgen"], ["Modelling", "3D"], ["Traceability", "by stage, online"]] },
    { key: "Fabrication", alt: "Welder working a joint with preheating blankets", title: "Cutting, fit-up and welding with qualified procedures.",
      text: "CNC cutting, fit-up and tacking, and welding by qualified welders under qualified procedures (WPS, PQR). Spools, supports, structures and mechanical equipment on the same line.",
      specs: [["Diameters", "½” – 72”"], ["Wall thickness", "3 – 50 mm"], ["Processes", "GTAW · SMAW · FCAW · SAW"]] },
    { key: "Non-destructive testing", alt: "Inspectors performing an ultrasonic test", title: "Every joint is inspected before moving on.",
      text: "CWI and Level 2 inspectors carry out your project's inspection and test plan (ITP). The reports go into the quality dossier.",
      specs: [["Methods", "VT · PT · RT · UT · MT"], ["Material", "PMI · hardness · ferrite"], ["Deliverable", "quality dossier"]] },
    { key: "Hydrostatic testing", alt: "Large-diameter spool under hydrostatic test", title: "We pressure-test before painting.",
      text: "Lines are tested in-plant, with chart records, so they reach site with no surprises at erection.",
      specs: [["Test pressure", "up to 5,000 PSI"], ["Record", "pressure chart"]] },
    { key: "Heat treatment", alt: "The plant's heat treatment furnace", title: "Stress relief in our own furnace.",
      text: "A burner-fired furnace inside the plant. Each treatment is documented with its temperature curve.",
      specs: [["Capacity", "up to 6 tonnes"], ["Record", "time-temperature curve"]] },
    { key: "Lining and painting", alt: "Paint booth with spools in process", title: "Blasting, internal lining and painting to specification.",
      text: "We apply the paint system your project defines. The paint supplier supervises start-up tests, application and adhesion tests.",
      specs: [["Blasting", "250 m² / day"], ["Paint booths", "2,500 m²"], ["Lining", "internal and external"]] },
    { key: "Dispatch", alt: "Night loading of painted spools onto a truck", title: "Tagging, packing and transport to your site.",
      text: "Every spool leaves identified and protected. We prepare the load for safe transport and deliver at the agreed point and terms, in Peru or abroad.",
      specs: [["Capacity", "6 – 8 units / day"], ["Scope", "local and international"]] }
  ];
  D.process.forEach(function (st, i) { var t = PROC[i]; if (t) { st.key = t.key; st.alt = t.alt; st.title = t.title; st.text = t.text; st.specs = t.specs; } });
  D.sectors = { min: "Mining", oil: "Oil & Gas", ene: "Energy and water", ind: "Industry and infrastructure" };
  var PROJ = {
    "Modernización de la Refinería de Talara": "Talara Refinery Modernization",
    "Spools CS Large Bore · Proyecto Spence SGO / BHP": "CS Large Bore spools · Spence SGO Project / BHP",
    "Ampliación Refinería La Pampilla": "La Pampilla Refinery Expansion",
    "Spools CS no lined · Proyecto Quellaveco / Anglo American": "CS non-lined spools · Quellaveco Project / Anglo American",
    "Ampliación Mina Toquepala": "Toquepala Mine Expansion",
    "Planta de Cogeneración · PMRT UA&TC / Petroperú": "Cogeneration Plant · PMRT UA&TC / Petroperú",
    "Especificaciones de Combustibles · Gasolinas RLP 21 – RLP 35 / Repsol": "Fuel Specifications · Gasolines RLP 21 – RLP 35 / Repsol",
    "Sistema de Bombeo / Cía. Minera Antamina": "Pumping System / Cía. Minera Antamina",
    "Ampliación de Planta / Aceros Arequipa": "Plant Expansion / Aceros Arequipa",
    "PKT4 · Unidades Auxiliares y Trabajos Complementarios · PMRT / Petroperú": "PKT4 · Auxiliary Units and Complementary Works · PMRT / Petroperú",
    "Small Bore · Modernización de la Refinería de Talara": "Small Bore · Talara Refinery Modernization",
    "Proyecto Pie de Presa / Cía. Minera Antamina": "Dam Toe Project / Cía. Minera Antamina",
    "Spools, soportes y estructuras · Refinería La Pampilla / Repsol": "Spools, supports and structures · La Pampilla Refinery / Repsol",
    "Paquete 2 · PMRT UA&TC / Petroperú": "Package 2 · PMRT UA&TC / Petroperú",
    "Spools, soportes y estructuras · Aeropuerto de Lima / LAP": "Spools, supports and structures · Lima Airport / LAP",
    "Sistema de Tratamiento de Agua · Mina San Rafael": "Water Treatment System · San Rafael Mine",
    "Spools con revestimiento · Cerro Corona / Gold Fields": "Lined spools · Cerro Corona / Gold Fields",
    "Líneas de Crudo y Carbón · Ampliación Horno 4": "Raw Meal and Coal Lines · Kiln 4 Expansion",
    "Reemplazo de Espesador de Relaves / Unidad Cuajone": "Tailings Thickener Replacement / Cuajone Unit",
    "Proyecto 3BM / MMG Las Bambas": "3BM Project / MMG Las Bambas",
    "Tailing System Shutdown y Escenario 2 · Ampliación Toromocho": "Tailing System Shutdown and Scenario 2 · Toromocho Expansion",
    "Spools y soportes · Minera Yanacocha": "Spools and supports · Minera Yanacocha",
    "Proyecto Gasnorp": "Gasnorp Project",
    "Proyecto Sidehill 2C / Cía. Minera Antamina": "Sidehill 2C Project / Cía. Minera Antamina",
    "Proyecto Buriticá / Continental Gold": "Buriticá Project / Continental Gold",
    "Spools con revestimiento · Minera Raura": "Lined spools · Minera Raura",
    "Trampas de Lanzamiento y Recepción de Raspatubos 6-8 · Savia Perú": "Pig Launchers and Receivers 6-8 · Savia Perú",
    "Proyecto Vacuum Tank / Aceros Arequipa": "Vacuum Tank Project / Aceros Arequipa",
    "Acero dúplex · Tren de Laminación / Aceros Arequipa": "Duplex steel · Rolling Mill / Aceros Arequipa",
    "Spools y soportes · Lote 95 / PetroTal": "Spools and supports · Block 95 / PetroTal",
    "Spools para relaves · Antamina": "Tailings spools · Antamina",
    "Superdúplex · Primera planta desaladora del Perú, agua potable / Provisur": "Super duplex · Peru's first desalination plant, drinking water / Provisur",
    "Acero dúplex · Planta Desaladora / Mina Justa": "Duplex steel · Desalination Plant / Mina Justa",
    "Spools con revestimiento · Aeropuerto de Lima / LAP": "Lined spools · Lima Airport / LAP",
    "Spools y soportes · Refinería / Repsol": "Spools and supports · Refinery / Repsol",
    "Spools y soportes · Minera Cerro Verde": "Spools and supports · Minera Cerro Verde",
    "Trampa Lanzadora y Receptora · Pluspetrol": "Pig Launcher and Receiver · Pluspetrol",
    "Trampas de lanzamiento y recepción · ODL": "Pig launchers and receivers · ODL",
    "Trampa Lanza Scraper · Gasnorp": "Scraper Launcher · Gasnorp",
    "Cobre Panamá · Calificación de soldadores 6G TIG/MIG / First Quantum": "Cobre Panamá · 6G TIG/MIG welder qualification / First Quantum"
  };
  D.projects.forEach(function (p) {
    if (PROJ[p.p]) p.p = PROJ[p.p];
    p.l = p.l.replace(/Perú/g, "Peru").replace(/Panamá/g, "Panama");
  });

  /* ---------- Asistente ---------- */
  window.PPS_CHAT_EN = {
    chips: ["What do you make?", "Materials and diameters", "Plant capacity", "Testing and quality", "Experience"],
    book: ["book", "booking", "schedule", "meeting", "appointment", "call", "videocall", "meet", "reserve", "arrange"],
    greet: ["hello", "hi", "hey", "greetings", "hola"],
    thanks: ["thanks", "thank", "great", "perfect", "excellent", "ok", "okay", "gracias"],
    kb: [
      { id: "fabrican", p: -1, k: ["make", "fabricate", "fabrication", "manufacture", "products", "offer", "services", "spool", "spools", "structure", "structures", "support", "supports", "equipment", "tank", "tanks", "hopper", "hoppers", "chute", "chutes", "launcher", "launchers", "receiver", "platework", "build", "produce"],
        a: "We fabricate <b>pipe spools</b>, <b>structures</b> (light, medium and heavy), <b>pipe supports</b>, <b>mechanical equipment</b> (tanks, hoppers, chutes), <b>pig launchers and receivers</b> and <b>platework</b>.\n\nThe service is end to end: supply, engineering, fabrication, NDT, hydrostatic testing, heat treatment, lining, painting and dispatch." },
      { id: "materiales", k: ["material", "materials", "steel", "steels", "carbon", "stainless", "duplex", "superduplex", "alloy", "alloys", "grade", "grades", "a106", "a312", "p91", "p22", "p11", "astm", "api", "dissimilar"],
        a: "We work with these materials:\n• <b>Carbon steel</b>: A36, A53, A106, A234, API 5L (3 – 48 mm)\n• <b>Stainless</b>: A312, A182, A790 (3 – 22 mm)\n• <b>Duplex and super duplex</b>: S32205, S32750, S32760 (3 – 28 mm)\n• <b>Alloys</b>: P5, P11, P22, P91 (4.76 – 42 mm)\n• Dissimilar joints and <b>HDPE</b>." },
      { id: "diametros", k: ["diameter", "diameters", "inch", "inches", "thickness", "thicknesses", "size", "sizes", "range", "72", "schedule", "large", "maximum", "minimum", "dimensions", "bore"],
        a: "We fabricate spools from <b>½” to 72”</b> in diameter, with wall thicknesses from <b>3 to 50 mm</b>. In HDPE we go up to <b>900 mm</b> (SDR 33 to SDR 11)." },
      { id: "hdpe", k: ["hdpe", "polyethylene", "fusion", "sdr", "plastic"],
        a: "Yes, we fabricate <b>HDPE</b> spools by butt fusion, up to <b>900 mm</b> in diameter, in SDR 33 to SDR 11." },
      { id: "capacidad", k: ["capacity", "production", "monthly", "month", "many", "volume", "output", "tonnes", "tons", "shift"],
        a: "The plant has a capacity of <b>30,000 diameter inches per month</b>, plus <b>100 tonnes/month</b> and <b>1,000 m²/month</b>. We dispatch between <b>6 and 8 units a day</b>." },
      { id: "planta", k: ["plant", "location", "located", "address", "where", "workshop", "shop", "facilities", "facility", "punta", "negra", "lima", "visit", "m2", "area", "map"],
        a: "We are at <b>Carretera Panamericana Sur Km 46, Punta Negra, Lima, Peru</b>. The plant covers more than <b>30,000 m²</b> and is laid out as a continuous process. If you would like to see it, I can book you a visit." },
      { id: "equipos", k: ["machines", "machinery", "crane", "cranes", "gantry", "cnc", "plasma", "oxyfuel", "lathe", "grooving", "victaulic", "miller", "threading", "welding"],
        a: "Main equipment:\n• 5 t and 15 t gantry cranes\n• CNC plasma and oxy-fuel cutting (2” to 24” pipe)\n• 110 Miller welding machines: GTAW, SMAW, FCAW, SAW and submerged arc\n• Victaulic grooving machines (Ø2” to Ø24”)\n• Engine lathe (Ø1000 mm swing, 3000 mm bed)\n• Heat treatment furnace up to 6 tonnes\n• Ridgid threading machines (½” to 4”)" },
      { id: "end", k: ["test", "testing", "tests", "ndt", "nde", "radiography", "gammagraphy", "ultrasonic", "ultrasound", "penetrant", "magnetic", "pmi", "hardness", "ferrite", "inspection", "inspector", "inspectors", "cwi", "itp", "nondestructive"],
        a: "We perform <b>non-destructive testing</b>: visual inspection, dye penetrant, gamma radiography, ultrasonic, magnetic particle, PMI, hardness and ferrite.\n\nWe have <b>CWI and Level 2</b> inspectors, prepare an <b>ITP for each project</b>, and the reports form part of the quality dossier." },
      { id: "calidad", k: ["quality", "iso", "9001", "certification", "certificate", "certificates", "certified", "dossier", "traceability", "wps", "pqr", "standard", "standards", "code", "codes"],
        a: "Our management system is <b>ISO 9001:2015 certified</b>. We work with qualified welding procedures (WPS, PQR), qualified welders, an ITP per project, stage-by-stage traceability and a quality dossier with every delivery." },
      { id: "hidro", k: ["hydrostatic", "hydrotest", "hydro", "pressure", "psi", "leak", "tightness"],
        a: "We carry out in-plant <b>hydrostatic tests</b> up to <b>5,000 PSI</b>, recorded on a pressure chart." },
      { id: "termico", k: ["heat", "treatment", "pwht", "furnace", "stress", "relief", "relieving"],
        a: "We do <b>heat treatment</b> in our own burner-fired furnace, with capacity up to <b>6 tonnes</b>, and a record of the temperature curve." },
      { id: "pintura", k: ["paint", "painting", "blasting", "sandblasting", "coating", "lining", "lined", "rubber", "polyurethane", "ceramic", "booth", "epoxy"],
        a: "We apply <b>internal and external lining</b> and paint to your project's specification:\n• Automatic and manual blasting: 250 m²/day\n• Paint booths: 2,500 m²\n• Supervision by the paint supplier at start-up, application and adhesion tests." },
      { id: "ingenieria", k: ["engineering", "isometric", "isometrics", "drawing", "drawings", "3d", "modelling", "modeling", "spoolgen", "spooling", "detail", "design"],
        a: "Yes, we do the <b>detail engineering</b>: shop fabrication drawings (Spoolgen) from your isometrics, 3D modelling and material management, with warehouse and production control in a database." },
      { id: "suministro", k: ["supply", "procure", "procurement", "import", "imported", "purchase", "pipe", "fittings", "flanges", "provide", "include", "includes"],
        a: "We can handle the <b>material supply</b>, local or imported, or fabricate with material you provide. We work it out according to your project." },
      { id: "despacho", k: ["dispatch", "transport", "shipping", "ship", "shipment", "logistics", "delivery", "deliver", "packing", "freight", "truck", "site", "export", "exports", "chile", "colombia", "international", "abroad", "countries"],
        a: "We handle <b>tagging, packing, loading and transport</b> to your site, locally and internationally. We have already exported to <b>Chile</b> (Spence SGO Project, 150,000 DI) and <b>Colombia</b> (Buriticá and ODL)." },
      { id: "experiencia", k: ["experience", "projects", "clients", "references", "worked", "years", "track", "record", "portfolio", "cases", "talara", "quellaveco", "antamina", "toquepala", "pampilla", "who"],
        a: "We have <b>9 years of experience</b> and more than <b>1.8 million diameter inches (DI)</b> processed. Some projects:\n• Talara Refinery Modernization: 588,000 DI\n• Spence SGO (Chile): 150,000 DI\n• La Pampilla Refinery: 117,000 DI\n• Quellaveco: 108,000 DI\n• Toquepala Mine: 100,544 DI\n\nThe full list is in the <a href=\"#proyectos\">Projects</a> section." },
      { id: "sectores", p: -1, k: ["sector", "sectors", "mining", "mine", "oil", "gas", "energy", "refinery", "refining", "infrastructure", "industry", "government", "state", "public", "sedapal", "petroleum"],
        a: "We serve <b>mining, oil &amp; gas, refining, energy and infrastructure</b>. We have fabricated for projects at Antamina, Las Bambas, Quellaveco, Petroperú, Repsol, Lima Airport Partners and desalination plants, among others." },
      { id: "precio", p: 3, k: ["price", "prices", "pricing", "cost", "costs", "quote", "quotation", "rate", "rates", "budget", "how much", "proposal"],
        a: "Prices depend on the material, diameters, scope of testing and painting, and schedule, so I do not handle rates here. For a quote you can write to <a href=\"mailto:ventas@ppssac.com\">ventas@ppssac.com</a> with your isometrics or scope, or I can book you a meeting with the sales team.", offer: true },
      { id: "plazo", p: 2, k: ["lead", "time", "times", "long", "when", "urgent", "fast", "schedule", "deadline", "date", "turnaround"],
        a: "Lead time depends on volume, material and scope (testing, heat treatment, painting). The plant runs as a continuous process, which shortens fabrication times. To give you a firm date, the best step is to review your scope with the sales team.", offer: true },
      { id: "contacto", k: ["contact", "email", "mail", "phone", "telephone", "write", "sales", "representative", "advisor", "human", "person", "salesperson", "manager"],
        a: "You can write to <a href=\"mailto:ventas@ppssac.com\">ventas@ppssac.com</a>. If you prefer, I can book you a meeting with a sales representative right now.", offer: true },
      { id: "trabajo", k: ["job", "jobs", "employment", "vacancy", "vacancies", "cv", "resume", "apply", "career", "careers", "internship"],
        a: "For job opportunities, write to <a href=\"mailto:recursos.humanos@ppssac.com\">recursos.humanos@ppssac.com</a>." },
      { id: "proveedor", k: ["supplier", "suppliers", "vendor", "vendors", "tender"],
        a: "If you would like to become a PPS supplier, write to <a href=\"mailto:logistica@ppssac.com\">logistica@ppssac.com</a>." }
    ]
  };

  root.classList.add("i18n-ready");
})();
