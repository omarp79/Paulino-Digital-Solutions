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
  "Ideas into digital experiences": "Ideas convertidas en experiencias digitales",
  "Home": "Inicio",
  "Menu": "Menú",
  "Make your next digital move count.": "Haz que tu próximo paso digital cuente.",
  "Paulino Digital Solutions helps turn your ideas into clear, useful online experiences—from a polished website to smarter everyday workflows.": "Paulino Digital Solutions transforma tus ideas en experiencias digitales claras y útiles: desde un sitio web profesional hasta procesos de trabajo más eficientes.",
  "Explore our services": "Conoce nuestros servicios",
  "Get to know us": "Conócenos",
  "Thoughtful design. Practical technology. Built around what you need.": "Diseño bien pensado. Tecnología práctica. Soluciones hechas para ti.",
  "What we do": "Lo que hacemos",
  "Digital solutions, made more approachable.": "Soluciones digitales más sencillas y accesibles.",
  "From the first idea to the finished experience, we focus on clear communication and work that serves a real purpose.": "Desde la primera idea hasta el resultado final, priorizamos la comunicación clara y soluciones con un propósito.",
  "01 / Web": "01 / Sitios web",
  "Web design & development": "Diseño y desarrollo web",
  "Responsive, easy-to-use websites that help your business put its best foot forward online.": "Sitios web adaptables y fáciles de usar para que tu negocio destaque en internet.",
  "View services": "Ver servicios",
  "02 / Workflow": "02 / Procesos",
  "Digital process solutions": "Soluciones para procesos digitales",
  "Practical ways to simplify repetitive tasks and make everyday digital work feel smoother.": "Formas prácticas de simplificar tareas repetitivas y agilizar el trabajo digital diario.",
  "03 / Direction": "03 / Orientación",
  "Technology guidance": "Asesoría tecnológica",
  "Thoughtful recommendations to help you choose the right next step for your digital presence.": "Recomendaciones para ayudarte a elegir el mejor próximo paso para tu presencia digital.",
  "04 / Inventory": "04 / Inventario",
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
  "02 / Digital": "02 / Presencia digital",
  "Digital presence": "Presencia digital",
  "Help planning and refining the content, structure, and visual details that make it easier for people to understand what you offer.": "Te ayudamos a planificar y mejorar el contenido, la estructura y el diseño para que tus clientes comprendan mejor lo que ofreces.",
  "03 / Workflow": "03 / Procesos",
  "Workflow & automation": "Procesos y automatización",
  "Explore practical opportunities to streamline repeated digital tasks and make processes simpler to follow.": "Identificamos maneras prácticas de agilizar las tareas repetitivas y simplificar los procesos digitales.",
  "04 / Guidance": "04 / Asesoría",
  "Technology consulting": "Consultoría tecnológica",
  "One-on-one guidance to assess options, clarify requirements, and choose a sensible path forward for your project.": "Asesoría personalizada para evaluar opciones, aclarar requisitos y definir el mejor camino para tu proyecto.",
  "05 / Inventory": "05 / Inventario",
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
  "Comments": "Comentarios",
  "Your thoughts are welcome.": "Queremos conocer tu opinión.",
  "Share feedback or an idea. Comments are saved and shared when this site is connected to a comments service.": "Comparte tus comentarios o ideas. Los comentarios se guardan y comparten cuando el sitio está conectado a un servicio de comentarios.",
  "Leave a comment": "Deja un comentario",
  "Name": "Nombre",
  "Comment": "Comentario",
  "Comments are public and appear immediately after submission.": "Los comentarios son públicos y aparecen inmediatamente después de enviarlos.",
  "Add comment": "Publicar comentario",
  "Please enter your name and comment.": "Escribe tu nombre y un comentario.",
  "Comments are not configured yet. Please try again later.": "El servicio de comentarios aún no está configurado. Inténtalo más tarde.",
  "The Supabase configuration is incomplete or invalid. Please contact the site owner.": "La configuración de Supabase está incompleta o no es válida. Comunícate con el administrador del sitio.",
  "The comments table was not found. Run supabase-comments.sql in your Supabase project's SQL Editor.": "No se encontró la tabla de comentarios. Ejecuta supabase-comments.sql en el Editor SQL de tu proyecto de Supabase.",
  "Supabase denied access. Check the comments table permissions and row-level security policies.": "Supabase denegó el acceso. Revisa los permisos de la tabla y las políticas de seguridad a nivel de fila.",
  "The Supabase key was rejected. Check the project's URL and public key.": "Supabase rechazó la clave. Verifica la URL del proyecto y la clave pública.",
  "The comments service URL is invalid. Please contact the site owner.": "La dirección del servicio de comentarios no es válida. Comunícate con el administrador del sitio.",
  "Loading comments...": "Cargando comentarios...",
  "No comments yet. Be the first to share your thoughts.": "Todavía no hay comentarios. Sé la primera persona en compartir tu opinión.",
  "Comments could not be loaded. Please try again later.": "No se pudieron cargar los comentarios. Inténtalo más tarde.",
  "Saving comment...": "Guardando comentario...",
  "Your comment has been saved.": "Tu comentario se ha guardado.",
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
  }
};

const languageButton = document.querySelector(".language-toggle");
const commentForm = document.querySelector("#comment-form");
const commentList = document.querySelector("#comment-list");
const commentStatus = document.querySelector("#comment-status");
const pageFile = window.location.pathname.split("/").pop() || "index.html";
const metadata = pageMetadata[pageFile] || pageMetadata["index.html"];
const originalText = new WeakMap();

function setLanguage(language) {
  const isSpanish = language === "es";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    const text = node.nodeValue.trim();
    if (!text) continue;
    if (isSpanish) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const translated = translations[text];
      if (!translated) continue;
      const leadingWhitespace = node.nodeValue.match(/^\s*/)[0];
      const trailingWhitespace = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = `${leadingWhitespace}${translated}${trailingWhitespace}`;
    } else if (originalText.has(node)) {
      node.nodeValue = originalText.get(node);
    }
  }

  document.documentElement.lang = isSpanish ? "es" : "en";
  document.title = metadata.title[isSpanish ? 1 : 0];
  document.querySelector('meta[name="description"]').content = metadata.description[isSpanish ? 1 : 0];
  document.querySelectorAll(".brand").forEach((brand) => {
    brand.setAttribute("aria-label", isSpanish ? "Inicio de Paulino Digital Solutions" : "Paulino Digital Solutions home");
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
  const savedLanguage = sessionStorage.getItem("paulino-language");
  setLanguage(savedLanguage === "en" ? "en" : "es");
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
      const response = await fetch(commentsQueryUrl(true), {
        headers: supabaseHeaders({ Accept: "application/json" })
      });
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
      displayComment(savedComments[0]);
      commentForm.reset();
      commentStatus.textContent = messageForCurrentLanguage("Your comment has been saved.");
    } catch (error) {
      console.error("Could not save comment to the configured API.", error);
      commentStatus.textContent = getApiErrorMessage(error, "Your comment could not be saved. Please try again.");
    } finally {
      submitButton.disabled = false;
    }
  });

}
