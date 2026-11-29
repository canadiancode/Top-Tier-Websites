# Garage Door & Gate Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/garage-doors/.

React + Vite marketing site for a commercial garage door and gate service company in Metro Vancouver: overhead and rolling steel doors, strata parkade gates, loading docks, operators and access control. It uses Framer Motion for animation and Lenis for smooth scrolling.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/garage-doors/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5209
npm run test:live         # same suite against https://toptierwebsites.ca/garage-doors/
npm run deploy            # build, stage to .deploy/garage-doors/, wrangler deploy
node scripts/brand-assets.mjs   # re-render icons, logo lockups and og-image.jpg from public/logo-mark.svg
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/` (fold, full page, rising door, mobile menu). An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, map links, video list | `src/config.js` |
| All page copy (services, checks, plans, FAQ, testimonials) | `src/content.js` |
| Rising-door inspection (signature interaction) | `src/components/Inspection.jsx` |
| Cycle gauge and plans | `src/components/Offer.jsx` |
| Service request form (stub, not sending yet) | `src/components/QuoteForm.jsx`, `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css`, documented in `DESIGN.md` |
| Research notes (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@garagedoorcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews (they are intentionally not in the JSON-LD).
- The service report in "From the first call to the final report" uses illustrative data and is labelled "Sample".
- Confirm office hours (Mon–Fri 7 a.m.–5 p.m. shown), the one-business-day reply promise, and Maple Ridge in the service area.
- If you hold licences or memberships you want to mention, add them yourself; the site makes no credential claims.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-garage-doors` (`wrangler.jsonc`, `worker/index.js`) from static assets staged in `.deploy/garage-doors/`.
- Routes: `toptierwebsites.ca/garage-doors*` and `www.toptierwebsites.ca/garage-doors*` only. `www` and `http` are 301-redirected to `https://toptierwebsites.ca`. The domain root, `/robots.txt` and `/llms.txt` belong to the Worker that owns the domain root.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build on pushes to `main` with root directory `garage-doors`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, watch path `garage-doors/*`, and `NODE_VERSION=22`.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + HomeAndConstructionBusiness (address, geo, 24/7 emergency hours, 13 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/garage-doors/llms.txt`). The root `robots.txt` (owned by the domain-root Worker) should list `https://toptierwebsites.ca/garage-doors/sitemap.xml`.
- After launch, submit the sitemap in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a door opening with three sectional panels raised one panel high and a signal-red safety-eye beam across the threshold. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`) and `og-image.jpg`, all rendered by `scripts/brand-assets.mjs`. Accent: signal red `#C8102E` (lifted to `#FF5A6A` on dark). Type: Mona Sans (display, semi-expanded) and IBM Plex Sans (body).
