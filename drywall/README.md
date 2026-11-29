# Drywall & Mudding Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/drywall/.

React + Vite marketing site for a drywall hanging, taping, mudding and finishing contractor working across Metro Vancouver (homes, strata buildings, builders and commercial interiors). It uses Framer Motion for animation and Lenis for smooth scrolling.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/drywall/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5202
npm run test:live         # same suite against https://toptierwebsites.ca/drywall/
npm run deploy            # build, stage to .deploy/drywall/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map link | `src/config.js` |
| All page copy (services, finish levels, pricing, FAQ, testimonials) | `src/content.js` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Finish-level joint cross-section (signature) | `JointSection` in `src/components/Story.jsx` |
| Raking-light demo (Level 4 vs Level 5) | `Light` / `LightDemo` in `src/components/Offer.jsx` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` (documented in `DESIGN.md`) |
| Brand rasters (icons, lockups, OG image) | `scripts/render-brand.mjs` |
| Trade research (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@drywallcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Confirm the office hours in `src/config.js`, `index.html` (JSON-LD) and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews (they are kept out of JSON-LD).
- The finish sign-off card in "How it works" uses illustrative data and is labelled "Sample".
- If the business holds specific insurance, WorkSafeBC registration or a warranty, add it in the owner's own words; none is claimed now.
- The company is presented as **not** doing asbestos abatement (tests first, licensed abatement firm removes). Keep it that way unless the owner holds a WorkSafeBC asbestos abatement licence.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-drywall` (`wrangler.jsonc`, `worker/index.js`) on the routes `toptierwebsites.ca/drywall*` and `www.toptierwebsites.ca/drywall*`. The Worker 301-redirects http and www to `https://toptierwebsites.ca`, and serves static assets from `.deploy/drywall/`.
- The domain root (`/`, `/robots.txt`, `/llms.txt`, `/favicon.ico`) belongs to another Worker; this site adds no root routes.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build on `main` with root directory `drywall`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, `NODE_VERSION=22`, and build watch path `drywall/*`, so pushes that only touch other site folders don't rebuild this one.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + HomeAndConstructionBusiness (address, geo, hours, 13 service areas, six-service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`). schema.org has no drywall-specific type; `GeneralContractor` was not used because the business is a finishing sub-trade, not a general contractor.
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/drywall/llms.txt`).
- After launch, submit `https://toptierwebsites.ca/drywall/sitemap.xml` in Google Search Console and Bing Webmaster Tools, add it to the root `robots.txt`, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a drywall joint in cross-section on a graphite tile. Two gypsum boards meet at a seam and one feathered raspberry crown of compound bridges it (pink compound that dries white), the shape a taping knife leaves on a finished joint. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent: raspberry `#B8235A` (`#F59AB8` on dark).
