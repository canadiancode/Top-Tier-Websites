# Flooring Company website

Part of the [Top Tier Websites](../README.md) repo. Live at https://toptierwebsites.ca/flooring/.

React + Vite marketing site for a flooring supply and install company in Metro Vancouver (hardwood, laminate, luxury vinyl plank, subfloor prep, stairs, refinishing). It uses Framer Motion for animation and Lenis for smooth scrolling.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/flooring/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5205
npm run test:live         # same suite against https://toptierwebsites.ca/flooring/
npm run deploy            # build, stage to .deploy/flooring/, wrangler deploy
npm run brand             # re-render icons, logo PNGs and og-image.jpg from public/logo-mark.svg
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map link | `src/config.js` |
| All page copy (services, plans, planner, FAQ, testimonials) | `src/content.js` |
| Room planner (signature interaction) | `src/components/Planner.jsx` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` |
| Brand render script | `scripts/brand-assets.mjs` |
| Trade research (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@flooringcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Confirm showroom hours (`BUSINESS.hours` in `src/config.js`, `openingHoursSpecification` in `index.html`, `llms.txt`).
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews.
- The install report in the "Process" section uses illustrative data and is labelled "Sample".
- Check the planner's waste and box figures (`FORMATS`, `BOX_COVERAGE`) against the products you actually stock.
- After re-running `npm run brand`, re-embed provenance with `impeccable embed-prompt` (the render overwrites it).

## Hosting (Cloudflare)

- Served at `https://toptierwebsites.ca/flooring/` by the Worker `toptierwebsites-flooring` (`wrangler.jsonc`, `worker/index.js`), with assets staged in `.deploy/flooring/`.
- Routes: `toptierwebsites.ca/flooring*` and `www.toptierwebsites.ca/flooring*` only; `www` and `http` are 301-redirected to `https://toptierwebsites.ca`. The domain root, `/robots.txt` and `/llms.txt` belong to the Worker that owns the root.
- **Auto-deploy** (to be connected): a Cloudflare Workers Build on pushes to `main` with root directory `flooring`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, `NODE_VERSION=22`, and build watch path `flooring/*`, so pushes to other site folders don't rebuild this one.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + HomeAndConstructionBusiness + HomeGoodsStore (supply and install), address, geo, hours, 13 service areas, a service catalogue, WebSite, WebPage, and FAQPage (generated from `content.js`). Sample testimonials are kept out of structured data.
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/flooring/llms.txt`).
- After launch, submit `https://toptierwebsites.ca/flooring/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and add a `Sitemap:` line for it to the root `robots.txt`.

## Brand

The mark is `public/logo-mark.svg`: three rows of planks with staggered end joints on an espresso tile, one plank in the indigo accent. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`).
