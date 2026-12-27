# Paulino Digital Solutions

A reusable, bilingual business website with an English/Spanish language toggle.

## Configure for a different client

All common branding and contact settings are in [site-config.js](site-config.js).

```js
window.PAULINO_SITE_CONFIG = {
  brand: {
    name: "Example Company",
    shortName: "Example",
    logo: "assets/example-logo.svg",
    favicon: "assets/example-logo.svg"
  },
  contact: {
    email: "hello@example.com",
    phone: "(555) 123-4567",
    address: "123 Main Street, Anytown",
    website: "https://example.com"
  },
  theme: {
    ink: "#172033",
    muted: "#64748b",
    navy: "#0b1424",
    navySoft: "#111f34",
    blue: "#2563eb",
    cyan: "#38bdf8",
    paper: "#f5f8fc",
    white: "#ffffff",
    line: "#e2e8f0"
  },
  defaultLanguage: "en"
};
```

### Branding

- Change `brand.name` to update the name shown in the footer, browser title, logo alternative text, and occurrences of “Paulino Digital Solutions.”
- Set `brand.logo` and `brand.favicon` to a relative image path, such as `assets/client-logo.svg`.
- Replace or add the client logo in the `assets` folder. SVG is recommended.
- Keep the existing HTML `data-site-logo` attributes on the header and footer logo images.

### Contact details

Update `contact.email`, `contact.phone`, `contact.address`, and `contact.website`.

Set a field to `""` to hide it. Email and phone values automatically become `mailto:` and `tel:` links, and the information appears in the footer of every page.

### Colors and CSS styles

The [theme values in site-config.js](site-config.js) control the main brand colors through CSS variables:

- `navy` and `navySoft`: header and dark backgrounds
- `blue`: primary buttons and links
- `cyan`: accents and focus details
- `paper`: page background
- `ink`, `muted`, `white`, and `line`: text and borders

For layout, spacing, typography, breakpoints, and component styles, edit [styles.css](styles.css). Mobile rules are in the `@media (max-width: 560px)` section.

### Page content

Edit the English text directly in the HTML files:

- `index.html`: homepage
- `services.html`: services
- `about.html`: company information
- `portfolio.html`: project examples
- `comments.html`: comments page
- `privacy.html`: privacy policy

English text translations are maintained in `translations` inside [site.js](site.js). When changing English text that has a Spanish translation, add or update the matching entry in that object.

The `defaultLanguage` setting chooses the initial language. The visitor's language selection is remembered only for the browser session.

## Comments configuration

The comments section uses Supabase for storage. The site is configured in [comments-config.js](comments-config.js).

### Project connection details

For this website's Supabase project:

```js
window.PAULINO_SUPABASE_URL = "https://gzgjogbghwtxlufcceln.supabase.co";
window.PAULINO_SUPABASE_ANON_KEY = "your-publishable-key";
```

The URL and project reference come from this Supabase project:
https://supabase.com/dashboard/project/gzgjogbghwtxlufcceln

To find the publishable key:

1. Open https://supabase.com/dashboard/project/gzgjogbghwtxlufcceln/settings/api-keys
2. Under **Publishable and secret API keys**, copy the key labeled **Publishable key**.
3. Set it as `PAULINO_SUPABASE_ANON_KEY` in [comments-config.js](comments-config.js).

Never copy or publish a key labeled **Secret**, or put a Supabase `service_role`/secret key in browser code.

### View submitted comments

Open the direct comments table:
https://supabase.com/dashboard/project/gzgjogbghwtxlufcceln/editor/17664?schema=public
here you can remove/delete comments
In Supabase, comments appear in the `comments` table with these columns:

- `name`: comment author's name
- `comment`: submitted comment text
- `created_at`: submission date and time

You can also open **Table Editor** in the left sidebar and select `comments`.

If the `comments` table is missing:

1. Open **SQL Editor** in the Supabase Dashboard.
2. Open [supabase-comments.sql](supabase-comments.sql).
3. Copy the SQL, paste it into a new query, and run it.
4. Confirm that the `comments` table appears in **Table Editor**.

The comments table includes an `approved` column. New comments are not shown publicly until an administrator changes `approved` to `true` in **Table Editor**.

If comments do not appear on the website, verify that `PAULINO_SUPABASE_URL` and `PAULINO_SUPABASE_ANON_KEY` in [comments-config.js](comments-config.js) belong to the project containing the `comments` table.

### Analytics and privacy

Analytics are currently disabled in [site-config.js](site-config.js). To enable analytics later:

1. Add the analytics provider and measurement ID to `analytics`.
2. Keep `enabled` false until a consent mechanism is implemented.
3. Update [privacy.html](privacy.html) with the provider's cookie and data-retention details.

The privacy page is a useful operational disclosure, but it should be reviewed by a qualified legal professional for the laws applicable to the company's location and visitors.

### Moderating comments

1. Open the comments table in Supabase.
2. Review new rows in `name`, `comment`, and `created_at`.
3. Set `approved` to `true` for comments that should appear on the website.
4. Leave `approved` as `false` for rejected or pending comments.

The public comments policy only allows approved rows to be read. The form also includes a hidden honeypot field and a submission cooldown to reduce basic automated spam.

## Preview locally

From the project folder:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

## Publish with GitHub Pages

The repository includes [deploy-pages.yml](.github/workflows/deploy-pages.yml), which deploys the `Omar` branch whenever it is pushed.

1. Run [supabase-comments.sql](supabase-comments.sql) once in the Supabase SQL Editor.
2. Set the publishable Supabase key in [comments-config.js](comments-config.js).
3. Push the `Omar` branch to GitHub.
4. In GitHub, open **Settings → Pages**.
5. Set **Source** to **GitHub Actions**.
6. Add the `www.paulinodigitalsolutions.com` custom domain shown in [CNAME](CNAME).
7. Configure DNS with the DNS provider:
   - `CNAME` record: `www` → `omarp79.github.io`
   - Add the required A records for the apex domain or redirect the apex domain to `www`.

GitHub Pages and Supabase must both finish DNS/configuration checks before the public site is live.




## Configuring Reusable Cards (`services` & `aboutUs`)

Service cards and About Us value cards are data-driven and configured in `site-config.js`. Both support bilingual objects (`{ en, es }`) or plain strings, and are rendered automatically by `site.js`.

### 1. Data Structure (`site-config.js`)

* **`services`**: Renders `.service-card` items (includes `tag`, `title`, and `description`).
* **`aboutUs`**: Renders `.value-card` items (includes `title` and `description`).

```javascript
services: [
  {
    tag: { en: "Web", es: "Web" },
    title: { en: "Web design & development", es: "Diseño y desarrollo web" },
    description: {
      en: "Responsive, easy-to-use websites.",
      es: "Sitios web responsivos y fáciles de usar."
    }
  }
],
aboutUs: [
  {
    title: { en: "People first", es: "Las personas primero" },
    description: {
      en: "Start with the people who will use the solution.",
      es: "Comenzar con las personas que usarán la solución."
    }
  }
]
```

### 2. HTML Placement

Add the matching `data-*` attribute to any grid container. You can optionally pass a number to limit how many cards display (e.g., on the homepage):


``` add this to site-config.js

      // 5. Render Reusable About Us Cards into any [data-about-us-cards] container
  if (Array.isArray(config.aboutUs)) {
    document.querySelectorAll("[data-about-us-cards]").forEach((container) => {
      const limit = Number(container.dataset.aboutUsCards) || config.aboutUs.length;
      container.innerHTML = config.aboutUs
        .slice(0, limit)
        .map((item) => {
          const title = typeof item.title === "string" ? item.title : (item.title?.[lang] || item.title?.en || "");
          const desc = typeof item.description === "string" ? item.description : (item.description?.[lang] || item.description?.en || "");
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

  --and add the config to the hmtl pages
  ```html
<!-- Render all service cards -->
<div class="card-grid" data-service-cards></div>

<!-- Render only the first 2 service cards -->
<div class="card-grid" data-service-cards="2"></div>

<!-- Render all About Us value cards -->
<div class="card-grid" data-about-us-cards></div>