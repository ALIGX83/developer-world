# Web Foundation App

This is the current static web application for Developer World. It is intentionally dependency-free and designed as a mobile-first project introduction, not yet the full community platform.

## Files

- `index.html` — homepage content and structure.
- `styles.css` — responsive design and visual system.
- `app.js` — language toggle and in-browser search/interaction.
- `contributors.html` — AI/human contributor register page.
- `projects.html`, `projects.js` — Project Directory page and its UI code.
- `projects-core.js` — pure, Node-testable logic (search, filters, safe URLs, export).
- `projects-ui_new.js` — labels and card rendering shared by the project pages (`window.DWProjectsUI`).
- `validate_new.html`, `validate_new.js` — manifest checker with live card preview (browser-side port of the schema rules).
- `project_new.html`, `project_new.js` — project detail page, `project_new.html?id=<id>`.
- `data/projects.json`, `data/project-manifest.schema.json` — directory data and its JSON Schema (see `docs/product/PROJECT_MANIFEST.md`).
- `manifest.webmanifest` — PWA metadata.
- `sw.js` — network-first service worker; the cache is only an optional fallback for weak connections (the platform is online-first, DEC-0014).
- `assets/` — SVG logos and favicon.

## Run

From repository root: `python3 -m http.server 8080` then open `/apps/web/`.

## Constraints

- No external JS, CSS, fonts, CDNs, tracking, cookies, or analytics.
- Keep all interactions local unless a future backend is explicitly designed and documented.
- Preserve Arabic RTL and English LTR.
- Keep the app lightweight and accessible on Android.
- Version the cache name in `sw.js` whenever the app-shell list or the worker's behavior changes. Data edits such as `data/projects.json` do not need a bump (network-first).
- The address may carry only `?id=` (detail page) and `?lang=en`, read-only (DEC-0015); never put search text, filters or checker text in the address.
- Render project data with `textContent` only and links only through `safeUrl()`; never store search state (DEC-0010).
- If moving paths, update manifest, Service Worker, homepage links, and automated validation together.

## Current limitations

No authentication, database, server API, uploads, live chat, forums, project hosting, or AI integrations exist in this app.
