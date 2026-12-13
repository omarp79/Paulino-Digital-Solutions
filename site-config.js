// Edit this file to rebrand and customize the website.
window.PAULINO_SITE_CONFIG = {
  brand: {
    name: "Paulino Digital Solutions",
    shortName: "Paulino",
    logo: "logo2.svg",
    favicon: "logo2.svg"
  },
  contact: {
    email: "opaulino65@gmail.com",
    phone: "+1 (401) 332-9813",
    address: "Cumberland, RI 02964",
    website: "https://www.paulinodigitalsolutions.com"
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
    line: "#e2e8f0"
  },
  defaultLanguage: "es",
  analytics: {
    enabled: false,
    provider: ""
  }
};

(function applySiteConfig() {
  const config = window.PAULINO_SITE_CONFIG;
  if (!config) return;

  const themeVariables = {
    ink: "--ink",
    muted: "--muted",
    navy: "--navy",
    navySoft: "--navy-soft",
    blue: "--blue",
    cyan: "--cyan",
    paper: "--paper",
    white: "--white",
    line: "--line"
  };

  Object.entries(themeVariables).forEach(([key, variable]) => {
    if (config.theme?.[key]) document.documentElement.style.setProperty(variable, config.theme[key]);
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
      items.push(`<a href="mailto:${config.contact.email}">${config.contact.email}</a>`);
    }
    if (config.contact.phone) {
      const phoneLink = config.contact.phone.replace(/[^\d+]/g, "");
      items.push(`<a href="tel:${phoneLink}">${config.contact.phone}</a>`);
    }
    if (config.contact.address) items.push(`<span>${config.contact.address}</span>`);
    if (config.contact.website) {
      items.push(`<a href="${config.contact.website}" target="_blank" rel="noopener">Website</a>`);
    }
    container.innerHTML = items.join('<span aria-hidden="true"> · </span>');
  });
})();
