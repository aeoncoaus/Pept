# AEON

Marketing site for AEON — a pre-launch brand collecting early-access signups for
future product drops and shop access.

Static HTML, CSS, and vanilla JavaScript. No build step, no dependencies.

## Quick start

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Pages

- `index.html` — home, hero, pillars, roadmap, signup
- `shop.html` — shop (coming soon) with placeholder products + signup
- `blog.html` — journal listing with category filters
- `blog/*.html` — individual journal entries
- `about.html` — studio background

## Structure

```
.
├── index.html          # Home
├── shop.html           # Shop (coming soon)
├── blog.html           # Journal listing
├── blog/               # Journal entries
├── about.html          # About
├── assets/             # Logo, favicon, OG image
├── css/styles.css      # All styles (single file)
└── js/main.js          # All scripts (single file)
```

## Notes

- Early-access signups are stored in `localStorage` under `aeon.signups.v1` for
  demo purposes. Wire up a real backend (e.g. a form service or API endpoint)
  before going live.
- Theme colors live as CSS custom properties at the top of `css/styles.css`.
