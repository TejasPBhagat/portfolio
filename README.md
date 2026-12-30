# TRACLET — Tejas Bhagat, portfolio v2

A single-page personal portfolio for **Tejas Prashant Bhagat**, SAP Integration
Consultant (SAP PI/PO & CPI) at Tetra Pak, Pune.

Plain static site: hand-written HTML, CSS and vanilla JavaScript. No framework,
no bundler, no build step, no dependencies to install. Drop the folder on any
static host and it works.

**Art direction:** cyber-industrial terminal interface — near-black layered
surfaces, hairline borders, acid-lime signal accent with electric violet as a
secondary, Space Grotesk / Inter / JetBrains Mono, fine grid + grain texture.
Ships with a fully designed light theme (toggle in the header, remembered
between visits when the browser allows it).

---

## Sections

Hero + impact ledger · Trace lab (interactive packet path) · About · Experience
(timeline) · Skills · Interests + On the bench · Projects (filterable, with
schematic + "Read the trace" case studies) · Certifications (filterable + Badge
Hunt mini game) · Education · Contact (mailto form) · Footer

---

## File structure

```
portfolio-v2/
├── index.html                 # the whole page: markup, meta tags, JSON-LD
├── README.md                  # this file
├── CONTENT-GUIDE.md           # plain-English editing instructions (start here)
└── assets/
    ├── css/
    │   └── style.css          # design tokens, both themes, all components
    ├── js/
    │   └── main.js            # renders data, filters, theme, scroll-spy, form
    ├── data/
    │   └── content.js         # ← ALL EDITABLE CONTENT LIVES HERE
    └── img/
        ├── me.jpg             # portrait (892 × 1154)
        └── favicon.svg        # TRACLET mark
```

`assets/data/content.js` defines a single global object:

```js
window.SITE_DATA = {
  profile, links, trace, experience, skills,
  interests, bench, projects, certifications, education
};
```

`main.js` reads that object and renders the impact ledger, trace lab, experience
timeline, skills clusters, interests grid, bench log, projects, certifications,
Badge Hunt game and education at page load. Adding a project or certification
means appending one object to an array — no HTML edits.
Each array has a commented template above it showing every field.

See **CONTENT-GUIDE.md** for step-by-step, non-technical instructions.

---

## Run locally

```bash
cd portfolio-v2
python3 -m http.server 8000
```

Open <http://localhost:8000>. `Ctrl+C` stops the server.

---

## Deploy

### GitHub Pages (recommended)

```bash
git init
git add .
git commit -m "Portfolio v2"
git branch -M main
git remote add origin https://github.com/TejasPBhagat/tejaspbhagat.github.io.git
git push -u origin main
```

Then **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
Live within a minute at `https://tejaspbhagat.github.io/`.

Subsequent updates: `git add . && git commit -m "..." && git push`.

### Anything else

Because it is pure static files with relative paths, the same folder deploys
unchanged to Cloudflare Pages, Netlify, Vercel, S3 or any Apache/nginx docroot.
No environment variables, no server runtime.

---

## Technical notes

- **Fonts** — Space Grotesk (display), Inter (body), JetBrains Mono (labels,
  numbers, tags, timeline dates), loaded from Google Fonts with `display=swap`.
- **Theming** — `data-theme="dark|light"` on `<html>`; every colour is a CSS
  custom property. The preference is stored in `localStorage`, wrapped in
  `try/catch` so sandboxed previews that block storage fail silently and stay dark.
- **Motion** — scroll reveals via `IntersectionObserver` (fade + 8px rise,
  staggered), a typed hero word cycle, animated counters, smooth anchor scroll,
  hover lift on cards. All of it collapses under
  `@media (prefers-reduced-motion: reduce)`.
- **Accessibility** — semantic landmarks, one `<h1>`, skip link, visible focus
  rings, keyboard-operable filters (`aria-pressed`) and mobile drawer (Escape to
  close, focus returned), `aria-live` on filtered grids, alt text driven from
  data, 44px minimum touch targets, WCAG AA contrast in both themes.
- **SEO** — descriptive title and meta description, Open Graph and Twitter card
  tags, canonical link, JSON-LD `Person` schema.
- **Contact form** — no backend. On submit it validates inline and composes a
  `mailto:` link, so nothing is ever posted anywhere.
- **Responsive** — verified at 375px, 768px, 1280px and 1600px.

---

© 2026 Tejas Bhagat.
