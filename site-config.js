// Edit this file to rebrand and customize the website.
window.PAULINO_SITE_CONFIG = {
  brand: {
    name: "Paulino Digital Solutions",
    shortName: "Paulino",
    logo: "logo2.svg",
    favicon: "logo2.svg",
  },
  contact: {
    email: "info.paulinods@gmail.com",
    phone: "+1 (401) 332-9813",
    address: "Cumberland, RI 02964",
  },
  navigation: {
    header: [
      { href: "index.html", en: "Home", es: "Inicio" },
      { href: "services.html", en: "Services", es: "Servicios" },
      { href: "about.html", en: "About Us", es: "Quiénes somos" },
      { href: "contact.html", en: "Contact", es: "Contacto" },
      { href: "portfolio.html", en: "Portfolio", es: "Proyectos" },
    ],
    footer: [
      { href: "index.html", en: "Home", es: "Inicio" },
      { href: "services.html", en: "Services", es: "Servicios" },
      { href: "about.html", en: "About Us", es: "Quiénes somos" },
      { href: "contact.html", en: "Contact", es: "Contacto" },
      { href: "portfolio.html", en: "Portfolio", es: "Proyectos" },
    ],
  },
  services: [
    {
      tag: { en: "Web", es: "Web" },
      title: { en: "Web design & development", es: "Diseño y desarrollo web" },
      description: {
        en: "Responsive, easy-to-use websites that help your business put its best foot forward online.",
        es: "Sitios web responsivos y fáciles de usar que ayudan a tu negocio a destacar en línea.",
      },
    },
    {
      tag: { en: "Workflow & AI", es: "Flujos e IA" },
      title: {
        en: "Workflow & AI-driven automation",
        es: "Flujos de trabajo y automatización con IA",
      },
      description: {
        en: "Find repetitive tasks that can be simplified with AI-driven workflows—such as routing form submissions, sending automatic notifications and reminders, organizing information, and connecting the digital tools your business already uses.",
        es: "Identifica tareas repetitivas que pueden simplificarse con flujos impulsados por IA, como clasificar formularios, enviar notificaciones y recordatorios automáticos, organizar información y conectar las herramientas digitales que tu negocio ya utiliza.",
      },
    },
    {
      tag: { en: "Direction", es: "Dirección" },
      title: { en: "Technology guidance", es: "Asesoría tecnológica" },
      description: {
        en: "Thoughtful recommendations to help you choose the right next step for your digital presence.",
        es: "Recomendaciones prácticas para ayudarte a elegir el siguiente paso ideal para tu presencia digital.",
      },
    },
    {
      tag: { en: "Inventory", es: "Inventario" },
      title: {
        en: "Inventory tracking & control",
        es: "Seguimiento y control de inventario",
      },
      description: {
        en: "Keep track of stock, monitor inventory changes, and make day-to-day inventory management easier.",
        es: "Controla tus existencias, supervisa cambios de inventario y simplifica la gestión diaria.",
      },
    },
  ],
  aboutUs: [
    {
      title: { en: "People first", es: "Las personas primero" },
      description: {
        en: "Start with the people who will use the solution and the goals they need it to support.",
        es: "Comenzar con las personas que usarán la solución y los objetivos que necesita respaldar.",
      },
    },
    {
      title: { en: "Clarity always", es: "Claridad siempre" },
      description: {
        en: "Make decisions, communication, and digital experiences easier to understand.",
        es: "Hacer que las decisiones, la comunicación y las experiencias digitales sean más fáciles de entender.",
      },
    },
    {
      title: { en: "Purposeful work", es: "Trabajo con propósito" },
      description: {
        en: "Choose practical, considered solutions instead of adding complexity for its own sake.",
        es: "Elegir soluciones prácticas y bien pensadas en lugar de añadir complejidad innecesaria.",
      },
    },
  ],
  portfolio: [
    {
      art: { en: "LOCAL BUSINESS / WEB", es: "NEGOCIO LOCAL / WEB" },
      tag: { en: "Concept / Website", es: "Concepto / Sitio Web" },
      title: {
        en: "A clearer first impression",
        es: "Una primera impresión más clara",
      },
      description: {
        en: "A responsive small-business website concept focused on service discovery, accessible content, and easy navigation.",
        es: "Un concepto de sitio web responsivo para pequeñas empresas enfocado en descubrir servicios, contenido accesible y navegación sencilla.",
      },
    },
    {
      art: { en: "WORKFLOW / DIGITAL", es: "FLUJOS / DIGITAL" },
      tag: { en: "Concept / Workflow", es: "Concepto / Flujo de Trabajo" },
      title: {
        en: "Smoother everyday tasks",
        es: "Tareas diarias más fluidas",
      },
      description: {
        en: "A workflow concept that brings common steps together and helps make routine digital processes easier to follow.",
        es: "Un concepto de flujo de trabajo que reúne pasos comunes y hace que los procesos digitales rutinarios sean más fáciles de seguir.",
      },
    },
    {
      art: { en: "BRAND / EXPERIENCE", es: "MARCA / EXPERIENCIA" },
      tag: { en: "Concept / Design", es: "Concepto / Diseño" },
      title: {
        en: "A consistent online presence",
        es: "Una presencia en línea consistente",
      },
      description: {
        en: "A visual direction concept for a cohesive brand experience across a website and supporting digital touchpoints.",
        es: "Un concepto de dirección visual para una experiencia de marca coherente en un sitio web y sus puntos de contacto digitales.",
      },
    },
  ],

  uiLabels: {
    homeAria: {
      en: "Paulino Digital Solutions home",
      es: "Inicio de Paulino Digital Solutions",
    },
    primaryNavAria: { en: "Primary navigation", es: "Navegación principal" },
    footerNavAria: {
      en: "Footer navigation",
      es: "Navegación del pie de página",
    },
    menuButton: { en: "Menu", es: "Menú" },
    menuAria: { en: "Open or close menu", es: "Abrir o cerrar el menú" },
    langToggleText: { en: "Español", es: "English" },
    langToggleAria: {
      en: "Cambiar idioma a Español",
      es: "Change language to English",
    },
  },
  theme: {
    ink: "#122033",
    muted: "#64748b",
    navy: "#0b1424",
    navySoft: "#111f34",
    blue: "#3b82f6",
    cyan: "#38bdf8",
    paper: "#f5f8fc",
    white: "#fff",
    line: "#e2e8f0",
  },
  defaultLanguage: "en",
  analytics: {
    enabled: false,
    provider: "",
  },
};

window.renderSiteChrome = function renderSiteChrome(langOverride) {
  const config = window.PAULINO_SITE_CONFIG;
  if (!config) return;

  const lang = langOverride || config.defaultLanguage || "en";
  document.documentElement.lang = lang;
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const currentYear = new Date().getFullYear();

  // 1. Render Central Header if <header class="site-header"> exists
  const headerEl = document.querySelector("header.site-header");
  if (headerEl && config.navigation?.header) {
    const headerLinks = config.navigation.header
      .map((item) => {
        const isCurrent =
          currentPage === item.href ? ' aria-current="page"' : "";
        return `<a href="${item.href}"${isCurrent}>${item[lang] || item.en}</a>`;
      })
      .join("");

    headerEl.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="index.html" aria-label="${config.uiLabels.homeAria[lang]}">
          <img data-site-logo src="${config.brand.logo}" alt="${config.brand.name}">
        </a>
        <div class="header-tools">
          <button class="language-toggle" type="button" aria-label="${config.uiLabels.langToggleAria[lang]}">
            ${config.uiLabels.langToggleText[lang]}
          </button>
          <button class="menu-toggle" type="button" aria-label="${config.uiLabels.menuAria[lang]}" aria-expanded="false" aria-controls="primary-navigation">
            ${config.uiLabels.menuButton[lang]}
          </button>
        </div>
        <nav class="site-nav" id="primary-navigation" aria-label="${config.uiLabels.primaryNavAria[lang]}">
          ${headerLinks}
        </nav>
      </div>
    `;
  }

  // 2. Render Central Footer if <footer class="site-footer"> exists
  const footerEl = document.querySelector("footer.site-footer");
  if (footerEl && config.navigation?.footer) {
    const footerLinks = config.navigation.footer
      .map((item) => `<a href="${item.href}">${item[lang] || item.en}</a>`)
      .join("");

    footerEl.innerHTML = `
      <div class="footer-inner">
        <a class="brand" href="index.html" aria-label="${config.uiLabels.homeAria[lang]}">
          <img data-site-logo class="footer-brand" src="${config.brand.logo}" alt="${config.brand.name}">
        </a>
        <div>
          <nav class="footer-nav" aria-label="${config.uiLabels.footerNavAria[lang]}">
            ${footerLinks}
          </nav>
          <p class="footer-copy">&copy; <span data-year>${currentYear}</span> <span data-brand-name>${config.brand.name}</span></p>
          <p class="footer-contact" data-site-contact></p>
        </div>
      </div>
    `;
  }

  // 3. Apply Theme Variables, Logos, Brand Names & Contact Info
  const themeVariables = {
    ink: "--ink",
    muted: "--muted",
    navy: "--navy",
    navySoft: "--navy-soft",
    blue: "--blue",
    cyan: "--cyan",
    paper: "--paper",
    white: "--white",
    line: "--line",
  };

  Object.entries(themeVariables).forEach(([key, variable]) => {
    if (config.theme?.[key])
      document.documentElement.style.setProperty(variable, config.theme[key]);
  });

  document.querySelectorAll("[data-site-logo]").forEach((image) => {
    image.src = config.brand.logo;
    image.alt = config.brand.name;
  });

  document.querySelectorAll("[data-brand-name]").forEach((element) => {
    element.textContent = config.brand.name;
  });

  if (config.brand.favicon) {
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) favicon.href = config.brand.favicon;
  }

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor && config.theme.navy) themeColor.content = config.theme.navy;

  document.querySelectorAll("[data-site-contact]").forEach((container) => {
    const items = [];
    if (config.contact.email) {
      items.push(
        `<a href="mailto:${config.contact.email}">${config.contact.email}</a>`,
      );
    }
    if (config.contact.phone) {
      const phoneLink = config.contact.phone.replace(/[^\d+]/g, "");
      items.push(`<a href="tel:${phoneLink}">${config.contact.phone}</a>`);
    }
    if (config.contact.address)
      items.push(`<span>${config.contact.address}</span>`);
    if (config.contact.website) {
      items.push(
        `<a href="${config.contact.website}" target="_blank" rel="noopener">Website</a>`,
      );
    }
    container.innerHTML = items.join('<span aria-hidden="true"> · </span>');
  });

  // 4. Render Reusable Service Cards into any [data-service-cards] container
  if (Array.isArray(config.services)) {
    document.querySelectorAll("[data-service-cards]").forEach((container) => {
      const limit =
        Number(container.dataset.serviceCards) || config.services.length;
      container.innerHTML = config.services
        .slice(0, limit)
        .map((item) => {
          const tag =
            typeof item.tag === "string"
              ? item.tag
              : item.tag?.[lang] || item.tag?.en || "";
          const title =
            typeof item.title === "string"
              ? item.title
              : item.title?.[lang] || item.title?.en || "";
          const desc =
            typeof item.description === "string"
              ? item.description
              : item.description?.[lang] || item.description?.en || "";
          return `
            <article class="service-card">
              <span class="card-tag">${tag}</span>
              <h3>${title}</h3>
              <p>${desc}</p>
            </article>
          `;
        })
        .join("");
    });
    // 5. Render Reusable About Us Cards into any [data-about-us-cards] container
    if (Array.isArray(config.aboutUs)) {
      document
        .querySelectorAll("[data-about-us-cards]")
        .forEach((container) => {
          const limit =
            Number(container.dataset.aboutUsCards) || config.aboutUs.length;
          container.innerHTML = config.aboutUs
            .slice(0, limit)
            .map((item) => {
              const title =
                typeof item.title === "string"
                  ? item.title
                  : item.title?.[lang] || item.title?.en || "";
              const desc =
                typeof item.description === "string"
                  ? item.description
                  : item.description?.[lang] || item.description?.en || "";
              return `
            <article class="value-card">
              <h3>${title}</h3>
              <p>${desc}</p>
            </article>
          `;
            })
            .join("");
        });
    }
    // 6. Render Reusable Portfolio Cards into any [data-portfolio-cards] container
    if (Array.isArray(config.portfolio)) {
      document
        .querySelectorAll("[data-portfolio-cards]")
        .forEach((container) => {
          const limit =
            Number(container.dataset.portfolioCards) || config.portfolio.length;
          container.innerHTML = config.portfolio
            .slice(0, limit)
            .map((item) => {
              const art =
                typeof item.art === "string"
                  ? item.art
                  : item.art?.[lang] || item.art?.en || "";
              const tag =
                typeof item.tag === "string"
                  ? item.tag
                  : item.tag?.[lang] || item.tag?.en || "";
              const title =
                typeof item.title === "string"
                  ? item.title
                  : item.title?.[lang] || item.title?.en || "";
              const desc =
                typeof item.description === "string"
                  ? item.description
                  : item.description?.[lang] || item.description?.en || "";
              return `
            <article class="card portfolio-card">
              <div class="portfolio-art" aria-hidden="true">${art}</div>
              <div class="card-body">
                <span class="card-tag">${tag}</span>
                <h3>${title}</h3>
                <p>${desc}</p>
              </div>
            </article>
          `;
            })
            .join("");
        });
    }
  }
};

// Run immediately when deferred script executes
window.renderSiteChrome();
