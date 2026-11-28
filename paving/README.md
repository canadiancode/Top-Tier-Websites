# Asphalt & Paving Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/paving/.

React + Vite marketing site for an asphalt paving contractor serving homes, stratas and commercial properties in Metro Vancouver. It uses Framer Motion for animation and Lenis for smooth scrolling, and is prerendered to static HTML at build time.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/paving/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5206
npm run test:live         # same suite against https://toptierwebsites.ca/paving/
npm run deploy            # build, stage to .deploy/paving/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, map links, video list | `src/config.js` |
| All page copy (services, process, pricing, cross-sections, FAQ, testimonials) | `src/content.js` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Cross-section depths shown in "What's under your asphalt" | `SECTIONS` and `LAYERS` in `src/content.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` (documented in `DESIGN.md`) |
| Trade research behind the copy (internal) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@pavingcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews (they are kept out of JSON-LD).
- The paving report card in "How it works" uses illustrative data and is labelled "Sample".
- Check the typical cross-section depths in `src/content.js` against your own standard sections, and add your warranty terms if you want them on the page (none are claimed now).

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-paving` (`wrangler.jsonc`, `worker/index.js`) on the routes `toptierwebsites.ca/paving*` and `www.toptierwebsites.ca/paving*`. `www` and `http` are 301-redirected to `https://toptierwebsites.ca`.
- The domain root (`/`, `/robots.txt`, `/llms.txt`, `/favicon.ico`) belongs to the Worker of the root site, so this site has no root routes and no `robots.txt` of its own. Its sitemap should be listed in the root `robots.txt`.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build on `main` with root directory `paving`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, `NODE_VERSION=22`, and build watch path `paving/*` so pushes that only touch other site folders don't rebuild this one.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + GeneralContractor (address, geo, 14 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml`, and `llms.txt` (served at `/paving/llms.txt`).
- After launch, submit `https://toptierwebsites.ca/paving/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a rounded tile of fresh asphalt with a yellow lane dash, cut away along the bottom to show the binder, crushed base and native soil underneath. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent: line-paint yellow `#F4B400` on asphalt black `#17181B` and concrete grey `#F4F3F0`. Type: Overpass (display, descended from highway signage lettering) and Public Sans (body).
