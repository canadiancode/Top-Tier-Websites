# Roofing & Siding Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/roofing/.

React + Vite marketing site for a roofing and siding contractor in Metro Vancouver (homes, stratas and commercial buildings). It uses Framer Motion for animation and Lenis for smooth scrolling. The signature section, "Peel back a roof with us", strips a roof cutaway back one layer per scroll step (shingles → starter and drip edge → underlayment → ice and water shield → deck).

## Run

```bash
npm install
npm run dev               # http://localhost:5173/roofing/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5210
npm run test:live         # same suite against https://toptierwebsites.ca/roofing/
npm run deploy            # build, stage to .deploy/roofing/, wrangler deploy
node scripts/brand-assets.mjs   # re-render icons, logo PNGs and og-image.jpg from public/logo-mark.svg
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map link | `src/config.js` |
| All page copy (services, layers, process, plans, FAQ, testimonials, form options) | `src/content.js` |
| Roof cutaway (signature interaction) | `src/components/Layers.jsx` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css`, documented in `DESIGN.md` |
| Trade research notes (internal) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@roofingcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Confirm the office hours (`BUSINESS.hours` in `src/config.js`, `openingHoursSpecification` in `index.html`, `llms.txt`).
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews (keep them out of JSON-LD).
- The inspection report card in "From first look to final sweep" uses illustrative data and is labelled "Sample".
- Check the service promises against how the business actually operates: "2–4 days" for a typical re-roof, "48 h" to tarp an active leak, 19 mm rainscreen gap, 5-inch seamless gutters, and the roof care plan.
- Set the workmanship warranty length you offer; the site deliberately says "written workmanship warranty" without a number.
- If you re-run `scripts/brand-assets.mjs`, re-embed provenance: `impeccable embed-prompt <file> --prompt "Origin: …"`.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-roofing` (`wrangler.jsonc`, `worker/index.js`) on the routes `toptierwebsites.ca/roofing*` and `www.toptierwebsites.ca/roofing*`. `www` and `http` are 301-redirected to `https://toptierwebsites.ca`.
- This Worker does **not** own the domain root: `/`, `/robots.txt`, `/llms.txt` and `/favicon.ico` belong to the domain-root Worker (the reference site in this repo). Add `Sitemap: https://toptierwebsites.ca/roofing/sitemap.xml` to that root `robots.txt`.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build on `main` with root directory `roofing`, Node 22, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, and build watch path `roofing/*`, so pushes that only touch other site folders don't rebuild this one.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + RoofingContractor (address, geo, hours, 12 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/roofing/llms.txt`). No `robots.txt` ships from this site.
- After launch, submit `https://toptierwebsites.ca/roofing/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a slate tile with a white gable roof over a copper underlayment course and three lines of lap siding, the trade's layers in one glyph. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent colour: copper `#AD4B22` (Ember `#EF9F6B` on dark).
