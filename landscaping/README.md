# Landscaping Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/landscaping/.

React + Vite marketing site for a year-round landscape maintenance company in Metro Vancouver (homes, stratas, and commercial properties). It uses Framer Motion for animation and Lenis for smooth scrolling. The page follows the real calendar: the hero's season marker and the "landscape year" dial open on whatever season it is for the visitor.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/landscaping/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5207
npm run test:live         # same suite against https://toptierwebsites.ca/landscaping/
npm run deploy            # build, stage to .deploy/landscaping/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map link | `src/config.js` |
| All page copy (services, seasons, plans, FAQ, testimonials) | `src/content.js` |
| Current-season logic (hero marker, dial) | `src/season.js` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` |
| Brand rasters (icons, lockups, OG image) | `scripts/render-brand.mjs` renders them from `public/logo-mark.svg` |
| Trade research (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples, and a note on photo attachments.
- Replace the placeholder email `hello@landscapingcompany.ca` in `src/config.js`, `index.html`, and `public/llms.txt`.
- Confirm office hours in `src/config.js` (placeholder: Mon–Fri 7 a.m.–5 p.m., Saturday by appointment) and in the JSON-LD.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews.
- The visit-notes card in "How it works" uses illustrative data and is labelled "Sample".
- Confirm the warranty terms you'll write into project quotes, and the 150 mm patio base figure, match how you build.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-landscaping` (`wrangler.jsonc`, `worker/index.js`) on the routes `toptierwebsites.ca/landscaping*` and `www.toptierwebsites.ca/landscaping*`. `www` and `http` 301-redirect to `https://toptierwebsites.ca`.
- The domain root (`/`, `/robots.txt`, `/llms.txt`, `/favicon.ico`) belongs to another Worker in this repo; this one serves only `/landscaping/`.
- **Auto-deploy (to be connected):** Cloudflare Workers Builds on pushes to `main`, root directory `landscaping`, Node 22, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, build watch path `landscaping/*`.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + HomeAndConstructionBusiness (address, geo, hours, 13 service areas, a seven-service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`). Sample testimonials are not in structured data.
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml`, and `llms.txt` at `/landscaping/llms.txt`.
- After launch, submit `https://toptierwebsites.ca/landscaping/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address, and phone.

## Brand

The mark is `public/logo-mark.svg`: a leaf in a soft forest tile, cut on the diagonal by one white line that is both the midrib and a mower's first pass. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent colour: fern `#2f6f3e`. Type: Fraunces (display) and Figtree (body).
