/* Trilingual (EN/ES/CA) strings + language context for the portfolio.
   Default language is English; the choice persists in localStorage and the
   nav's (ENG / ESP / CAT) selector switches it. t(key, vars) resolves a UI string;
   tp(work, field) resolves a per-project field (falls back to the English
   value already stored on the WORKS entry). */

import React, { createContext, useContext, useEffect, useState } from "react";

export const LANGS = ["en", "es", "ca"];

// Labels shown in the nav selector, in display order.
export const LANG_LABELS = { en: "ENG", es: "ESP", ca: "CAT" };

/* ---------------- Fixed UI strings ---------------------------------- */
export const STRINGS = {
  en: {
    // Nav
    "NAV.work": "Work",
    "NAV.about": "About",
    "NAV.contact": "Contact",
    // Home
    "HOME.manifesto": "Every idea comes alive when its concept shapes every detail.",
    "HOME.title": "Graphic Design\n& Visual Communication",
    "HOME.based": "Based in Barcelona.",
    "HOME.intro": "Working across visual identity,\nart direction and digital experiences.",
    "HOME.meta_label": "Disciplines,\nopen for commissions,\n2026.",
    "HOME.disciplines": "Brand Strategy\nVisual Identity\nArt direction\nPackaging\nCreative AI",
    // Work
    "WORK.section_title": "Brand Identity",
    "WORK.coming_soon": "Coming soon",
    "BC.home": "home",
    "BC.work": "work",
    "BC.about": "about",
    "BC.contact": "contact",
    // Case study labels
    "CASE.back": "All work",
    "CASE.details_head": "Details",
    // About
    "ABOUT.title": "As a human, as a designer.",
    "ABOUT.p1": "Hi, I'm Alberto Soler. A designer based in Barcelona in pursuit of greatness. I'm specialized in Brand Strategy, Visual Communication, Packaging and UI Design.",
    "ABOUT.p2": "As a human, I like to describe myself as sensitive and emotional — that's why my work routine bases itself in listening, understanding and thinking. I truly believe every design decision starts with a correct comprehension of the problem and the seek of a solution.",
    "ABOUT.p3": "As a designer, I see myself as a guide leading projects with careful attention to my clients, understanding their needs and translating them into creative and effective outcomes.",
    "ABOUT.p4": "My growing interest in Swiss design, sustainability, and conscious design has shaped the way I approach my work. It has taught me to view design not only as a form of visual communication, but as a universal tool capable of driving positive change and creating lasting impact.",
    "ABOUT.h2": "My Life.",
    "ABOUT.p5": "Outside the studio, life feeds the work. I grew up between Badalona and Montgat next to the coast, and most of what I care about — food, music, type, the way a shopfront is lettered — started as something I noticed walking around. I still collect those details obsessively.",
    "ABOUT.cta": "Start a conversation",
    // Contact
    "CONTACT.intro": "Form below or text me directly via email or social media. I read every brief personally and reply within less than two working days.",
    "CONTACT.ch_linkedin": "LinkedIn",
    // Form
    "FORM.label_name": "Your name",
    "FORM.ph_name": "David García",
    "FORM.label_email": "Email",
    "FORM.ph_email": "hello@example.com",
    "FORM.label_message": "Tell me about your project",
    "FORM.ph_message": "A few sentences — what you do, what you need, when you need it.",
    "FORM.attach": "Attach files",
    "FORM.send": "Send",
    "FORM.sending": "Sending…",
    "FORM.success_word": "Got it",
    "FORM.success_body": "Your message is on its way. I read everything personally and reply within two working days — either with a few clarifying questions, or a first conversation slot.",
    "FORM.error_title": "Couldn't send your message.",
    "FORM.error_api": "Something went wrong. Please try again, or email me directly.",
    "FORM.error_network": "Couldn't reach the server — check your connection, or email me directly.",
    // Footer
    "FOOTER.cta": "Let's talk.",
    "FOOTER.home": "home",
    "FOOTER.work": "work",
    "FOOTER.about": "about",
    "FOOTER.contact": "contact",
    "FOOTER.copyright": "© 2026 Alberto Soler · Montgat, Barcelona",
    "FOOTER.lang_note": "EN · ES · CA",
    "FOOTER.legal": "Legal Notice",
    "FOOTER.privacy": "Privacy Policy",
    // Legal notice
    "LEGAL.title": "Legal Notice",
    "LEGAL.intro": "In compliance with Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the following information is provided:",
    "LEGAL.k_owner": "Owner",
    "LEGAL.k_nif": "Tax ID (NIF)",
    "LEGAL.k_address": "Address",
    "LEGAL.v_address": "Carrer Francesc Layret, 98, Badalona, 08911, Spain",
    "LEGAL.k_email": "Email",
    "LEGAL.k_web": "Website",
    "LEGAL.k_activity": "Activity",
    "LEGAL.v_activity": "Graphic design, brand identity and packaging services.",
    "LEGAL.s1_h": "Purpose.",
    "LEGAL.s1_p": "This website is informative in nature and serves as a professional portfolio. Accessing and using it confers the status of user and implies acceptance of this Legal Notice.",
    "LEGAL.s2_h": "Intellectual property.",
    "LEGAL.s2_p": "All content on this site (designs, texts, images, logos and projects shown) is owned by Alberto Soler Alemany or by the respective clients, and is protected by intellectual property law. Its reproduction, distribution or modification without express authorisation is prohibited.",
    "LEGAL.s3_h": "Liability.",
    "LEGAL.s3_p": "The owner accepts no responsibility for any misuse of the content of this site, which shall be the sole responsibility of the user.",
    "LEGAL.s4_h": "Governing law.",
    "LEGAL.s4_p": "This Legal Notice is governed by Spanish law. In the event of any dispute, the parties submit to the courts and tribunals that have jurisdiction in accordance with the law.",
    // Privacy policy
    "PRIVACY.title": "Privacy Policy",
    "PRIVACY.s1_h": "Data Controller.",
    "PRIVACY.s1_p": "Alberto Soler Alemany · NIF 48134874X · Carrer Francesc Layret, 98, Badalona, 08911, Spain · work@albertosolerdesign.com",
    "PRIVACY.s2_h": "What data do we collect and for what purpose?",
    "PRIVACY.s2_p": "Through the contact form we collect your name, email address and the content of your message, for the sole purpose of handling and replying to your enquiry. No data is collected for any other purpose and no profiles are created.",
    "PRIVACY.s3_h": "Legal basis.",
    "PRIVACY.s3_p": "The processing is based on your consent, which you give by submitting the form.",
    "PRIVACY.s4_h": "Retention.",
    "PRIVACY.s4_p": "Data is kept for as long as necessary to handle your request and, thereafter, until you request its erasure.",
    "PRIVACY.s5_h": "Recipients and data processors.",
    "PRIVACY.s5_p": "Form submissions are handled through Web3Forms, a service that acts as a data processor and processes data on servers that may be located outside the European Economic Area, with the safeguards provided for by the applicable regulations. The site is hosted on Cloudflare Pages (Cloudflare, Inc.). No data is disclosed to third parties unless required by law.",
    "PRIVACY.s6_h": "Analytics and cookies.",
    "PRIVACY.s6_p": "This site uses Cloudflare Web Analytics, an analytics tool that does not use cookies or collect personally identifiable data from visitors. Therefore, this site does not install tracking or advertising cookies and does not require a consent banner. The browser's local storage is used solely to remember your language preference, a function necessary for the site to work.",
    "PRIVACY.s7_h": "Your rights.",
    "PRIVACY.s7_a": "You may exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to work@albertosolerdesign.com. You also have the right to lodge a complaint with the Agencia Española de Protección de Datos (Spanish Data Protection Agency, ",
    "PRIVACY.s7_b": ") if you believe the processing does not comply with the regulations.",
    // Meta / SEO
    "META.title": "Alberto Soler — Graphic Design & Visual Communication",
    "META.description": "Alberto Soler — graphic design & visual communication. Brand strategy, visual identity and art direction, based in Barcelona.",
    // Mail (form submission)
    "MAIL.subject": "New portfolio enquiry from {name}",
    // Accessibility (aria-labels)
    "A11Y.lang": "Switch language",
    "A11Y.menu_open": "Open menu",
    "A11Y.menu_close": "Close menu",
    "A11Y.prev_proj": "Previous projects",
    "A11Y.next_proj": "Next projects",
    "A11Y.prev_img": "Previous image",
    "A11Y.next_img": "Next image",
    "A11Y.breadcrumb": "Directory route",
    "A11Y.remove_file": "Remove {file}",
    "A11Y.mute": "Mute",
    "A11Y.unmute": "Unmute",
    // Image drop placeholders
    "IMG.hero": "Drag your portrait here",
    "IMG.about": "Click or drop a portrait",
    "IMG.work_card": "Drop {name} cover",
    "IMG.case_main": "Drop a {name} image",
    "IMG.gallery": "{name} · image {n}",
  },
  es: {
    // Nav
    "NAV.work": "Proyectos",
    "NAV.about": "Sobre Mí",
    "NAV.contact": "Contacto",
    // Home
    "HOME.manifesto": "Toda idea cobra vida cuando su concepto impacta en cada detalle.",
    "HOME.title": "Diseño Gráfico\n& Comunicación Visual",
    "HOME.based": "Ubicado en Barcelona.",
    "HOME.intro": "Dedicado a la creación de identidades visuales,\ndirección de arte y experiencias digitales.",
    "HOME.meta_label": "Disciplinas,\ndisponible para trabajar,\n2026.",
    "HOME.disciplines": "Estrategia de Marca\nIdentidad Visual\nDirección de Arte\nPackaging\nIA Creativa",
    // Work
    "WORK.section_title": "Identidad de Marca",
    "WORK.coming_soon": "Próximamente",
    "BC.home": "home",
    "BC.work": "proyectos",
    "BC.about": "sobre mí",
    "BC.contact": "contacto",
    // Case study labels
    "CASE.back": "Proyectos",
    "CASE.details_head": "Detalles",
    // About
    "ABOUT.title": "Como humano, como diseñador.",
    "ABOUT.p1": "Hola, soy Alberto Soler, diseñador afincado en Barcelona en busca de la excelencia y mejora constante. Estoy especializado en estrategia de marca, comunicación visual, packaging y diseño de interfaces.",
    "ABOUT.p2": "Como persona, me gusta describirme como alguien sensible y emocional, por eso, mi rutina de trabajo se basa en escuchar, comprender y reflexionar. Creo firmemente que toda decisión de diseño parte de una comprensión correcta del problema y de la búsqueda de una solución firme.",
    "ABOUT.p3": "Como diseñador, me considero un guía que dirige los proyectos prestando especial atención a mis clientes, comprendiendo sus necesidades y traduciéndolas en resultados creativos y eficaces.",
    "ABOUT.p4": "Mi creciente interés por el diseño suizo, la sostenibilidad y el diseño consciente ha marcado mi forma de enfocar mi trabajo. Me ha enseñado a considerar el diseño no solo como una forma de comunicación visual, sino como una herramienta universal capaz de impulsar un cambio positivo y generar un impacto duradero.",
    "ABOUT.h2": "Sobre Mí.",
    "ABOUT.p5": "Fuera del estudio, la vida inspira mi trabajo. Crecí entre Badalona y Montgat, cerca de la costa, y la mayor parte de lo que me apasiona —la comida, la música, la tipografía, el diseño de los letreros de las tiendas— surgió de cosas que me llamaban la atención mientras paseaba. Sigo recopilando esos detalles de forma obsesiva.",
    "ABOUT.cta": "Empieza una conversación.",
    // Contact
    "CONTACT.intro": "Rellena el formulario que aparece a continuación o envíame un mensaje directamente por correo electrónico o a través de las redes sociales.",
    "CONTACT.ch_linkedin": "LinkedIn",
    // Form
    "FORM.label_name": "Tu nombre",
    "FORM.ph_name": "Aina García",
    "FORM.label_email": "Email",
    "FORM.ph_email": "hello@example.com",
    "FORM.label_message": "Cuéntame sobre tu proyecto",
    "FORM.ph_message": "Qué haces, qué necesitas, cuál es el timing.",
    "FORM.attach": "Adjunta archivos",
    "FORM.send": "Enviar",
    "FORM.sending": "Enviando…",
    "FORM.success_word": "Entendido",
    "FORM.success_body": "Ya te he enviado el mensaje. Leo todo personalmente y respondo en un plazo de dos días laborables, ya sea con algunas preguntas aclaratorias o proponiendo una primera fecha para la conversación. Muchas gracias por contactar conmigo.",
    "FORM.error_title": "No pudimos enviar tu mensaje, vuelve a intentarlo.",
    "FORM.error_api": "Ha surgido un error. Inténtalo de nuevo o envíame un correo electrónico directamente.",
    "FORM.error_network": "No se ha podido conectar con el servidor: comprueba tu conexión o envíame un correo electrónico directamente.",
    // Footer
    "FOOTER.cta": "¡Hablemos!",
    "FOOTER.home": "home",
    "FOOTER.work": "proyectos",
    "FOOTER.about": "sobre mí",
    "FOOTER.contact": "contacto",
    "FOOTER.copyright": "© 2026 Alberto Soler · Montgat, Barcelona",
    "FOOTER.lang_note": "EN · ES · CA",
    "FOOTER.legal": "Aviso Legal",
    "FOOTER.privacy": "Política de Privacidad",
    // Aviso legal
    "LEGAL.title": "Aviso Legal",
    "LEGAL.intro": "En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los siguientes datos:",
    "LEGAL.k_owner": "Titular",
    "LEGAL.k_nif": "NIF",
    "LEGAL.k_address": "Domicilio",
    "LEGAL.v_address": "Carrer Francesc Layret, 98, Badalona, 08911, España",
    "LEGAL.k_email": "Correo electrónico",
    "LEGAL.k_web": "Sitio web",
    "LEGAL.k_activity": "Actividad",
    "LEGAL.v_activity": "Servicios de diseño gráfico, identidad de marca y packaging.",
    "LEGAL.s1_h": "Objeto.",
    "LEGAL.s1_p": "Este sitio web tiene carácter informativo y de portfolio profesional. El acceso y uso del mismo atribuye la condición de usuario e implica la aceptación de este Aviso Legal.",
    "LEGAL.s2_h": "Propiedad intelectual.",
    "LEGAL.s2_p": "Todos los contenidos del sitio (diseños, textos, imágenes, logotipos y proyectos mostrados) son titularidad de Alberto Soler Alemany o de sus respectivos clientes, y están protegidos por la normativa de propiedad intelectual. Queda prohibida su reproducción, distribución o modificación sin autorización expresa.",
    "LEGAL.s3_h": "Responsabilidad.",
    "LEGAL.s3_p": "El titular no se hace responsable del mal uso que se realice de los contenidos de este sitio, siendo responsabilidad exclusiva del usuario.",
    "LEGAL.s4_h": "Legislación aplicable.",
    "LEGAL.s4_p": "Este Aviso Legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a derecho.",
    // Política de privacidad
    "PRIVACY.title": "Política de Privacidad",
    "PRIVACY.s1_h": "Responsable del tratamiento.",
    "PRIVACY.s1_p": "Alberto Soler Alemany · NIF 48134874X · Carrer Francesc Layret, 98, Badalona, 08911, España · work@albertosolerdesign.com",
    "PRIVACY.s2_h": "¿Qué datos recogemos y con qué finalidad?",
    "PRIVACY.s2_p": "A través del formulario de contacto recogemos tu nombre, correo electrónico y el contenido del mensaje, con la única finalidad de atender y responder a tu consulta. No se recogen datos para ningún otro fin ni se elaboran perfiles.",
    "PRIVACY.s3_h": "Base legal.",
    "PRIVACY.s3_p": "El tratamiento se basa en tu consentimiento, que otorgas al enviar el formulario.",
    "PRIVACY.s4_h": "Conservación.",
    "PRIVACY.s4_p": "Los datos se conservan durante el tiempo necesario para atender tu solicitud y, posteriormente, hasta que solicites su supresión.",
    "PRIVACY.s5_h": "Destinatarios y encargados del tratamiento.",
    "PRIVACY.s5_p": "El envío del formulario se gestiona mediante Web3Forms, servicio que actúa como encargado del tratamiento y que procesa los datos en servidores que pueden ubicarse fuera del Espacio Económico Europeo, con las garantías previstas por la normativa aplicable. El sitio está alojado en Cloudflare Pages (Cloudflare, Inc.). No se ceden datos a terceros salvo obligación legal.",
    "PRIVACY.s6_h": "Analítica y cookies.",
    "PRIVACY.s6_p": "Este sitio utiliza Cloudflare Web Analytics, una herramienta de analítica que no emplea cookies ni recopila datos personales identificativos de los visitantes. Por ello, este sitio no instala cookies de seguimiento ni publicitarias y no requiere banner de consentimiento. Únicamente se utiliza el almacenamiento local del navegador para recordar tu preferencia de idioma, función necesaria para el funcionamiento del sitio.",
    "PRIVACY.s7_h": "Tus derechos.",
    "PRIVACY.s7_a": "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a work@albertosolerdesign.com. Asimismo, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (",
    "PRIVACY.s7_b": ") si consideras que el tratamiento no se ajusta a la normativa.",
    // Meta / SEO
    "META.title": "Alberto Soler — Diseño Gráfico & Comunicación Visual",
    "META.description": "Alberto Soler — Diseño Gráfico & Comunicación Visual. Estrategia de marca, identidad visual y dirección de arte, ubicado en Barcelona.",
    // Mail (form submission)
    "MAIL.subject": "[SOLICITUD WORK] {name}",
    // Accessibility (aria-labels)
    "A11Y.lang": "Cambiar idioma",
    "A11Y.menu_open": "Abrir menú",
    "A11Y.menu_close": "Cerrar menú",
    "A11Y.prev_proj": "Proyectos anteriores",
    "A11Y.next_proj": "Proyectos siguientes",
    "A11Y.prev_img": "Imagen anterior",
    "A11Y.next_img": "Imagen siguiente",
    "A11Y.breadcrumb": "Ruta de navegación",
    "A11Y.remove_file": "Eliminar {file}",
    "A11Y.mute": "Silenciar",
    "A11Y.unmute": "Activar sonido",
    // Image drop placeholders
    "IMG.hero": "Arrastra tu retrato aquí",
    "IMG.about": "Haz clic o suelta un retrato",
    "IMG.work_card": "Suelta la portada de {name}",
    "IMG.case_main": "Suelta una imagen de {name}",
    "IMG.gallery": "{name} · imagen {n}",
  },
  ca: {
    // Nav
    "NAV.work": "Projectes",
    "NAV.about": "Sobre Mi",
    "NAV.contact": "Contacte",
    // Home
    "HOME.manifesto": "Tota idea cobra vida quan el seu concepte impacta en cada detall.",
    "HOME.title": "Disseny Gràfic\n& Comunicació Visual",
    "HOME.based": "Ubicat a Barcelona.",
    "HOME.intro": "Dedicat a la creació d'identitats visuals,\ndirecció d'art i experiències digitals.",
    "HOME.meta_label": "Disciplines,\ndisponible per treballar,\n2026.",
    "HOME.disciplines": "Estratègia de Marca\nIdentitat Visual\nDirecció d'Art\nPackaging\nIA Creativa",
    // Work
    "WORK.section_title": "Identitat de Marca",
    "WORK.coming_soon": "Properament",
    "BC.home": "home",
    "BC.work": "projectes",
    "BC.about": "sobre mi",
    "BC.contact": "contacte",
    // Case study labels
    "CASE.back": "Projectes",
    "CASE.details_head": "Detalls",
    // About
    "ABOUT.title": "Com a humà, com a dissenyador.",
    "ABOUT.p1": "Hola, soc l'Alberto Soler, dissenyador establert a Barcelona a la recerca de l'excel·lència i la millora constant. Estic especialitzat en estratègia de marca, comunicació visual, packaging i disseny d'interfícies.",
    "ABOUT.p2": "Com a persona, m'agrada descriure'm com algú sensible i emocional; per això, la meva rutina de treball es basa a escoltar, comprendre i reflexionar. Crec fermament que tota decisió de disseny parteix d'una comprensió correcta del problema i de la recerca d'una solució ferma.",
    "ABOUT.p3": "Com a dissenyador, em considero un guia que dirigeix els projectes parant especial atenció als meus clients, comprenent les seves necessitats i traduint-les en resultats creatius i eficaços.",
    "ABOUT.p4": "El meu creixent interès pel disseny suís, la sostenibilitat i el disseny conscient ha marcat la manera com enfoco la meva feina. M'ha ensenyat a considerar el disseny no només com una forma de comunicació visual, sinó com una eina universal capaç d'impulsar un canvi positiu i generar un impacte durador.",
    "ABOUT.h2": "Sobre Mi.",
    "ABOUT.p5": "Fora de l'estudi, la vida inspira la meva feina. Vaig créixer entre Badalona i Montgat, a prop de la costa, i la major part del que m'apassiona —el menjar, la música, la tipografia, el disseny dels rètols de les botigues— va sorgir de coses que em cridaven l'atenció mentre passejava. Continuo recopilant aquests detalls de manera obsessiva.",
    "ABOUT.cta": "Comença una conversa.",
    // Contact
    "CONTACT.intro": "Omple el formulari que trobaràs a continuació o envia'm un missatge directament per correu electrònic o a través de les xarxes socials.",
    "CONTACT.ch_linkedin": "LinkedIn",
    // Form
    "FORM.label_name": "El teu nom",
    "FORM.ph_name": "Aina Garcia",
    "FORM.label_email": "Email",
    "FORM.ph_email": "hello@example.com",
    "FORM.label_message": "Explica'm el teu projecte",
    "FORM.ph_message": "Què fas, què necessites, quin és el timing.",
    "FORM.attach": "Adjunta fitxers",
    "FORM.send": "Enviar",
    "FORM.sending": "Enviant…",
    "FORM.success_word": "Entès",
    "FORM.success_body": "El teu missatge ja és en camí. Ho llegeixo tot personalment i responc en un termini de dos dies laborables, ja sigui amb algunes preguntes aclaridores o proposant una primera data per a la conversa. Moltes gràcies per contactar amb mi.",
    "FORM.error_title": "No hem pogut enviar el teu missatge, torna-ho a provar.",
    "FORM.error_api": "Hi ha hagut un error. Torna-ho a provar o envia'm un correu electrònic directament.",
    "FORM.error_network": "No s'ha pogut connectar amb el servidor: comprova la connexió o envia'm un correu electrònic directament.",
    // Footer
    "FOOTER.cta": "Parlem!",
    "FOOTER.home": "home",
    "FOOTER.work": "projectes",
    "FOOTER.about": "sobre mi",
    "FOOTER.contact": "contacte",
    "FOOTER.copyright": "© 2026 Alberto Soler · Montgat, Barcelona",
    "FOOTER.lang_note": "EN · ES · CA",
    "FOOTER.legal": "Avís Legal",
    "FOOTER.privacy": "Política de Privacitat",
    // Avís legal
    "LEGAL.title": "Avís Legal",
    "LEGAL.intro": "En compliment de la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), s'informa de les dades següents:",
    "LEGAL.k_owner": "Titular",
    "LEGAL.k_nif": "NIF",
    "LEGAL.k_address": "Domicili",
    "LEGAL.v_address": "Carrer Francesc Layret, 98, Badalona, 08911, Espanya",
    "LEGAL.k_email": "Correu electrònic",
    "LEGAL.k_web": "Lloc web",
    "LEGAL.k_activity": "Activitat",
    "LEGAL.v_activity": "Serveis de disseny gràfic, identitat de marca i packaging.",
    "LEGAL.s1_h": "Objecte.",
    "LEGAL.s1_p": "Aquest lloc web té caràcter informatiu i de portfolio professional. L'accés i l'ús d'aquest lloc atribueixen la condició d'usuari i impliquen l'acceptació d'aquest Avís Legal.",
    "LEGAL.s2_h": "Propietat intel·lectual.",
    "LEGAL.s2_p": "Tots els continguts del lloc (dissenys, textos, imatges, logotips i projectes mostrats) són titularitat d'Alberto Soler Alemany o dels seus respectius clients, i estan protegits per la normativa de propietat intel·lectual. Queda prohibida la seva reproducció, distribució o modificació sense autorització expressa.",
    "LEGAL.s3_h": "Responsabilitat.",
    "LEGAL.s3_p": "El titular no es fa responsable del mal ús que es faci dels continguts d'aquest lloc, que serà responsabilitat exclusiva de l'usuari.",
    "LEGAL.s4_h": "Legislació aplicable.",
    "LEGAL.s4_p": "Aquest Avís Legal es regeix per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals que corresponguin d'acord amb el dret.",
    // Política de privacitat
    "PRIVACY.title": "Política de Privacitat",
    "PRIVACY.s1_h": "Responsable del tractament.",
    "PRIVACY.s1_p": "Alberto Soler Alemany · NIF 48134874X · Carrer Francesc Layret, 98, Badalona, 08911, Espanya · work@albertosolerdesign.com",
    "PRIVACY.s2_h": "Quines dades recollim i amb quina finalitat?",
    "PRIVACY.s2_p": "A través del formulari de contacte recollim el teu nom, el correu electrònic i el contingut del missatge, amb l'única finalitat d'atendre i respondre la teva consulta. No es recullen dades per a cap altra finalitat ni s'elaboren perfils.",
    "PRIVACY.s3_h": "Base legal.",
    "PRIVACY.s3_p": "El tractament es basa en el teu consentiment, que atorgues en enviar el formulari.",
    "PRIVACY.s4_h": "Conservació.",
    "PRIVACY.s4_p": "Les dades es conserven durant el temps necessari per atendre la teva sol·licitud i, posteriorment, fins que en sol·licitis la supressió.",
    "PRIVACY.s5_h": "Destinataris i encarregats del tractament.",
    "PRIVACY.s5_p": "L'enviament del formulari es gestiona mitjançant Web3Forms, un servei que actua com a encarregat del tractament i que processa les dades en servidors que es poden ubicar fora de l'Espai Econòmic Europeu, amb les garanties previstes per la normativa aplicable. El lloc està allotjat a Cloudflare Pages (Cloudflare, Inc.). No es cedeixen dades a tercers excepte per obligació legal.",
    "PRIVACY.s6_h": "Analítica i galetes.",
    "PRIVACY.s6_p": "Aquest lloc utilitza Cloudflare Web Analytics, una eina d'analítica que no fa servir galetes ni recopila dades personals identificatives dels visitants. Per això, aquest lloc no instal·la galetes de seguiment ni publicitàries i no requereix bàner de consentiment. Únicament s'utilitza l'emmagatzematge local del navegador per recordar la teva preferència d'idioma, funció necessària per al funcionament del lloc.",
    "PRIVACY.s7_h": "Els teus drets.",
    "PRIVACY.s7_a": "Pots exercir els teus drets d'accés, rectificació, supressió, oposició, limitació del tractament i portabilitat escrivint a work@albertosolerdesign.com. Així mateix, tens dret a presentar una reclamació davant l'Agència Espanyola de Protecció de Dades (",
    "PRIVACY.s7_b": ") si consideres que el tractament no s'ajusta a la normativa.",
    // Meta / SEO
    "META.title": "Alberto Soler — Disseny Gràfic & Comunicació Visual",
    "META.description": "Alberto Soler — Disseny Gràfic & Comunicació Visual. Estratègia de marca, identitat visual i direcció d'art, ubicat a Barcelona.",
    // Mail (form submission) — same subject as ES so inbox filters keep working
    "MAIL.subject": "[SOLICITUD WORK] {name}",
    // Accessibility (aria-labels)
    "A11Y.lang": "Canviar idioma",
    "A11Y.menu_open": "Obrir menú",
    "A11Y.menu_close": "Tancar menú",
    "A11Y.prev_proj": "Projectes anteriors",
    "A11Y.next_proj": "Projectes següents",
    "A11Y.prev_img": "Imatge anterior",
    "A11Y.next_img": "Imatge següent",
    "A11Y.breadcrumb": "Ruta de navegació",
    "A11Y.remove_file": "Eliminar {file}",
    "A11Y.mute": "Silenciar",
    "A11Y.unmute": "Activar el so",
    // Image drop placeholders
    "IMG.hero": "Arrossega el teu retrat aquí",
    "IMG.about": "Fes clic o deixa anar un retrat",
    "IMG.work_card": "Deixa anar la portada de {name}",
    "IMG.case_main": "Deixa anar una imatge de {name}",
    "IMG.gallery": "{name} · imatge {n}",
  },
};

/* ---------------- Per-project ES / CA fields ------------------------ */
// English lives on the WORKS entries (screens.jsx); these override per field
// when the language is Spanish or Catalan. `name` is only set where the
// project's name itself translates; collaborators are [role, person] pairs.
export const PROJECT_I18N = {
  "onami": {
    es: {
      product: "Dirección Creativa, Identidad Visual, Packaging",
      collaborators: [["Director Creativo y Diseñador", "Alberto Soler"]],
      desc: "ONAMI es una marca especializada en productos para gatos. El encargo consiste en crear la marca desde cero: empezando por el naming, siguiendo con la identidad visual y terminando con el packaging de su primer producto, la arena de tofu para gatos. El briefing plantea tres condiciones: que la marca pueda crecer más allá de la arena hacia otros productos para mascotas, que tenga un posicionamiento premium pero accesible y que transmita tranquilidad y calma mediante un código minimalista.\n\nEl concepto nace de la asociación de varias ideas. Antes de pasar a la ideación del naming, se definieron cinco valores de marca, cuyas iniciales dieron lugar más adelante al nombre ONAMI. De esa asociación con el número 5 surge una regla que se aplica a todo el universo de la marca y que usa el 5 como eje: retículas basadas en múltiplos de 5, proporciones derivadas del número, un máximo de cinco formatos o sabores por producto y un isotipo que nace de multiplicar por cinco la forma base del símbolo.\n\nEl resultado de este anclaje conceptual y del storytelling es una identidad sobria, luminosa y con mucho aire, que se ve cuidada sin alejarse del uso diario y que transmite, con su delicadeza y su tono de comunicación, una sensación de calma, limpieza, amor y cercanía.",
    },
    ca: {
      product: "Direcció Creativa, Identitat Visual, Packaging",
      collaborators: [["Director Creatiu i Dissenyador", "Alberto Soler"]],
      desc: "ONAMI és una marca especialitzada en productes per a gats. L'encàrrec consisteix a crear la marca des de zero: començant pel naming, seguint amb la identitat visual i acabant amb el packaging del seu primer producte, la sorra de tofu per a gats. El briefing planteja tres condicions: que la marca pugui créixer més enllà de la sorra cap a altres productes per a mascotes, que tingui un posicionament prèmium però accessible i que transmeti tranquil·litat i calma mitjançant un codi minimalista.\n\nEl concepte neix de l'associació de diverses idees. Abans de passar a la ideació del naming, es van definir cinc valors de marca, les inicials dels quals van donar lloc més endavant al nom ONAMI. D'aquesta associació amb el número 5 sorgeix una regla que s'aplica a tot l'univers de la marca i que fa servir el 5 com a eix: retícules basades en múltiples de 5, proporcions derivades del número, un màxim de cinc formats o sabors per producte i un isotip que neix de multiplicar per cinc la forma base del símbol.\n\nEl resultat d'aquest ancoratge conceptual i de l'storytelling és una identitat sòbria, lluminosa i amb molt d'aire, que es veu acurada sense allunyar-se de l'ús diari i que transmet, amb la seva delicadesa i el seu to de comunicació, una sensació de calma, netedat, amor i proximitat.",
    },
  },
  "can-soler": {
    es: {
      product: "Identidad Visual, Packaging, Web, Redes Sociales",
      collaborators: [["Director Creativo", "Jordi Santamaria"], ["Diseñador", "Alberto Soler"], ["Fotografía y Redes", "Niumud"], ["Diseño de Interiores", "David Pablo García"]],
      desc: "Can Soler lleva más de 50 años haciendo helado y vendiendo turrón. El encargo se basa en una actualización de la marca al completo con la intención de llegar a un público más joven manteniendo la esencia de sus orígenes, tradición y valores. El resultado es una marca versátil y atemporal con la capacidad de comunicarse con los múltiples públicos objetivo de la empresa.",
    },
    ca: {
      product: "Identitat Visual, Packaging, Web, Xarxes Socials",
      collaborators: [["Director Creatiu", "Jordi Santamaria"], ["Dissenyador", "Alberto Soler"], ["Fotografia i Xarxes Socials", "Niumud"], ["Disseny d'Interiors", "David Pablo García"]],
      desc: "Can Soler fa més de 50 anys que elabora gelat i ven torró. L'encàrrec es basa en una actualització completa de la marca amb la intenció d'arribar a un públic més jove mantenint l'essència dels seus orígens, la tradició i els valors. El resultat és una marca versàtil i atemporal amb la capacitat de comunicar-se amb els múltiples públics objectiu de l'empresa.",
    },
  },
  "iaia": {
    es: {
      product: "Identidad Visual, Packaging",
      collaborators: [["Director Creativo", "Jordi Santamaria"], ["Diseñador", "Alberto Soler"], ["Fotografía", "Elisabet Encina"]],
      desc: "IAIA Cheesecake nace durante la pandemia y empieza a producir pasteles de queso con el nombre de «Iaia Artesana». El encargo consiste en un cambio de dirección y de foco de la marca, con una doble intención: por un lado, salir del estigma y de la sensación nostálgica que transmite la palabra «abuela»; por otro, crear un modelo de negocio muy concreto, la venta de cheesecakes en B2B y B2C. El resultado es una marca con un concepto visual basado en la simplicidad extrema, la pureza y la atemporalidad, con una fuerte influencia del minimalismo japonés.",
    },
    ca: {
      product: "Identitat Visual, Packaging",
      collaborators: [["Director Creatiu", "Jordi Santamaria"], ["Dissenyador", "Alberto Soler"], ["Fotografia", "Elisabet Encina"]],
      desc: "IAIA Cheesecake neix durant la pandèmia i comença a produir pastissos de formatge amb el nom d'«Iaia Artesana». L'encàrrec consisteix en un canvi de direcció i de focus de la marca, amb una doble intenció: d'una banda, sortir de l'estigma i de la sensació nostàlgica que transmet la paraula «iaia»; de l'altra, crear un model de negoci molt concret, la venda de cheesecakes en B2B i B2C. El resultat és una marca amb un concepte visual basat en la simplicitat extrema, la puresa i l'atemporalitat, amb una forta influència del minimalisme japonès.",
    },
  },
  "saint-louis": {
    es: {
      product: "Dirección Creativa, Identidad Visual",
      collaborators: [["Director Creativo y Diseñador", "Alberto Soler"]],
      desc: "«Saint Louis» es mi proyecto de final de carrera desarrollado en la universidad. El proyecto explora la investigación heráldica a través de un enfoque contemporáneo y minimalista, reinterpretando el simbolismo tradicional dentro de un lenguaje visual moderno.\n\nEl concepto que subyace al proyecto se basa en una sencilla pregunta: si un monarca medieval viviera hoy en día, ¿cómo serían su imagen, su comunicación visual y su marca personal?\n\nLa identidad se inspira en Luis IX de Francia, también conocido como San Luis, un monarca recordado por su humildad, devoción y fuerte vínculo con la fe católica.\n\nEl resultado es un sistema de identidad visual basado conceptualmente en el lujo silencioso que se divide en tres marcas distintas, cada una diseñada para un propósito específico: el símbolo del logotipo se utiliza para aplicaciones corporativas, el escudo heráldico representa la dimensión simbólica de la marca y la firma se reserva para la autoría y aplicaciones más personales.",
    },
    ca: {
      product: "Direcció Creativa, Identitat Visual",
      collaborators: [["Director Creatiu i Dissenyador", "Alberto Soler"]],
      desc: "«Saint Louis» és el meu projecte de final de grau, desenvolupat a la universitat. El projecte explora la recerca heràldica a través d'un enfocament contemporani i minimalista, reinterpretant el simbolisme tradicional dins d'un llenguatge visual modern.\n\nEl concepte que hi ha darrere del projecte es basa en una pregunta senzilla: si un monarca medieval visqués avui dia, com serien la seva imatge, la seva comunicació visual i la seva marca personal?\n\nLa identitat s'inspira en Lluís IX de França, també conegut com a Sant Lluís, un monarca recordat per la seva humilitat, devoció i fort vincle amb la fe catòlica.\n\nEl resultat és un sistema d'identitat visual basat conceptualment en el luxe silenciós que es divideix en tres marques diferents, cadascuna dissenyada per a un propòsit específic: el símbol del logotip s'utilitza per a aplicacions corporatives, l'escut heràldic representa la dimensió simbòlica de la marca i la signatura es reserva per a l'autoria i aplicacions més personals.",
    },
  },
  "creative4funnel": {
    es: {
      product: "Dirección Creativa, Identidad Visual",
      collaborators: [["Director Creativo y Diseñador", "Alberto Soler"]],
      desc: "El reto de Andorra Creator Studio era convertir el proyecto de Marc Ramos basado en el desarrollo de embudos de ventas y la organización de eventos a medida para emprendedores del sector de los productos informativos y creadores online, en una marca real y fácil de identificar. Inicialmente la identidad visual y su construcción basa el concepto visual en un entorno tecnológico y moderno, dando como resultado una imagen llamativa y versátil gracias a la capacidad de adaptación del isotipo de marca y el carácter de su paleta cromática. Esta imagen es identificable como CREATIVE4FUNNEL o Andorra Creator Studio.",
    },
    ca: {
      product: "Direcció Creativa, Identitat Visual",
      collaborators: [["Director Creatiu i Dissenyador", "Alberto Soler"]],
      desc: "El repte d'Andorra Creator Studio era convertir el projecte de Marc Ramos, basat en el desenvolupament d'embuts de vendes i l'organització d'esdeveniments a mida per a emprenedors del sector dels infoproductes i creadors en línia, en una marca real i fàcil d'identificar. Inicialment, la identitat visual i la seva construcció basen el concepte visual en un entorn tecnològic i modern, i donen com a resultat una imatge cridanera i versàtil gràcies a la capacitat d'adaptació de l'isotip de marca i al caràcter de la seva paleta cromàtica. Aquesta imatge és identificable com a CREATIVE4FUNNEL o com a Andorra Creator Studio.",
    },
  },
  "cheff": {
    es: {
      product: "Dirección Creativa, Identidad Visual",
      collaborators: [["Director Creativo y Diseñador", "Alberto Soler"]],
      desc: "CHEFF es una marca ficticia creada en el marco de un proyecto universitario. El reto consiste en crear una marca de entrega de bocadillos a domicilio que combine la sostenibilidad, la comodidad y una imagen de marca contemporánea. Durante la construcción y el desarrollo de la identidad visual, se plantea un concepto basado en una comunicación amable, de carácter infantil, con pequeñas ilustraciones como recurso gráfico.",
    },
    ca: {
      product: "Direcció Creativa, Identitat Visual",
      collaborators: [["Director Creatiu i Dissenyador", "Alberto Soler"]],
      desc: "CHEFF és una marca fictícia creada en el marc d'un projecte universitari. El repte consisteix a crear una marca de lliurament d'entrepans a domicili que combini la sostenibilitat, la comoditat i una imatge de marca contemporània. Durant la construcció i el desenvolupament de la identitat visual, es planteja un concepte basat en una comunicació amable, de caràcter infantil, amb petites il·lustracions com a recurs gràfic.",
    },
  },
  "embudoox": {
    es: {
      product: "Logotipo",
      collaborators: [["Director Creativo", "Marc Ramos"], ["Diseñador", "Alberto Soler"]],
      desc: "EMBUDOOX es una empresa de marketing digital con sede en Andorra, especializada en la estrategia y el desarrollo de embudos de ventas. Su identidad visual y emocional se basa en los conceptos de éxito, rendimiento y eficacia. El reto consiste en crear un logotipo disruptivo y con personalidad tecnológica. El resultado es una construcción en la que el infinito forma parte de la estructura, como referencia directa a los valores de la marca y a su atemporalidad.",
    },
    ca: {
      product: "Logotip",
      collaborators: [["Director Creatiu", "Marc Ramos"], ["Dissenyador", "Alberto Soler"]],
      desc: "EMBUDOOX és una empresa de màrqueting digital amb seu a Andorra, especialitzada en l'estratègia i el desenvolupament d'embuts de vendes. La seva identitat visual i emocional es basa en els conceptes d'èxit, rendiment i eficàcia. El repte consisteix a crear un logotip disruptiu i amb personalitat tecnològica. El resultat és una construcció en què l'infinit forma part de l'estructura, com a referència directa als valors de la marca i a la seva atemporalitat.",
    },
  },
  "cmp-spain": {
    es: {
      name: "Equipo Nacional de Pastelería Española",
      product: "Logotipo",
      collaborators: [["Director Creativo y Diseñador", "Alberto Soler"]],
      desc: "El encargo para el Equipo Nacional de Pastelería Española consiste en crear un logotipo que identifique tanto la nacionalidad del equipo como el sector pastelero. El concepto visual se basa en el minimalismo ilustrado y la línea: a partir de las siglas «ESP», el logotipo construye una estructura que evoca la silueta clásica de un pastel. Además, las tres letras pueden separarse para representar los colores de la bandera española.",
    },
    ca: {
      name: "Equip Nacional de Pastisseria Espanyola",
      product: "Logotip",
      collaborators: [["Director Creatiu i Dissenyador", "Alberto Soler"]],
      desc: "L'encàrrec per a l'Equip Nacional de Pastisseria Espanyola consisteix a crear un logotip que identifiqui tant la nacionalitat de l'equip com el sector pastisser. El concepte visual es basa en el minimalisme il·lustrat i la línia: a partir de les sigles «ESP», el logotip construeix una estructura que evoca la silueta clàssica d'un pastís. A més, les tres lletres es poden separar per representar els colors de la bandera espanyola.",
    },
  },
};

/* ---------------- Context ------------------------------------------- */
const interpolate = (str, vars) =>
  vars ? String(str).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : "")) : str;

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const s = localStorage.getItem("lang");
      if (LANGS.includes(s)) return s;
    } catch (e) {}
    return "en";
  });

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch (e) {}
  };

  const t = (key, vars) => {
    const dict = STRINGS[lang] || STRINGS.en;
    const val = dict[key] != null ? dict[key] : (STRINGS.en[key] != null ? STRINGS.en[key] : key);
    return interpolate(val, vars);
  };

  // Per-project field: ES/CA override when present, else the English value
  // already on the WORKS entry.
  const tp = (work, field) => {
    if (lang !== "en") {
      const o = PROJECT_I18N[work.id] && PROJECT_I18N[work.id][lang];
      if (o && o[field] != null) return o[field];
    }
    return work[field];
  };

  // Keep <html lang>, the tab title and the meta description in sync.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t("META.title");
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", t("META.description"));
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t, tp }}>
      {children}
    </LangContext.Provider>);

}

export function useLang() {
  const ctx = useContext(LangContext);
  // Safe fallback so a component used outside the provider still renders (EN).
  if (!ctx) {
    const t = (key, vars) => interpolate(STRINGS.en[key] != null ? STRINGS.en[key] : key, vars);
    return { lang: "en", setLang: () => {}, t, tp: (w, f) => w[f] };
  }
  return ctx;
}
