# MultiTools Hub — 100 Free Online Tools (AdSense-ready)

Static site by Unique Bengal. No build step. Upgraded 21 December 2026 for
Google AdSense approval readiness: 100 safe working tools, 10 original guides
(650+ words each), full About/Contact/Privacy/Terms/Disclaimer/Cookie pages,
SEO meta + schema + sitemap, fast CSS (no Bootstrap/Three.js), mobile responsive.

## Structure
- `index.html` — home, search + category filters, all 100 tools
- `tools/` — 100 tool pages (unique title/meta, how-to, about, FAQ, related)
- `articles/` — guides index + 10 articles; `articles-src/` — article source fragments
- `about.html`, `contact.html` (FormSubmit to sujanpurkait20@gmail.com),
  `privacy.html`, `terms.html`, `disclaimer.html`, `cookie-policy.html`
- `admin.html` — admin panel (NOT linked publicly, noindex). Default password
  `admin123` — change it in the panel. Dashboard, tool enable/disable,
  AdSense Publisher ID, site settings, articles state, backup export/import.
  IMPORTANT: admin settings save in the browser localStorage, so they apply
  only in that browser. For all visitors, edit `assets/config.js` / site
  files and re-upload, or add a server backend later.
- `assets/style.css`, `assets/app.js`, `assets/config.js`, `assets/tools-data.js`,
  `assets/logo.svg`, `assets/favicon.svg`, `assets/og-image.png`
- `sitemap.xml`, `robots.txt`, `ads.txt`

## Before publishing (owner steps)
1. Domain: provisional base URL in canonical/sitemap/robots is
   `https://tools.uniquebengal.com`. If you use a different domain/subdomain,
   find-and-replace that base URL in all files before uploading.
2. Upload the whole folder to your hosting (subdomain of uniquebengal.com is
   fine, e.g. tools.uniquebengal.com). Enable HTTPS.
3. Add the site in Google Search Console, submit `sitemap.xml`.
4. Apply for Google AdSense with that domain. Approval is Google's decision;
   original content + trust pages + real traffic help. No one can guarantee it.
5. After approval: paste your real Publisher ID (`ca-pub-...`) into
   `assets/config.js`, put your real line in `ads.txt`
   (`google.com, pub-..., DIRECT, f08c47fec0942fa0`), re-upload.
   Ad slots are empty placeholders in code until then — no fake ads are shown.
6. Earning needs visitors: share tools, write more guides, get backlinks.
   Never click your own ads.

## Run locally
`python3 -m http.server` in this folder, then open http://localhost:8000
Admin: http://localhost:8000/admin.html
