# Tile & Stone Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/tile/.

React + Vite marketing site for a tile and natural stone installer in Metro Vancouver. It uses Framer Motion for animation and Lenis for smooth scrolling, and is prerendered to static HTML.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/tile/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5204
npm run test:live         # same suite against https://toptierwebsites.ca/tile/
npm run deploy            # build, stage to .deploy/tile/, wrangler deploy
node scripts/brand-assets.mjs   # re-render icons, logo lockups and og-image.jpg from public/logo-mark.svg
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map link | `src/config.js` |
| All page copy (services, layers, process, pricing, FAQ, testimonials) | `src/content.js` |
| Signature "Four layers" cutaway | `src/components/Layers.jsx` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` (documented in `DESIGN.md`) |
| Research notes (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@tilecompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews.
- The job report in the "Process" section uses illustrative data and is labelled "Sample".
- Confirm the assumptions listed in `PRODUCT.md` (hours, sample room, the standards quoted, response time).

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-tile` (`wrangler.jsonc`, `worker/index.js`) on routes `toptierwebsites.ca/tile*` and `www.toptierwebsites.ca/tile*`. `www` and `http` are 301-redirected to `https://toptierwebsites.ca`.
- The domain root (`/`, `/robots.txt`, `/llms.txt`, `/favicon.ico`) belongs to the domain-root Worker; this Worker never answers there.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build on pushes to `main` with root directory `tile`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, watch path `tile/*`, `NODE_VERSION=22`.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + GeneralContractor (address, geo, hours, 13 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/tile/llms.txt`). The root `robots.txt` is managed by the domain-root site.
- After launch, submit `https://toptierwebsites.ca/tile/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a rounded basalt tile showing the trade in section (two tiles with a grout joint, a combed setting bed, a glaze-teal membrane, the substrate). There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent: glaze teal `#0D6E66`. Type: Newsreader + Hanken Grotesk.
