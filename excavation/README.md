# Excavation Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/excavation/.

React + Vite marketing site for an excavation and earthmoving contractor in Metro Vancouver: basement and foundation digs, site prep, service trenches, drainage and demolition. It uses Framer Motion for animation and Lenis for smooth scrolling, and is prerendered to static HTML.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/excavation/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5203
npm run test:live         # same suite against https://toptierwebsites.ca/excavation/
npm run deploy            # build, stage to .deploy/excavation/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map link | `src/config.js` |
| All page copy (services, process, pricing, dig steps, FAQ, testimonials) | `src/content.js` |
| The scroll-driven dig cross-section (signature section) | `src/components/Dig.jsx` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` |
| Brand raster renderer (icons, lockups, OG image) | `scripts/brand-assets.mjs` |
| Trade research notes (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples. Photo uploads are handled as a note (reply to the confirmation email); add an upload field if your provider supports attachments.
- Replace the placeholder email `hello@excavationcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews (they are deliberately kept out of JSON-LD).
- The dig report in the "Process" section uses illustrative data and is labelled "Sample".
- Confirm the assumed business details: hours (Mon to Sat, 7 a.m. to 6 p.m.), hourly terms (half-day minimum, quarter-hour billing), and typical depths per service.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-excavation` (`wrangler.jsonc`, `worker/index.js`) on the routes `toptierwebsites.ca/excavation*` and `www.toptierwebsites.ca/excavation*`. `www` and `http` are 301-redirected to `https://toptierwebsites.ca`. A backup URL is the Worker's workers.dev address.
- The domain root (`/`, `/robots.txt`, `/llms.txt`) belongs to the domain-root Worker; this Worker claims nothing outside `/excavation`. Add `Sitemap: https://toptierwebsites.ca/excavation/sitemap.xml` to the root `robots.txt`.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build for `toptierwebsites-excavation` with root directory `excavation`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, `NODE_VERSION=22`, and build watch path `excavation/*`, so pushes that only touch other site folders don't rebuild this one.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + GeneralContractor (address, geo, hours, 14 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/excavation/llms.txt`).
- After launch, submit `https://toptierwebsites.ca/excavation/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a block of ground with a benched cut taken out of its top in hi-vis lime, the stepped profile a safe excavation is cut back to. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Re-render the rasters with `node scripts/brand-assets.mjs` after changing the mark. Accent: hi-vis lime `#C6F220` on loam `#1A1612`; type: Geologica, Geist and Geist Mono.
