# CLAUDE.md

Guidance for Claude/AI assistants working in this repository.

## What this is

A static marketing site for **AEON**, a pre-launch brand. The site's primary
job is to collect **early-access signups** for future product drops and shop
access. Content is deliberately light — the design carries the weight while
real product data is still limited.

Built with plain HTML, CSS, and vanilla JavaScript. **No build step, no
bundler, no dependencies.** Just open the files.

## Structure

```
index.html         # Home (hero, pillars, roadmap, signup)
shop.html          # Shop — "opening soon" + product placeholders + signup
blog.html          # Journal listing with category filter chips
blog/*.html        # Individual journal entries
about.html         # Studio background
assets/
  logo.svg         # Brand mark used in header + footer
  favicon.svg      # Tab icon
  og-image.svg     # Social share image
css/styles.css     # ALL styles live here (design tokens at the top)
js/main.js         # ALL scripts live here (IIFE, no modules)
```

Each HTML page is self-contained: full `<head>`, header, main, footer, toast,
and script include. Pages in `blog/` use `../` prefixes for `css/`, `js/`, and
`assets/`.

## Design system

Theme is **deep blue on dark**. Colors and tokens are CSS custom properties at
the top of `css/styles.css`:

- Core palette: `--blue-50` through `--blue-900`
- Surfaces: `--bg`, `--bg-alt`, `--surface`, `--surface-2`
- Text: `--text`, `--text-muted`, `--text-dim`
- Accent: `--accent` (= `--blue-400`, `#4c8bff`)
- Radii: `--radius-sm`, `--radius`, `--radius-lg`
- Shadows: `--shadow-sm`, `--shadow`, `--shadow-glow`
- Fonts: `--font-sans` (Inter), `--font-display` (Space Grotesk)

**When changing theme colors, edit the custom properties — don't hardcode
hex values in new components.**

## Interactivity (js/main.js)

One IIFE, no modules. Responsibilities:

1. Sticky-header shadow toggle on scroll
2. Mobile nav toggle (`.nav-toggle` ↔ `#primaryMenu.is-open`)
3. Reveal-on-scroll via `IntersectionObserver` for `.reveal` elements
4. Signup forms — any `<form data-signup>` is handled:
   - client-side email validation
   - writes to `localStorage` key `aeon.signups.v1` (demo only)
   - updates `.form-status` and shows `#toast`
5. Blog category filters — `.blog-filters .chip[data-filter]` toggles
   `.post-card[data-category]`
6. Footer year injection into `#year`
7. Smooth-anchor focus shift for accessibility

## Conventions

- **Adding a new page**: copy an existing page (e.g. `about.html`), update
  `<title>`, `<meta description>`, the `.active` nav link, and the `<main>`
  content. Keep the header, footer, toast, and script tag identical.
- **Adding a blog post**: create `blog/<slug>.html` from an existing post,
  then add a `<article class="post-card" data-category="...">` entry to the
  grid in `blog.html`. Valid categories are the `data-filter` values on the
  chips (`studio`, `design`, `launch`) — add a new chip if introducing a new
  category.
- **Signup forms**: give the form `data-signup` and include an
  `input[type=email][required]` plus a `.form-status` element. The shared
  handler in `main.js` picks it up automatically.
- **Animations on scroll**: add the `.reveal` class to any element you want
  to fade/slide in.
- **Icons**: inline SVG with `fill="none" stroke="currentColor"`. Don't pull
  in an icon library.
- **No comments that restate code.** Only add comments for non-obvious intent.
- **No new dependencies** unless the user explicitly asks — the zero-build
  constraint is a feature.

## Running / previewing

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Any static host works (GitHub Pages, Netlify, Vercel static, S3, etc.).

## Open follow-ups

- Signups are localStorage-only. Before launch, wire `form[data-signup]` to a
  real endpoint (Formspree, ConvertKit, a tiny serverless function, etc.) in
  `js/main.js`'s submit handler.
- `assets/og-image.svg` is used as the social image source — generate a PNG
  version if a platform needs raster.
- Blog posts are hand-authored HTML. If post count grows, consider moving to
  Markdown + a small generator (Eleventy/Astro) — but only when the current
  approach actually hurts.

## Branch

Development happens on `claude/add-claude-documentation-OmHub`.
