# Pressure Washing Company website

Part of the [Top Tier Websites](../README.md) repo. Served at https://toptierwebsites.ca/pressure-washing/.

React + Vite marketing site for an exterior-cleaning company (soft washing, pressure washing, roof moss, decks, gutters, parkades) in Metro Vancouver. It uses Framer Motion for animation and Lenis for smooth scrolling, and is prerendered to static HTML.

## Run

```bash
npm install
npm run dev               # http://localhost:5173/pressure-washing/
npm run build             # production build + prerendered HTML in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5208
npm run test:live         # same suite against https://toptierwebsites.ca/pressure-washing/
npm run deploy            # build, stage to .deploy/pressure-washing/, wrangler deploy
```

The first time you run the browser tests, install the engines with `npx playwright install chromium firefox webkit`.
Screenshots from every engine and size are saved to `test-results/screens/`. An HTML report is written to `playwright-report/`.

## Where things live

| What | File |
|---|---|
| Phone, email, address, map links, media paths | `src/config.js` |
| All page copy (services, plans, growth calendar, FAQ, testimonials) | `src/content.js` |
| Quote form submit (stub, not sending yet) | `src/submitQuote.js` |
| Clean-pass interaction (signature) | `src/components/Story.jsx` (`CleanPass`, `Services`) |
| Video files and their sources | `public/media/` (see `CREDITS.md`) |
| Grime overlays for the clean pass | `public/media/grime-*.webp`, rendered by `scripts/grime-textures.mjs` |
| Logo, icons, OG image | `public/`, rendered by `scripts/brand-assets.mjs` (`npm run brand`) |
| Design tokens and styles | `src/styles/global.css`, documented in `DESIGN.md` |

Re-running `scripts/brand-assets.mjs` or `scripts/grime-textures.mjs` overwrites the rasters; re-embed provenance afterwards with `~/.claude/skills/impeccable/scripts/impeccable embed-prompt <file> --prompt "Origin: …"`.

## Before launch

- Connect `src/submitQuote.js` to your email provider. The file has Formspree and EmailJS examples. Add real photo upload if wanted (the form currently asks people to reply to the confirmation email with photos).
- Replace the placeholder email `hello@pressurewashingcompany.ca` in `src/config.js`, `index.html` and `public/llms.txt`.
- Replace the SAMPLE testimonials in `src/content.js` with real, attributable reviews.
- The job report card in "How it works" uses illustrative data and is labelled "Sample".
- Confirm the pressure figures, hours (Mon–Sat), service area and plan details match how the business actually works. Add insurance and WorkSafeBC wording once the documents exist.

## Hosting (Cloudflare)

- Served by the Worker `toptierwebsites-pressure-washing` (`wrangler.jsonc`, `worker/index.js`), routes `toptierwebsites.ca/pressure-washing*` and `www.toptierwebsites.ca/pressure-washing*`. `www` and `http` are 301-redirected to `https://toptierwebsites.ca`.
- The domain root (`/`, `/robots.txt`, `/llms.txt`, `/favicon.ico`) belongs to the reference site's Worker, not this one.
- **Auto-deploy (to be connected):** Workers Builds on `main`, root directory `pressure-washing`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, watch path `pressure-washing/*`, `NODE_VERSION=22`.
- `npm run deploy` works for a manual deploy from your machine.

## SEO and AI discoverability

- The full page is prerendered (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- JSON-LD covers LocalBusiness + HomeAndConstructionBusiness (address, geo, hours, 14 service areas, service catalogue), WebSite, WebPage, and FAQPage (generated from `content.js`).
- Canonical URL, Open Graph and Twitter cards (`og-image.jpg`), geo meta tags, `sitemap.xml` and `llms.txt` (served at `/pressure-washing/llms.txt`). Add `Sitemap: https://toptierwebsites.ca/pressure-washing/sitemap.xml` to the root `robots.txt`.

## Brand

The mark is `public/logo-mark.svg`: a wand firing a cyan fan of water onto the ground, where the strip under the spray is clean (white) and the rest still dirty (olive), in a rounded slate tile. Variants: `logo-mark-dark.svg`, lockups `logo.png` and `logo-on-dark.png`, and the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`). Accent: jet cyan `#12B5D6` (text variant `#006C86`).
