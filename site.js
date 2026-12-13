const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

const translations = {
  "If Windows resolves the domain but Chrome cannot open it": "Si Windows resuelve el dominio, pero Chrome no lo abre",
  "If nslookup works in Windows, but Chrome shows ERR_NAME_NOT_RESOLVED, compare with another browser and try these steps:": "Si nslookup funciona en Windows, pero Chrome muestra ERR_NAME_NOT_RESOLVED, compara con otro navegador y prueba estos pasos:",
  "In Chrome, open": "En Chrome, abre",
  "and select": "y selecciona",
  "and": "y",
  ". Do not use": ". No uses",
  "Clear host cache": "Borrar caché de host",
  "Close idle sockets": "Cerrar sockets inactivos",
  "Flush socket pools": "Vaciar grupos de sockets",
  "Chrome Settings > Privacy and security > Security > Use secure DNS": "Configuración de Chrome > Privacidad y seguridad > Seguridad > Usar DNS seguro",
  "Open": "Abre",
  "If the issue persists, check": "Si el problema persiste, revisa",
  ". Temporarily try another secure DNS provider or turn it off for diagnosis, then restore your preference.": ". Prueba temporalmente otro proveedor de DNS seguro o desactívalo para diagnosticar; luego restaura tu preferencia.",
  "Try an Incognito window with": "Prueba en una ventana de incógnito con",
  "and also try Microsoft Edge. Incognito helps rule out extensions, but does not necessarily clear the DNS cache.": "y también en Microsoft Edge. La ventana de incógnito ayuda a descartar extensiones, pero no necesariamente vacía la caché DNS.",
  "Check GitHub Pages and the HTTPS certificate": "Comprueba GitHub Pages y el certificado HTTPS",
  "Test the direct project site URL:": "Prueba la dirección directa del sitio de proyecto:",
  "Do not use": "No uses",
  "; that is not this site's URL.": "; esa no es la dirección de este sitio.",
  "You can also run this in Command Prompt:": "También puedes ejecutar esto en Símbolo del sistema:",
  ". A response of": ". Una respuesta de",
  "or a redirect to": "o una redirección a",
  "means the server responded. Also test in Edge for comparison.": "indica que el servidor respondió. Prueba igualmente en Edge para comparar.",
  "If the direct URL shows a 404, check GitHub": "Si la URL directa muestra un error 404, revisa en GitHub",
  "to confirm deployment completed successfully and that": "para confirmar que el despliegue terminó correctamente y que",
  "is set to GitHub Actions.": "está configurado para usar GitHub Actions.",
  "If GitHub says the TLS certificate is being provisioned, wait and check again": "Si GitHub indica que el certificado TLS está en proceso, espera y revisa de nuevo",
  ". Do not remove or resave the domain while it is being issued. Enable": ". No quites ni vuelvas a guardar el dominio mientras se emite. Activa",
  "when GitHub makes it available.": "cuando GitHub lo habilite.",
  "If it still does not load, note the exact error, the result of": "Si aún no carga, anota el error exacto, el resultado de",
  "and whether the direct GitHub Pages URL works; this helps distinguish a DNS, deployment, or certificate issue.": "y si la URL directa de GitHub Pages funciona; esos datos ayudan a distinguir un problema de DNS, despliegue o certificado.",
  "Solución de problemas de DNS en GitHub Pages": "Troubleshooting GitHub Pages DNS",
  "Si GitHub muestra": "If GitHub shows",
  "o el mensaje “Domain's DNS record could not be retrieved”, sus servidores de validación no pueden consultar los registros DNS del dominio. Esto suele deberse a los nameservers, registros DNS incorrectos o cambios que aún se están propagando. Si antes aparecía": "or the message “Domain's DNS record could not be retrieved”, GitHub's validation servers cannot query the domain's DNS records. This is usually caused by nameservers, incorrect DNS records, or changes that are still propagating. If you previously saw",
  ", el estado cambió, pero todavía hay que confirmar que los registros actuales se puedan consultar públicamente.": ", the status has changed, but you still need to confirm that the current records are publicly resolvable.",
  "1. Revisa los nameservers en Porkbun": "1. Check the nameservers in Porkbun",
  "En Porkbun, abre": "In Porkbun, open",
  "Domain Management": "Administración de dominios",
  "Selecciona": "Select",
  "Details": "Detalles",
  "junto a": "next to",
  "Authoritative Nameservers": "Nameservers autoritativos",
  "Busca la fila": "Find the row",
  "Edit": "Editar",
  "Custom domain": "Dominio personalizado",
  "Remove": "Quitar",
  "Save": "Guardar",
  "DNS": "DNS",
  "GitHub Pages": "GitHub Pages",
  "Porkbun": "Porkbun",
  "in your GitHub repository": "en el repositorio de GitHub",
  "YouTube": "YouTube",
  "Si usas Porkbun para administrar DNS, confirma que aparezcan los cuatro nameservers predeterminados que Porkbun asigna a tu dominio. Si aparecen vacíos o personalizados, selecciona": "If Porkbun manages your DNS, confirm that all four default nameservers assigned to your domain are listed. If they are blank or custom, select",
  "y elige los nameservers predeterminados de Porkbun.": "and choose Porkbun's default nameservers.",
  "Los nameservers son nombres de host, no direcciones web. Consulta la": "Nameservers are hostnames, not web addresses. See the",
  "discusión de GitHub Community sobre este error": "GitHub Community discussion about this error",
  "para obtener contexto adicional.": "for additional context.",
  "2. Comprueba la propagación pública": "2. Check public DNS propagation",
  "Antes de volver a validar en GitHub, consulta los registros con": "Before asking GitHub to validate again, look up the records with",
  "Busca": "Look up",
  "con tipo": "with record type",
  "Debe apuntar a": "It should point to",
  "Deben aparecer las cuatro direcciones IP de GitHub Pages indicadas arriba.": "The four GitHub Pages IP addresses listed above should appear.",
  "Si el dominio se registró o cambió de nameservers recientemente, la publicación en los servidores DNS puede tardar. Espera y vuelve a comprobar los resultados antes de cambiar la configuración de GitHub. Consulta también la": "If the domain was recently registered or its nameservers changed, DNS propagation may take time. Wait and check again before changing GitHub settings. Also see the",
  "discusión de GitHub Community sobre propagación del DNS": "GitHub Community discussion about DNS propagation",
  "3. Vuelve a intentar la validación de GitHub": "3. Retry GitHub's validation",
  "Haz esto solo después de que las consultas DNS públicas muestren los registros correctos:": "Do this only after public DNS lookups show the correct records:",
  "En el repositorio de GitHub, abre": "In your GitHub repository, open",
  "y luego": "then",
  "Junto al dominio personalizado, selecciona": "Next to the custom domain, select",
  "y guarda.": "and save.",
  "Espera entre 60 y 90 segundos.": "Wait 60 to 90 seconds.",
  "Vuelve a ingresar": "Enter again",
  "Si el error continúa, comparte los resultados de WhatsMyDNS para los registros": "If the error persists, share the WhatsMyDNS results for the",
  "además de los nameservers que aparecen en los detalles del dominio de Porkbun.": "along with the nameservers shown in Porkbun's domain details.",
  "Web": "Sitios web",
  "Digital": "Presencia digital",
  "Workflow": "Procesos",
  "Direction": "Orientación",
  "Guidance": "Asesoría",
  "Inventory": "Inventario",
  "Privacy": "Privacidad",
  "Deployment": "Publicación",
  "Publish the website with GitHub Pages.": "Publica el sitio con GitHub Pages.",
  "Follow these steps to connect the repository to Porkbun and enable HTTPS for the public domain.": "Sigue estos pasos para conectar el repositorio con Porkbun y habilitar HTTPS en el dominio público.",
  "Before starting": "Antes de comenzar",
  "Antes de comenzar": "Before starting",
  "Confirm that the Supabase SQL setup is complete, the public publishable key is configured, and the latest changes are pushed to the Omar branch.": "Confirma que la configuración SQL de Supabase esté completa, que la clave pública sea válida y que los cambios más recientes estén publicados en la rama Omar.",
  "Confirma que la configuración SQL de Supabase esté completa, que la clave pública sea válida y que los cambios más recientes estén publicados en la rama Omar.": "Confirm that the Supabase SQL setup is complete, the public publishable key is configured, and the latest changes are pushed to the Omar branch.",
  "1. Add the DNS records in Porkbun": "1. Agrega los registros DNS en Porkbun",
  "1. Agrega los registros DNS en Porkbun": "1. Add the DNS records in Porkbun",
  "2. Configure GitHub Pages": "2. Configura GitHub Pages",
  "2. Configura GitHub Pages": "2. Configure GitHub Pages",
  "3. Enable the secure connection": "3. Habilita la conexión segura",
  "3. Habilita la conexión segura": "3. Enable the secure connection",
  "4. Verify DNS": "4. Verifica el DNS",
  "4. Verifica el DNS": "4. Verify DNS",
  "Publish timing": "Tiempos de publicación",
  "Tiempos de publicación": "Publish timing",
  "Inicia sesión en": "Sign in at",
  "Sign in at": "Inicia sesión en",
  "Administración de dominios": "Domain Management",
  "Domain Management": "Administración de dominios",
  "Edit DNS Records": "Edit DNS Records",
  "Edit DNS Records": "Editar registros DNS",
  "Editar registros DNS": "Edit DNS Records",
  "Registro WWW": "WWW record",
  "WWW record": "Registro WWW",
  "Agrega este registro CNAME:": "Add this CNAME record:",
  "Add this CNAME record:": "Agrega este registro CNAME:",
  "Tipo": "Type",
  "Type": "Tipo",
  "Host": "Host",
  "Respuesta": "Answer",
  "Answer": "Respuesta",
  "600 o Automático": "600 or Automatic",
  "600 or Automatic": "600 o Automático",
  "o vacío": "or blank",
  "or blank": "o vacío",
  "Dominio raíz": "Root Domain",
  "Root Domain": "Dominio raíz",
  "Abre el repositorio": "Open the",
  "Open the": "Abre el repositorio",
  "en GitHub.": "repository on GitHub.",
  "repository on GitHub.": "en GitHub.",
  "Selecciona": "Select",
  "Select": "Selecciona",
  "En": "Under",
  "Under": "En",
  "selecciona": "select",
  "select": "selecciona",
  "ingresa": "enter",
  "enter": "ingresa",
  "Espera a que GitHub verifique los registros DNS y emita el certificado HTTPS. Cuando esté disponible, habilita": "Wait for GitHub to verify the DNS records and issue the HTTPS certificate. When available, enable",
  "Wait for GitHub to verify the DNS records and issue the HTTPS certificate. When available, enable": "Espera a que GitHub verifique los registros DNS y emita el certificado HTTPS. Cuando esté disponible, habilita",
  "Abre PowerShell y ejecuta:": "Open PowerShell and run:",
  "Open PowerShell and run:": "Abre PowerShell y ejecuta:",
  "Debe resolverse a": "It should resolve to",
  "It should resolve to": "Debe resolverse a",
  "o a una dirección correspondiente de GitHub Pages.": "or a corresponding GitHub Pages address.",
  "or a corresponding GitHub Pages address.": "o a una dirección correspondiente de GitHub Pages.",
  "Confirm that the Supabase SQL setup is complete, the public publishable key is configured, and the latest changes are pushed to the": "Confirma que la configuración SQL de Supabase esté completa, que la clave pública sea válida y que los cambios más recientes estén publicados en la rama",
  "Apex-domain records": "Registros del dominio principal",
  "To make the domain work without": "Para que el dominio funcione sin",
  ", agrega estos registros A:": "add these A records:",
  "Porkbun may label the apex Host field as": "Porkbun puede identificar el campo Host principal como",
  "or allow it to remain blank.": "o permitir que quede vacío.",
  "Open the": "Abre el",
  "Open the": "Abre el",
  "repository on GitHub.": "en el repositorio de GitHub.",
  "Settings": "Configuración",
  "Pages": "Páginas",
  "Build and deployment": "Compilación y despliegue",
  "GitHub Actions": "GitHub Actions",
  "Custom domain": "Dominio personalizado",
  "Save": "Guardar",
  "Enforce HTTPS": "Forzar HTTPS",
  "Antes de comenzar": "Before starting",
  "1. Agrega los registros DNS en Porkbun": "1. Add the DNS records in Porkbun",
  "Confirma que la configuración SQL de Supabase esté completa, que la clave pública sea válida y que los cambios más recientes estén publicados en la rama": "Confirm that the Supabase SQL setup is complete, the public publishable key is configured, and the latest changes are pushed to the",
  "Administración de dominios": "Domain Management",
  "Editar registros DNS": "Edit DNS Records",
  "Registro WWW": "WWW record",
  "Agrega este registro CNAME:": "Add this CNAME record:",
  "Tipo": "Type",
  "Respuesta": "Answer",
  "Automático": "Automatic",
  "600 o Automático": "600 or Automatic",
  "Registros del dominio principal": "Apex-domain records",
  "Para que el dominio funcione sin": "To make the domain work without",
  "agrega estos registros A:": "add these A records:",
  "o vacío": "or blank",
  "Porkbun puede identificar el campo Host principal como": "Porkbun may label the apex Host field as",
  "o permitir que quede vacío.": "or allow it to remain blank.",
  "2. Configura GitHub Pages": "2. Configure GitHub Pages",
  "Abre el repositorio": "Open the",
  "en GitHub.": "repository on GitHub.",
  "Selecciona": "Select",
  "En": "Under",
  "selecciona": "select",
  "ingresa": "enter",
  "3. Habilita la conexión segura": "3. Enable the secure connection",
  "Espera a que GitHub verifique los registros DNS y emita el certificado HTTPS. Cuando esté disponible, habilita": "Wait for GitHub to verify the DNS records and issue the HTTPS certificate. When available, enable",
  "4. Verifica el DNS": "4. Verify DNS",
  "Abre PowerShell y ejecuta:": "Open PowerShell and run:",
  "Debe resolverse a": "It should resolve to",
  "o a una dirección correspondiente de GitHub Pages.": "or a corresponding GitHub Pages address.",
  "Los cambios DNS pueden tardar entre varios minutos y 48 horas en propagarse. Después de la verificación, abre": "DNS changes may take several minutes to 48 hours to propagate. After DNS verification, open",
  "DNS changes may take several minutes to 48 hours to propagate. After DNS verification, open": "Los cambios DNS pueden tardar entre varios minutos y 48 horas en propagarse. Después de la verificación, abre",
  "y prueba todas las páginas, ambos idiomas y el formulario de comentarios.": "and test every page, both languages, and the comments form.",
  "and test every page, both languages, and the comments form.": "y prueba todas las páginas, ambos idiomas y el formulario de comentarios.",
  "add these A records:": "agrega estos registros A:",
  "Website": "Sitio web",
  "How this website uses information.": "Cómo este sitio utiliza la información.",
  "This policy explains the information this website collects, how it is used, and the choices available to visitors.": "Esta política explica qué información recopila este sitio, cómo se utiliza y qué opciones tienen los visitantes.",
  "Information you provide": "Información que proporcionas",
  "When you submit a comment, the website stores the name and message you enter. Comments are displayed publicly on the comments page and may be retained in the website's comments database.": "Cuando envías un comentario, el sitio almacena el nombre y el mensaje que ingresas. Los comentarios se muestran públicamente en la página de comentarios y pueden conservarse en la base de datos del sitio.",
  "Comments and third-party services": "Comentarios y servicios externos",
  "The comments feature uses Supabase to store and retrieve public comments. When you submit or view a comment, Supabase may receive technical information such as your IP address and browser request details needed to provide the service.": "La sección de comentarios utiliza Supabase para almacenar y mostrar comentarios públicos. Al enviar o consultar un comentario, Supabase puede recibir información técnica, como tu dirección IP y los datos de la solicitud de tu navegador, necesarios para prestar el servicio.",
  "Language preference": "Preferencia de idioma",
  "The website uses browser session storage to remember whether you selected English or Spanish during your visit. It does not use that storage to track you across websites.": "El sitio utiliza el almacenamiento de sesión del navegador para recordar si elegiste inglés o español durante tu visita. No usa ese almacenamiento para rastrearte en otros sitios web.",
  "Cookies and hosting logs": "Cookies y registros del alojamiento",
  "The website itself does not intentionally set cookies for advertising or analytics. The hosting provider or content delivery network may create standard server logs or security records containing technical information, such as IP addresses and pages requested.": "Este sitio no establece de forma deliberada cookies publicitarias ni de análisis. El proveedor de alojamiento o de distribución de contenido puede generar registros estándar del servidor o registros de seguridad que contienen información técnica, como direcciones IP y páginas solicitadas.",
  "The website itself does not intentionally set cookies or use analytics tracking. The hosting provider or content delivery network may create standard server logs or security records containing technical information, such as IP addresses and pages requested.": "Este sitio no establece de forma deliberada cookies ni utiliza herramientas de análisis. El proveedor de alojamiento o de distribución de contenido puede generar registros estándar del servidor o registros de seguridad que contienen información técnica, como direcciones IP y páginas solicitadas.",
  "How information is used": "Cómo se usa la información",
  "Submitted information is used to operate and display the comments feature, maintain the website, prevent abuse, and respond to questions or removal requests.": "La información enviada se utiliza para operar y mostrar la sección de comentarios, mantener el sitio, prevenir abusos y responder preguntas o solicitudes de eliminación.",
  "Information sharing": "Compartir información",
  "Public comments are visible to website visitors. Comment data is processed through Supabase, and it may be disclosed if required by law or to protect the website and its users.": "Los comentarios públicos son visibles para las personas que visitan el sitio. Los datos de los comentarios se procesan mediante Supabase y podrían divulgarse si así lo exige la ley o para proteger el sitio y sus usuarios.",
  "Comment removal requests": "Solicitudes de eliminación de comentarios",
  "To request removal or correction of a public comment, contact us using the email address or phone number in the footer. Include the comment text, its approximate date, and the page where it appeared so we can locate it.": "Para solicitar la eliminación o corrección de un comentario público, contáctanos mediante el correo electrónico o el número de teléfono indicado en el pie de página. Incluye el texto del comentario, su fecha aproximada y la página donde apareció para que podamos localizarlo.",
  "Retention": "Conservación",
  "Public comments may remain visible until they are removed by the site owner. Technical hosting records may be retained according to the hosting or security provider's retention settings.": "Los comentarios públicos pueden permanecer visibles hasta que el administrador del sitio los elimine. Los registros técnicos del alojamiento pueden conservarse según la configuración de retención del proveedor de alojamiento o seguridad.",
  "Your choices": "Tus opciones",
  "You may choose not to submit a comment or to avoid including sensitive personal information in a comment. Please do not post passwords, payment details, private information, or information about someone else without permission.": "Puedes decidir no enviar un comentario o evitar incluir información personal sensible. No publiques contraseñas, datos de pago, información privada ni datos personales de otras personas sin su autorización.",
  "Children's privacy": "Privacidad de menores",
  "This website is not directed to children under 13. We ask visitors not to submit personal information for children.": "Este sitio no está dirigido a menores de 13 años. Solicitamos a los visitantes que no publiquen información personal de menores.",
  "Policy updates": "Cambios a esta política",
  "This policy may be updated as the website or its services change. The most recent update date will be shown below.": "Esta política puede actualizarse cuando cambien el sitio o sus servicios. La fecha de actualización más reciente aparecerá a continuación.",
  "Last updated:": "Última actualización:",
  "December 13, 2026": "13 de diciembre de 2026",
  "Ideas into digital experiences": "Ideas convertidas en experiencias digitales",
  "Home": "Inicio",
  "Menu": "Menú",
  "Make your next digital move count.": "Haz que tu próximo paso digital cuente.",
  "Paulino Digital Solutions turns your ideas into clear, useful digital experiences.": "Paulino Digital Solutions convierte tus ideas en experiencias digitales claras y útiles.",
  "Explore our services": "Conoce nuestros servicios",
  "Get to know us": "Conócenos",
  "Thoughtful design. Practical technology. Built around what you need.": "Diseño bien pensado. Tecnología práctica. Soluciones hechas para ti.",
  "What we do": "Lo que hacemos",
  "Digital solutions, made more approachable.": "Soluciones digitales más sencillas y accesibles.",
  "From the first idea to the finished experience, we focus on clear communication and work that serves a real purpose.": "Desde la primera idea hasta el resultado final, priorizamos la comunicación clara y soluciones con un propósito.",
  "Web design & development": "Diseño y desarrollo web",
  "Responsive, easy-to-use websites that help your business put its best foot forward online.": "Sitios web adaptables y fáciles de usar para que tu negocio destaque en internet.",
  "View services": "Ver servicios",
  "Digital process solutions": "Soluciones para procesos digitales",
  "Practical ways to simplify repetitive tasks and make everyday digital work feel smoother.": "Formas prácticas de simplificar tareas repetitivas y agilizar el trabajo digital diario.",
  "Technology guidance": "Asesoría tecnológica",
  "Thoughtful recommendations to help you choose the right next step for your digital presence.": "Recomendaciones para ayudarte a elegir el mejor próximo paso para tu presencia digital.",
  "Inventory tracking & control": "Seguimiento y control de inventario",
  "Keep track of stock, monitor inventory changes, and make day-to-day inventory management easier.": "Controla las existencias, registra los cambios y simplifica la gestión diaria de tu inventario.",
  "Have an idea in mind?": "¿Tienes una idea en mente?",
  "Explore what we do and find a good place to begin.": "Conoce nuestro trabajo y encuentra el mejor punto de partida.",
  "See our portfolio": "Ver proyectos",
  "Services": "Servicios",
  "Support for your next digital step.": "Impulso para tu próximo paso digital.",
  "Flexible digital services to help you build a strong online presence, improve the way you work, and make confident technology choices.": "Servicios digitales flexibles para fortalecer tu presencia en línea, mejorar tus procesos y tomar decisiones tecnológicas con confianza.",
  "How we can help": "Cómo podemos ayudarte",
  "Every project starts with understanding your goals. We can shape the right mix of design, development, and practical guidance around them.": "Cada proyecto comienza por entender tus objetivos. Combinamos diseño, desarrollo y orientación práctica según lo que necesites.",
  "Website design & development": "Diseño y desarrollo de sitios web",
  "Custom, responsive websites with clear navigation, accessible layouts, and a consistent brand presence across screen sizes.": "Sitios web personalizados y adaptables, con navegación clara, diseños accesibles y una imagen de marca coherente en cualquier pantalla.",
  "Digital presence": "Presencia digital",
  "Help planning and refining the content, structure, and visual details that make it easier for people to understand what you offer.": "Te ayudamos a planificar y mejorar el contenido, la estructura y el diseño para que tus clientes comprendan mejor lo que ofreces.",
  "Workflow & automation": "Procesos y automatización",
  "Explore practical opportunities to streamline repeated digital tasks and make processes simpler to follow.": "Identificamos maneras prácticas de agilizar las tareas repetitivas y simplificar los procesos digitales.",
  "Technology consulting": "Consultoría tecnológica",
  "One-on-one guidance to assess options, clarify requirements, and choose a sensible path forward for your project.": "Asesoría personalizada para evaluar opciones, aclarar requisitos y definir el mejor camino para tu proyecto.",
  "Plan a practical way to track stock, record inventory changes, and keep essential item information organized.": "Diseñamos una forma práctica de controlar las existencias, registrar movimientos y mantener organizada la información de tus productos.",
  "Not sure where to start?": "¿No sabes por dónde empezar?",
  "Take a look at the project concepts or learn more about our approach.": "Explora nuestras ideas de proyectos o conoce mejor nuestro enfoque.",
  "About us": "Quiénes somos",
  "About Us": "Quiénes somos",
  "Good technology should feel useful.": "La tecnología debe ser realmente útil.",
  "Paulino Digital Solutions is built around a simple idea: digital tools should make it easier to reach your goals, not harder to get there.": "Paulino Digital Solutions parte de una idea sencilla: las herramientas digitales deben acercarte a tus metas, no complicarte el camino.",
  "A thoughtful, practical approach": "Un enfoque práctico y bien pensado",
  "We bring design and technology together to help people and businesses create a clearer online presence and more effective digital workflows. We listen first, keep the process collaborative, and focus on solutions that fit the needs of each project.": "Combinamos diseño y tecnología para ayudar a personas y empresas a fortalecer su presencia en línea y mejorar sus procesos digitales. Primero escuchamos, trabajamos en equipo y buscamos soluciones que respondan a las necesidades de cada proyecto.",
  "Whether you are starting from scratch or improving something you already have, our aim is to make the path forward understandable and the result straightforward to use.": "Ya sea que empieces desde cero o quieras mejorar lo que ya tienes, nuestro objetivo es ofrecerte un camino claro y un resultado fácil de usar.",
  "People first": "Las personas primero",
  "Start with the people who will use the solution and the goals they need it to support.": "Pensamos primero en quienes usarán la solución y en los objetivos que debe ayudarles a alcanzar.",
  "Clarity always": "Claridad en cada paso",
  "Make decisions, communication, and digital experiences easier to understand.": "Hacemos que las decisiones, la comunicación y las experiencias digitales sean más fáciles de entender.",
  "Purposeful work": "Trabajo con propósito",
  "Choose practical, considered solutions instead of adding complexity for its own sake.": "Elegimos soluciones prácticas y bien pensadas, sin complicar las cosas innecesariamente.",
  "Let's make something useful.": "Creemos algo que te sea útil.",
  "See the services and project concepts that can help bring your idea to life.": "Descubre los servicios e ideas de proyectos que pueden hacer realidad tu idea.",
  "Explore services": "Explorar servicios",
  "Comments": "Comentarios",
  "Your thoughts are welcome.": "Queremos conocer tu opinión.",
  "Share feedback or an idea. Comments are saved and shared when this site is connected to a comments service.": "Comparte tus comentarios o ideas. Los comentarios se guardan y comparten cuando el sitio está conectado a un servicio de comentarios.",
  "Leave a comment": "Deja un comentario",
  "Name": "Nombre",
  "Comment": "Comentario",
  "Comments are public after review and approval.": "Los comentarios son públicos después de la revisión y aprobación.",
  "Add comment": "Publicar comentario",
  "Please enter your name and comment.": "Escribe tu nombre y un comentario.",
  "Comments are not configured yet. Please try again later.": "El servicio de comentarios aún no está configurado. Inténtalo más tarde.",
  "The Supabase configuration is incomplete or invalid. Please contact the site owner.": "La configuración de Supabase está incompleta o no es válida. Comunícate con el administrador del sitio.",
  "The comments table was not found. Run supabase-comments.sql in your Supabase project's SQL Editor.": "No se encontró la tabla de comentarios. Ejecuta supabase-comments.sql en el Editor SQL de tu proyecto de Supabase.",
  "Comment moderation is not configured yet. Run supabase-comments.sql in your Supabase project's SQL Editor.": "La moderación de comentarios aún no está configurada. Ejecuta supabase-comments.sql en el Editor SQL de tu proyecto de Supabase.",
  "Supabase denied access. Check the comments table permissions and row-level security policies.": "Supabase denegó el acceso. Revisa los permisos de la tabla y las políticas de seguridad a nivel de fila.",
  "The Supabase key was rejected. Check the project's URL and public key.": "Supabase rechazó la clave. Verifica la URL del proyecto y la clave pública.",
  "The comments service URL is invalid. Please contact the site owner.": "La dirección del servicio de comentarios no es válida. Comunícate con el administrador del sitio.",
  "Loading comments...": "Cargando comentarios...",
  "No comments yet. Be the first to share your thoughts.": "Todavía no hay comentarios. Sé la primera persona en compartir tu opinión.",
  "Comments could not be loaded. Please try again later.": "No se pudieron cargar los comentarios. Inténtalo más tarde.",
  "Saving comment...": "Guardando comentario...",
  "Your comment has been saved.": "Tu comentario se ha guardado.",
  "Your comment was submitted and is waiting for approval.": "Tu comentario fue enviado y está esperando aprobación.",
  "Please wait a moment before submitting another comment.": "Espera un momento antes de enviar otro comentario.",
  "Your comment could not be saved. Please try again.": "No se pudo guardar tu comentario. Inténtalo de nuevo.",
  "Portfolio": "Proyectos",
  "Ideas take many forms.": "Las ideas pueden tomar muchas formas.",
  "A few examples of the kinds of digital challenges we can help tackle. These are project concepts, not completed client work.": "Aquí encontrarás ejemplos de los retos digitales que podemos ayudarte a resolver. Son ideas ilustrativas, no trabajos realizados para clientes.",
  "The examples below are illustrative concepts. They are not client case studies or claims about completed projects.": "Los siguientes ejemplos son conceptos ilustrativos; no son casos de clientes ni proyectos presentados como trabajo realizado.",
  "LOCAL BUSINESS / WEB": "NEGOCIO LOCAL / WEB",
  "Concept / Website": "Concepto / Sitio web",
  "A clearer first impression": "Una primera impresión más clara",
  "A responsive small-business website concept focused on service discovery, accessible content, and easy navigation.": "Concepto de sitio web adaptable para una pequeña empresa, con servicios fáciles de encontrar, contenido accesible y navegación sencilla.",
  "WORKFLOW / DIGITAL": "PROCESOS / DIGITAL",
  "Concept / Workflow": "Concepto / Procesos",
  "Smoother everyday tasks": "Tareas diarias más sencillas",
  "A workflow concept that brings common steps together and helps make routine digital processes easier to follow.": "Concepto de flujo de trabajo que reúne pasos habituales y facilita el seguimiento de procesos digitales cotidianos.",
  "BRAND / EXPERIENCE": "MARCA / EXPERIENCIA",
  "Concept / Design": "Concepto / Diseño",
  "A consistent online presence": "Una presencia digital coherente",
  "A visual direction concept for a cohesive brand experience across a website and supporting digital touchpoints.": "Concepto visual para crear una experiencia de marca coherente en un sitio web y otros canales digitales.",
  "Every project starts with a conversation.": "Cada proyecto comienza con una conversación.",
  "Find out more about our services and approach.": "Conoce más sobre nuestros servicios y nuestro enfoque."
};

const pageMetadata = {
  "index.html": {
    title: ["Paulino Digital Solutions | Home", "Paulino Digital Solutions | Inicio"],
    description: [
      "Paulino Digital Solutions creates thoughtful websites, practical automation, and digital experiences for growing businesses.",
      "Paulino Digital Solutions crea sitios web bien pensados, automatización práctica y experiencias digitales para empresas en crecimiento."
    ]
  },
  "services.html": {
    title: ["Services | Paulino Digital Solutions", "Servicios | Paulino Digital Solutions"],
    description: [
      "Explore web design, digital process, and technology guidance services from Paulino Digital Solutions.",
      "Conoce los servicios de diseño web, procesos digitales y asesoría tecnológica de Paulino Digital Solutions."
    ]
  },
  "about.html": {
    title: ["About Us | Paulino Digital Solutions", "Quiénes somos | Paulino Digital Solutions"],
    description: [
      "Learn about the values and approach behind Paulino Digital Solutions.",
      "Conoce los valores y el enfoque de Paulino Digital Solutions."
    ]
  },
  "comments.html": {
    title: ["Comments | Paulino Digital Solutions", "Comentarios | Paulino Digital Solutions"],
    description: [
      "Leave a comment or share feedback with Paulino Digital Solutions.",
      "Deja un comentario o comparte tus ideas con Paulino Digital Solutions."
    ]
  },
  "portfolio.html": {
    title: ["Portfolio | Paulino Digital Solutions", "Proyectos | Paulino Digital Solutions"],
    description: [
      "Explore example project concepts from Paulino Digital Solutions.",
      "Explora ejemplos de conceptos de proyectos de Paulino Digital Solutions."
    ]
  },
  "privacy.html": {
    title: ["Privacy Policy | Paulino Digital Solutions", "Política de privacidad | Paulino Digital Solutions"],
    description: [
      "Privacy information for Paulino Digital Solutions visitors and comments.",
      "Información de privacidad para visitantes y comentarios de Paulino Digital Solutions."
    ]
  },
  "deployment.html": {
    title: ["Deployment | Paulino Digital Solutions", "Publicación | Paulino Digital Solutions"],
    description: [
      "Guide to publishing with GitHub Pages and configuring DNS in Porkbun.",
      "Guía para publicar con GitHub Pages y configurar el DNS en Porkbun."
    ]
  }
};

const languageButton = document.querySelector(".language-toggle");
const commentForm = document.querySelector("#comment-form");
const commentList = document.querySelector("#comment-list");
const commentStatus = document.querySelector("#comment-status");
const pageFile = window.location.pathname.split("/").pop() || "index.html";
const metadata = pageMetadata[pageFile] || pageMetadata["index.html"];
const siteConfig = window.PAULINO_SITE_CONFIG || {};
const configuredBrandName = siteConfig.brand?.name || "Paulino Digital Solutions";
const originalBrandName = "Paulino Digital Solutions";
const brandText = (text) => text.split(originalBrandName).join(configuredBrandName);
const reverseTranslations = Object.fromEntries(
  Object.entries(translations).map(([english, spanish]) => [spanish, english])
);

if (siteConfig.contact?.website) {
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  const base = siteConfig.contact.website.replace(/\/$/, "");
  canonical.href = `${base}/${pageFile}`;
}

function setLanguage(language) {
  const isSpanish = language === "es";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    const text = node.nodeValue.trim();
    if (!text) continue;
    const leadingWhitespace = node.nodeValue.match(/^\s*/)[0];
    const trailingWhitespace = node.nodeValue.match(/\s*$/)[0];
    const nextText = isSpanish
      ? (translations[text] || text)
      : (reverseTranslations[text] || text);
    node.nodeValue = `${leadingWhitespace}${nextText}${trailingWhitespace}`;
  }

  const brandWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let brandNode;
  while ((brandNode = brandWalker.nextNode())) {
    brandNode.nodeValue = brandText(brandNode.nodeValue);
  }

  document.documentElement.lang = isSpanish ? "es" : "en";
  document.title = brandText(metadata.title[isSpanish ? 1 : 0]);
  document.querySelector('meta[name="description"]').content = brandText(metadata.description[isSpanish ? 1 : 0]);
  document.querySelectorAll(".brand").forEach((brand) => {
    brand.setAttribute("aria-label", isSpanish ? `Inicio de ${configuredBrandName}` : `${configuredBrandName} home`);
  });
  document.querySelector("#primary-navigation").setAttribute("aria-label", isSpanish ? "Navegación principal" : "Primary navigation");
  document.querySelector(".footer-nav").setAttribute("aria-label", isSpanish ? "Navegación del pie de página" : "Footer navigation");
  document.querySelector(".menu-toggle").setAttribute("aria-label", isSpanish ? "Abrir o cerrar el menú" : "Open or close menu");
  languageButton.textContent = isSpanish ? "English" : "Español";
  languageButton.setAttribute("aria-label", isSpanish ? "Change language to English" : "Cambiar idioma a español");
  languageButton.setAttribute("aria-pressed", String(isSpanish));

  if (commentStatus) commentStatus.textContent = "";
  sessionStorage.setItem("paulino-language", language);
}

if (languageButton) {
  languageButton.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "es" ? "en" : "es";
    setLanguage(nextLanguage);
  });

  localStorage.removeItem("paulino-language");
  const initialLanguage = siteConfig.defaultLanguage || "es";
  setLanguage(initialLanguage === "en" ? "en" : "es");
}

if (commentForm && commentList && commentStatus) {
  const submitButton = commentForm.querySelector('button[type="submit"]');
  const supabaseUrl = typeof window.PAULINO_SUPABASE_URL === "string"
    ? window.PAULINO_SUPABASE_URL.trim()
    : "";
  const supabaseAnonKey = typeof window.PAULINO_SUPABASE_ANON_KEY === "string"
    ? window.PAULINO_SUPABASE_ANON_KEY.trim()
    : "";
  const isSpanish = () => document.documentElement.lang === "es";
  const messageForCurrentLanguage = (english) => isSpanish() ? translations[english] : english;
  let commentsEndpoint = "";
  let invalidSupabaseConfig = false;

  if (Boolean(supabaseUrl) !== Boolean(supabaseAnonKey)) {
    invalidSupabaseConfig = true;
  } else if (supabaseUrl && supabaseAnonKey) {
    try {
      const baseUrl = new URL(supabaseUrl);
      if (!["http:", "https:"].includes(baseUrl.protocol) || baseUrl.search || baseUrl.hash || baseUrl.username || baseUrl.password) {
        throw new Error("The Supabase URL must be a valid HTTP(S) project URL.");
      }
      commentsEndpoint = new URL("/rest/v1/comments", baseUrl.origin).toString();
    } catch (error) {
      console.error("The configured Supabase URL is invalid.", error);
      invalidSupabaseConfig = true;
    }
  }

  function supabaseHeaders(extraHeaders = {}) {
    return {
      apikey: supabaseAnonKey,
      ...extraHeaders
    };
  }

  function commentsQueryUrl(includeRecentOrder = false) {
    const url = new URL(commentsEndpoint);
    url.searchParams.set("select", "id,name,comment,created_at");
    if (includeRecentOrder) {
      url.searchParams.set("approved", "eq.true");
      url.searchParams.set("order", "created_at.desc");
      url.searchParams.set("limit", "100");
    }
    return url.toString();
  }

  async function checkApiResponse(response, action) {
    if (response.ok) return;
    let details = {};
    try {
      details = await response.json();
    } catch (error) {
      console.error("Could not read the Supabase error response.", error);
    }

    const apiError = new Error(details.message || `${action} failed with status ${response.status}.`);
    apiError.code = details.code;
    apiError.status = response.status;
    throw apiError;
  }

  function getApiErrorMessage(error, fallback) {
    if (error.code === "PGRST205") {
      return messageForCurrentLanguage("The comments table was not found. Run supabase-comments.sql in your Supabase project's SQL Editor.");
    }
    if (error.code === "42703") {
      return messageForCurrentLanguage("Comment moderation is not configured yet. Run supabase-comments.sql in your Supabase project's SQL Editor.");
    }
    if (error.code === "42501") {
      return messageForCurrentLanguage("Supabase denied access. Check the comments table permissions and row-level security policies.");
    }
    if (error.status === 401 || error.status === 403) {
      return messageForCurrentLanguage("The Supabase key was rejected. Check the project's URL and public key.");
    }
    return messageForCurrentLanguage(fallback);
  }

  function displayComment(comment) {
    if (!comment || typeof comment.name !== "string" || typeof comment.comment !== "string") {
      throw new Error("The comments API returned an invalid comment.");
    }

    const entry = document.createElement("article");
    entry.className = "comment-entry";
    const author = document.createElement("strong");
    author.textContent = comment.name;
    const content = document.createElement("p");
    content.textContent = comment.comment;
    entry.append(author, content);
    commentList.append(entry);
  }

  async function loadComments() {
    submitButton.disabled = true;
    commentStatus.textContent = messageForCurrentLanguage("Loading comments...");
    try {
      let response = await fetch(commentsQueryUrl(true), {
        headers: supabaseHeaders({ Accept: "application/json" })
      });
      if (!response.ok) {
        let details = {};
        try {
          details = await response.clone().json();
        } catch (error) {
          console.error("Could not read the comments API error response.", error);
        }
        if (details.code === "42703") {
          const compatibilityUrl = new URL(commentsEndpoint);
          compatibilityUrl.searchParams.set("select", "id,name,comment,created_at");
          compatibilityUrl.searchParams.set("order", "created_at.desc");
          compatibilityUrl.searchParams.set("limit", "100");
          response = await fetch(compatibilityUrl.toString(), {
            headers: supabaseHeaders({ Accept: "application/json" })
          });
        }
      }
      await checkApiResponse(response, "Comments request");
      const comments = await response.json();
      if (!Array.isArray(comments)) throw new Error("The comments API response must be an array.");
      comments.forEach((comment) => {
        if (!comment || typeof comment.name !== "string" || typeof comment.comment !== "string") {
          throw new Error("The comments API returned an invalid comment.");
        }
      });

      commentList.replaceChildren();
      comments.forEach(displayComment);
      commentStatus.textContent = comments.length
        ? ""
        : messageForCurrentLanguage("No comments yet. Be the first to share your thoughts.");
    } catch (error) {
      console.error("Could not load comments from the configured API.", error);
      commentStatus.textContent = getApiErrorMessage(error, "Comments could not be loaded. Please try again later.");
    } finally {
      submitButton.disabled = false;
    }
  }

  if (!commentsEndpoint) {
    submitButton.disabled = true;
    commentStatus.textContent = invalidSupabaseConfig
      ? messageForCurrentLanguage("The Supabase configuration is incomplete or invalid. Please contact the site owner.")
      : messageForCurrentLanguage("Comments are not configured yet. Please try again later.");
  } else {
    loadComments();
  }

  commentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!commentsEndpoint) {
      commentStatus.textContent = messageForCurrentLanguage("Comments are not configured yet. Please try again later.");
      return;
    }

    const formData = new FormData(commentForm);
    if (String(formData.get("website") || "").trim()) {
      commentStatus.textContent = "";
      commentForm.reset();
      return;
    }

    const lastSubmission = Number(sessionStorage.getItem("paulino-comment-last-submit") || "0");
    if (Date.now() - lastSubmission < 30000) {
      commentStatus.textContent = messageForCurrentLanguage("Please wait a moment before submitting another comment.");
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const message = String(formData.get("comment") || "").trim();
    if (!name || !message) {
      commentStatus.textContent = isSpanish()
        ? translations["Please enter your name and comment."]
        : "Please enter your name and comment.";
      return;
    }

    submitButton.disabled = true;
    commentStatus.textContent = messageForCurrentLanguage("Saving comment...");
    try {
      const response = await fetch(commentsQueryUrl(), {
        method: "POST",
        headers: supabaseHeaders({
          Accept: "application/json",
          "Content-Type": "application/json",
          Prefer: "return=representation"
        }),
        body: JSON.stringify({ name, comment: message })
      });
      await checkApiResponse(response, "Comment submission");
      const savedComments = await response.json();
      if (!Array.isArray(savedComments) || savedComments.length !== 1) {
        throw new Error("Supabase did not return the saved comment.");
      }
      sessionStorage.setItem("paulino-comment-last-submit", String(Date.now()));
      commentForm.reset();
      commentStatus.textContent = messageForCurrentLanguage("Your comment was submitted and is waiting for approval.");
    } catch (error) {
      console.error("Could not save comment to the configured API.", error);
      commentStatus.textContent = getApiErrorMessage(error, "Your comment could not be saved. Please try again.");
    } finally {
      submitButton.disabled = false;
    }
  });

}
