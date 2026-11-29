# Top Tier Websites — agency homepage

Part of the [Top Tier Websites](../README.md) repo. Live at https://toptierwebsites.ca/ (the domain root).

React + Vite site for the studio itself, with Framer Motion and Lenis. The HTML is prerendered for search engines and AI agents, following the same architecture as [`../snow`](../snow/).

## Run

```bash
npm install
npm run dev               # http://localhost:5220/
npm run build             # production build + prerendered HTML + root robots.txt / llms.txt in dist/
npm run test:browsers     # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile (+ SEO checks), port 5220
npm run test:live         # same suite against https://toptierwebsites.ca/ (adds redirect, 404 and /snow/ checks)
npm run deploy            # build, stage to .deploy/, wrangler deploy
```

## Where things live

| What | File |
|---|---|
| Email, phone, booking link | `src/config.js` |
| All page copy (services, concept sites, process, founders, FAQ, reviews) | `src/content.js` |
| Project form submission | `src/submitProject.js` |
| Brand geometry: mark, pixel wordmark, colours | `src/brand.js` |
| SEO head and JSON-LD (Organization, ProfessionalService, Person ×2, WebSite, WebPage) | `index.html` |
| FAQPage JSON-LD (built from the FAQ copy) | `scripts/prerender.mjs` |
| Root `robots.txt` and `llms.txt` (built from `WORK` in content.js) | `scripts/root-files.mjs` |
| Hero 3D object (three.js voxel build) | `src/heroScene.js`, loaded by `src/components/HeroObject.jsx` |
| Design tokens and styles | `src/styles/global.css` |
| Design system record | `DESIGN.md`, `PRODUCT.md` |

## Placeholders to replace before you rely on them

- **Email** `hello@toptierwebsites.ca` and **phone** `604-555-0142` (a reserved fictional number). Change them in `src/config.js` and `index.html` (JSON-LD). `public/llms.txt` is generated from `config.js`.
- **Booking link:** `bookingUrl` in `src/config.js` is empty, so "Book a call" opens a pre-written email. Paste a Cal.com or Calendly link there.
- **Project form:** there is no backend yet. Submitting opens the visitor's email app with the brief written out to the studio inbox. `src/submitProject.js` shows how to switch to Formspree or similar.
- **Reviews:** add real, attributable reviews to `REVIEWS` in `src/content.js`. The section stays hidden while that list is empty.

## Concept sites

The Work section, the footer and the root `robots.txt` / `llms.txt` come from `WORK` in `src/content.js`. When an industry site goes live:

1. Set `live: true` for its slug.
2. Run `node scripts/capture-work.mjs <slug>`. It records a scroll-through video (`public/media/work-<slug>.mp4`) and a poster (`work-<slug>.jpg`) from the live site. Requires ffmpeg and Playwright's Chromium.
3. Commit and push. Workers Builds redeploys the homepage.

## Hero object

The hero is a voxel building made with three.js (`src/heroScene.js`). One fixed set of blocks keeps getting rebuilt in a seamless loop: a house, then an apartment block, then a commercial building, then the house again. Nothing ever disappears. Blocks the current building doesn't need sit on a supply pallet beside it, so every change looks like construction: blocks lift off the pallet into the next building, or come down and stack back. The loop is a pure function of time, so it repeats exactly. Loose blocks drift around the lot and may float past the green panel's edges; they stay inside the visible width at every screen size.

three.js loads after the page hydrates, so it never delays the first paint. The scene starts on the finished house, which is also the still image `public/media/hero-object.png` shown before three.js loads and for visitors without WebGL or JavaScript. With reduced motion, the house stands still. After changing the scene, run `npm run dev`, then `node scripts/make-hero-poster.mjs` to refresh the still.

## Brand

The mark is three tiers stepping up, with the top tier in orange (`public/logo-mark.svg`, `logo-mark-dark.svg`). The wordmark "TOP TIER" uses a custom pixel alphabet in `src/brand.js`, where every letter steps its corners the same way the mark does. Run `node scripts/make-brand.mjs` to regenerate the favicon set (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`), `logo.png` and `og-image.jpg` from the same cells.

Nick and Kevin appear as animated voxel characters (`src/founderScene.js`), not photos. Each is built from the same blocks as the hero, matched to their real look: Nick with swept light-brown hair, a dark coat and a red check scarf; Kevin with dark styled hair, a black tee and white sneakers. They wave, blink and turn toward the pointer. three.js loads only when the cards come near the viewport. The stills `public/media/nick-character.png` and `kevin-character.png` are the fallback and the founders' images in the structured data; after changing the characters, run `node scripts/make-founder-posters.mjs` with the dev server up.

## Hosting (Cloudflare)

- Worker `toptierwebsites-home` (`wrangler.jsonc`, `worker/index.js`). Routes: `toptierwebsites.ca/*` and `www.toptierwebsites.ca/*`. Industry Workers keep their more specific `/<slug>*` routes, which take precedence.
- The Worker sends `http://` and `www` to `https://toptierwebsites.ca` with a 301. Everything else is served from static assets, and unknown paths get `404.html`.
- **Auto-deploy:** Workers Builds rebuilds on pushes to `main` that touch `home/*`. Settings: root directory `home`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, `NODE_VERSION=22`.

## SEO and AI discoverability

- The full page is prerendered (`scripts/prerender.mjs`), so crawlers and AI agents don't need JavaScript.
- Search targets: Vancouver web design, trades and contractor web design, AI-search optimization, and AI automation for small business.
- After launch, submit `https://toptierwebsites.ca/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and set up a Google Business Profile as a service-area business in Vancouver.
