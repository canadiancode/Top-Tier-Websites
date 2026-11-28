# Snow Removal Company website

Part of the [Top Tier Websites](../README.md) repo. Live at https://toptierwebsites.ca/snow/.

React + Vite marketing site for a commercial and strata snow removal company in Metro Vancouver. It uses Framer Motion for animation and Lenis for smooth scrolling.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/snow/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks)
npm run test:live         # same suite against https://toptierwebsites.ca/snow/
npm run deploy            # build, stage to .deploy/snow/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, map links | `src/config.js` |
| All page copy (services, plans, FAQ, testimonials) | `src/content.js` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@snowremovalcompany.ca` in `src/config.js` and `index.html`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews.
- The visit-report card in the "How it works" section uses illustrative data and is labelled "Sample".
- Update the canonical URL and JSON-LD in `index.html` to the real domain.

## Hosting (Cloudflare)

- **Auto-deploy:** every push to `main` that changes anything under `snow/` triggers a Cloudflare Workers Build. It runs in `snow/`, uses Node 22, and runs `npm run build && node scripts/stage-deploy.mjs`, then `npx wrangler deploy`. Pushes that only touch other site folders don't rebuild this one (watch path `snow/*`). You can follow builds in the Cloudflare dashboard under Workers & Pages → toptierwebsites-snow → Deployments.
- `npm run deploy` still works for a manual deploy from your machine.

- Live at `https://toptierwebsites.ca/snow/`, served by the Worker `toptierwebsites-snow` (`wrangler.jsonc`, `worker/index.js`). A backup URL is the Worker's workers.dev address.
- Routes: `toptierwebsites.ca/snow*`, plus `/`, `/robots.txt`, `/llms.txt` and `/favicon.ico` at the root, with `www` 301-redirected to the apex.
- The root `/` redirects 302 to `/snow/` until a real homepage exists. Delete that block in `worker/index.js` and the `/` routes when it does.
- Route-based Workers need proxied DNS records in the zone: `AAAA @ → 100::` and `AAAA www → 100::` (Proxied on).

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness (address, geo, hours, 13 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml`, `llms.txt`, and a root `robots.txt` that explicitly allows AI search crawlers.
- After DNS is live, submit `https://toptierwebsites.ca/snow/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address, and phone.

## Brand

The mark is `public/logo-mark.svg`: a snow-crystal hexagon with a single plow-blade sweep. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`).
