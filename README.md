# Master Fridge — Landing Page

Static single-page site for **Master Fridge**, a South African fridge repair & service business. Plain HTML, CSS, and a tiny sprinkle of JS — no build step, no dependencies. Drop the folder onto any static host (Netlify, GitHub Pages, Hostinger, Vercel) and it works.

---

## Quick preview

Double-click `index.html`, or serve the folder locally:

```bash
# Python
python -m http.server 8000
# then open http://localhost:8000
```

---

## Brand identity (generated)

| Token | Value |
|------|------|
| Name | **Master Fridge** |
| Tagline | *Cold again. Fast.* — alt: *Masters of the cold chain.* |
| Primary (Deep Steel) | `#0B2A3B` |
| Accent (Arctic Cyan) | `#3FC1C9` |
| CTA (Signal Amber) | `#F6A02B` |
| Background (Snow) | `#F7FAFC` |
| Body (Slate) | `#334155` |
| Heading font | Plus Jakarta Sans (700/800) |
| Body font | Inter (400/500/600) |

Palette tokens live as CSS custom properties in [`assets/css/styles.css`](assets/css/styles.css#L6-L16) — change them in one place and the whole site re-skins.

---

## File layout

```
/
├── index.html              # Single page, all sections
├── assets/
│   ├── css/styles.css      # All styling, mobile-first
│   ├── js/main.js          # Nav toggle, year stamp, form UX
│   └── img/
│       ├── logo.svg        # Master Fridge logo
│       └── brands/         # Brand wordmarks (placeholder text SVGs)
└── README.md
```

---

## Placeholders to replace before going live

Search the repo for these tokens and swap them in:

| Placeholder | Where | Replace with |
|-------------|-------|--------------|
| `+27000000000` | `index.html` (5 places) | Real phone number (e164 format, no spaces) |
| `+27 (0)XX XXX XXXX` | `index.html` contact list | Human-readable phone number |
| `https://formspree.io/f/YOUR_FORM_ID` | `index.html` form `action` | Your [Formspree](https://formspree.io) endpoint (or swap for Netlify Forms / Web3Forms) |
| Testimonials | `#reviews` section | Real customer quotes & names |
| Service area line | `#contact` + footer | Narrow to your actual provinces/cities if needed |
| Brand logos | `assets/img/brands/*.svg` | Licensed brand-approved SVGs if you want the real marks |

The brand logos in `assets/img/brands/` are **placeholder typographic wordmarks**. They avoid any trademarked artwork so the site ships clean. If you have permission to display official brand logos, replace the files 1:1 (same filenames) and the CSS will continue to greyscale/colorise them correctly.

---

## Editing

- **Change palette** → top of `assets/css/styles.css` (the `:root` block)
- **Add / remove a service** → `#services` section in `index.html`, copy one `.tile` article
- **Add / remove a brand** → `#brands` section + drop a new SVG into `assets/img/brands/`
- **Edit FAQ** → `#faq` section — each question is a native `<details>` block, no JS needed
- **Swap hero copy** → `.hero__copy` block in `index.html`

---

## Hosting options (all free-tier friendly)

- **Netlify** — drag-and-drop the folder, or `netlify deploy --dir .`
- **GitHub Pages** — push to `main`, enable Pages
- **Hostinger / cPanel** — upload via file manager to `public_html`
- **Vercel** — `vercel deploy`

No build command needed. Output directory is the project root.

---

## Accessibility & performance checklist

- [x] Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
- [x] Keyboard-navigable (focus-visible ring, logical tab order)
- [x] AA+ contrast on all text/background combinations
- [x] Respects `prefers-reduced-motion`
- [x] No external JS libraries — total JS under 1KB
- [x] Fonts preconnected, served from Google's CDN with `display=swap`
- [x] Responsive from 320px to 1920px

---

## License

Code: MIT. Brand assets and copy: © Master Fridge.
