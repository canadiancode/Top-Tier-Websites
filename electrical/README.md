# Electrical Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/electrical/.

React + Vite marketing site for a residential, strata and commercial electrical contractor in Metro Vancouver. It uses Framer Motion for animation and Lenis for smooth scrolling. The signature section is the "energize sequence": a scroll-pinned breaker panel that moves from load calculation to permit, rough-in inspection, final inspection and power-on.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/electrical/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5201
npm run test:live         # same suite against https://toptierwebsites.ca/electrical/
npm run deploy            # build, stage to .deploy/electrical/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, hours, map links | `src/config.js` |
| All page copy (services, process, pricing, strata, FAQ, testimonials) | `src/content.js` |
| Energize sequence (panel illustration, permit tag) | `src/components/Story.jsx` |
| Quote form fields and options | `src/components/QuoteForm.jsx` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Design tokens and styles | `src/styles/global.css` |
| Trade research (internal, not shipped) | `research.md` |

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples.
- Replace the placeholder email `hello@electricalcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews.
- The panel in the energize sequence and the job closeout report use illustrative data and are labelled "Sample".
- Confirm the business hours, the workmanship warranty wording, and that the 24/7 line is offered to service-agreement buildings (see Assumptions in `PRODUCT.md`).
- The strata planning-report deadline copy (December 31, 2026 / 2028) is date-sensitive; revise it after the deadline passes.
- The quote form has no file upload; it asks people to reply to the confirmation email with panel photos. Add an upload field if your form provider supports it.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-electrical` (`wrangler.jsonc`, `worker/index.js`), routes `toptierwebsites.ca/electrical*` and `www.toptierwebsites.ca/electrical*` only. http and www 301-redirect to `https://toptierwebsites.ca`.
- The domain root (`/`, `/robots.txt`, `/llms.txt`) belongs to the separate Worker that owns the domain root; this site adds no root routes and ships no `robots.txt`. Its `llms.txt` is served at `/electrical/llms.txt`.
- **Auto-deploy (to be connected):** a Cloudflare Workers Build on pushes to `main`, root directory `electrical`, build watch path `electrical/*`, Node 22, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered to static HTML at build time (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + Electrician (address, geo, hours, 13 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`). Testimonials are kept out of structured data.
- Also included: canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt`.
- After launch, submit `https://toptierwebsites.ca/electrical/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and create a Google Business Profile with the same name, address and phone.

## Brand

The mark is `public/logo-mark.svg`: a breaker handle switched to ON, a violet handle in the upper position of a pale breaker slot on a graphite tile. There is a variant for dark backgrounds (`logo-mark-dark.svg`), lockups (`logo.png`, `logo-on-dark.png`), and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent colour: electric violet `#6D28D9` (hover `#5B21B6`; `#B69CFF` on dark; logo handle on dark `#A78BFA`), a nod to an arc flash.
