# Master prompt: build 10 service-business websites with sub-agents

> **How to use:** open Claude Code in `/Users/kevin/Desktop/KH_personal/Top-Tier-Websites`. Review the **Business details** table (step 2) and edit any names, phones or addresses you want to change. Then paste everything below the line as one message.

---

Orchestrate this with sub-agents: one sub-agent per website, run in waves. I'm explicitly asking for multi-agent orchestration.

## 1. Goal

Build 10 premium marketing websites for service businesses in the Lower Mainland, BC, Canada. Each one goes in its own folder of this repo, is served at `https://toptierwebsites.ca/<slug>/`, and is tested in Chromium, Firefox and WebKit at desktop, tablet and mobile sizes. Each should look and work like the finished `snow/` site in this repo. That site is the **reference implementation**, and every sub-agent must study it before building.

## 2. Sites to build

| # | Slug (folder and URL) | Business name | Industry |
|---|---|---|---|
| 1 | `electrical` | Electrical Company | Electrician (residential, strata and commercial) |
| 2 | `drywall` | Drywall & Mudding Company | Drywalling, taping and mudding, finishing |
| 3 | `excavation` | Excavation Company | Excavation and earthmoving |
| 4 | `tile` | Tile & Stone Company | Tile and stone setting |
| 5 | `flooring` | Flooring Company | Flooring supply and install |
| 6 | `paving` | Asphalt & Paving Company | Asphalt and paving |
| 7 | `landscaping` | Landscaping Company | Landscaping and landscape maintenance |
| 8 | `pressure-washing` | Pressure Washing Company | Pressure washing and surface restoration |
| 9 | `garage-doors` | Garage Door & Gate Company | Commercial garage door and gate services |
| 10 | `roofing` | Roofing & Siding Company | Roofing and siding |

**Shared contact details (placeholders unless I've edited them):**
- Address: 3211 Grant McConachie Way, Richmond, BC V7B 0A4, Canada
- Phone: 604-123-7669
- Email: `hello@<slug>company.ca` (placeholder, kept in `src/config.js`)

## 3. Read this first (orchestrator and every sub-agent)

Before writing anything, read these in `snow/`:
- `README.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/surfaces/src-app-jsx.md`
- `src/` (all of it), `index.html`, `vite.config.js`, `package.json`
- `scripts/prerender.mjs`, `scripts/stage-deploy.mjs`
- `worker/index.js`, `wrangler.jsonc`
- `playwright.config.js`, `tests/site.spec.js`, `tests/seo.spec.js`
- `public/` (logo and favicon set, `llms.txt`, `sitemap.xml`, `robots.txt`, `site.webmanifest`, `media/CREDITS.md`)

The snow site is the pattern to follow for architecture, quality bar, section rhythm, motion grammar, SEO setup and testing. Each new site gets **its own copy, imagery, palette accent, logo and signature interaction**. Never reuse snow's words, and never mention snow removal.

## 4. What every site must have (sub-agent brief)

Each sub-agent builds exactly one site, `<slug>/`, and works only inside that folder.

### 4a. Research (do first, from real local businesses)
- Use web search to find **4–6 real service companies in that trade in the Lower Mainland** (Vancouver, Richmond, Burnaby, Surrey, Coquitlam, North Shore, Langley, Delta, and so on). Read their sites.
- Record what the trade normally offers and how: services and sub-services, residential vs strata vs commercial focus, process steps, pricing models (free estimates, per-job, per-square-foot, maintenance plans), warranties, typical FAQs, seasonality, permits and regulations. Examples: Technical Safety BC permits for electrical; WorkSafeBC; the City of Vancouver and municipal bylaws; BC Building Code; manufacturer certifications.
- Save the findings to `<slug>/research.md`: source URLs, then a summary of offerings. This file is internal; don't ship it into `public/`.
- **Rules for copy:** write everything originally. Don't copy or lightly paraphrase sentences (SEO duplicate-content risk). Never use a researched company's name, logo, client list, staff names, reviews or photos. Never claim certifications, memberships, awards, years in business or review counts for our business. Where the trade expects licensing, phrase it as process ("permits pulled and inspections booked") rather than a credential claim.
- Testimonials are **sample placeholders**, marked in code as `// SAMPLE` for replacement, and kept **out** of JSON-LD.

### 4b. Stack and architecture (copy snow's structure)
- React + Vite, Framer Motion, Lenis smooth scroll, lucide-react icons, self-hosted fonts from `@fontsource-variable`.
- `vite.config.js` sets `base: '/<slug>/'`. Media paths use `import.meta.env.BASE_URL`.
- Prerendering is copied from snow: `src/entry-server.jsx`, `scripts/prerender.mjs`, and the same build script. Hydrate in `main.jsx`.
- `src/config.js` holds business details. `src/content.js` holds all copy. `src/submitQuote.js` is the form stub. The form isn't wired to anything yet; leave a comment explaining how to connect Formspree or EmailJS.
- Quote form: same UX as snow (validation, error and success states, honeypot, chips), with **trade-specific fields**. Examples: property type, project type, approximate size or quantity, timeline, a photo-upload placeholder note, and how they heard about us.

### 4c. Design (Impeccable plus a premium bar)
- Load the `impeccable` skill and follow its craft floor. Load `high-end-visual-design` too. If a `ui-ux-pro-max` skill is installed, load it as well.
- **Do not run Impeccable's interactive direction or decision rounds.** I've already chosen the standing direction, recorded in `snow/PRODUCT.md`: *the category standard, executed at full craft* (premium service brands such as BrightView and Yellowstone Landscape, with Stripe-level polish). Run unattended. Write `<slug>/PRODUCT.md` and a surface brief with a direction contract, following snow's.
- Same page skeleton and rhythm as snow, adapted to the trade:
  1. Floating nav
  2. Full-bleed video hero with a working quote-starter card
  3. Proof or trigger strip
  4. Service-area marquee
  5. Scroll-filled intro statement
  6. Pinned services sequence
  7. Process timeline with a sample "job report" proof card
  8. Plans or pricing approach
  9. Video band ("why us")
  10. Trade-specific feature section
  11. Coverage map (SVG, cities plotted from real coordinates)
  12. Testimonials (sample)
  13. FAQ
  14. Quote form
  15. Footer
- Give each trade **its own signature interaction**, derived from how the trade actually works, as snow's forecast-trigger thresholds were. Examples: roofing peels back roof layers as you scroll; paving shows a base/binder/surface cross-section; electrical runs panel → permit → inspection; tile shows substrate → membrane → setting bed → tile; landscaping changes with the seasons.
- Each site gets a **distinct accent colour and logo mark**: a simple, clean, unique SVG mark plus a wordmark of the full business name. Generate the favicon set (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`, `site.webmanifest`), `logo.png`, `logo-on-dark.png` and a 1200×630 `og-image.jpg`. Render PNGs with Playwright, as snow did.
- Respect `prefers-reduced-motion`. Keep WCAG AA contrast. No gradient text, no eyebrow labels above headings, no card-in-card, no emoji icons.

### 4d. Video (free platforms)
- Find 6–9 **free, commercially licensed** clips on Pexels, Mixkit, Pixabay or Coverr that show that trade's real work. Prefer dark-ish, cinematic, loopable clips; a hero plus one plate per service.
- Verify each URL with a HEAD request, then download and encode with ffmpeg: muted, 10–14 s, H.264, `-movflags +faststart`, 1920 wide for the hero and 1280 for the rest, CRF 27–31, keeping each file under about 5 MB.
- Extract a poster JPG for each clip. Check every frame visually; replace any clip whose poster is blurry, off-subject, or shows another company's branding.
- Record each clip's source page and licence in `public/media/CREDITS.md`. Embed provenance with `~/.claude/skills/impeccable/scripts/impeccable embed-prompt <file> --prompt "Origin: …"`, then confirm with `impeccable embed-prompt --scan public`.

### 4e. SEO and AI discoverability
- One `h1`, a canonical of `https://toptierwebsites.ca/<slug>/`, and a meta description of **120–160 characters**. Include Open Graph and Twitter cards and geo meta tags.
- JSON-LD `@graph`: LocalBusiness plus the most specific fitting schema.org type (for example `Electrician`, `RoofingContractor`, `GeneralContractor`, `HomeAndConstructionBusiness`), `areaServed` cities, `hasOfferCatalog` of services, WebSite and WebPage. Generate FAQPage schema from `content.js` in the prerender step.
- Add `public/sitemap.xml` and `public/llms.txt` (a markdown summary of services, process, areas and contact details).
- **Don't** add root-level routes or a root `robots.txt`. The `snow` Worker owns the domain root (see step 6).

### 4f. Cloudflare Worker (don't deploy yet)
- `wrangler.jsonc` with `name: "toptierwebsites-<slug>"`, `main: "worker/index.js"`, assets from `./.deploy` with binding `ASSETS` and `run_worker_first: true`, and **only** these routes:
  - `toptierwebsites.ca/<slug>*`
  - `www.toptierwebsites.ca/<slug>*`
- `worker/index.js`: copy snow's http/www → `https://toptierwebsites.ca` redirect, but **leave out** the root redirect and `ROOT_FILES` blocks.
- `scripts/stage-deploy.mjs` stages to `.deploy/<slug>/`. Include the `deploy` and `test:live` scripts in `package.json`. Add `wrangler` as a dev dependency.

### 4g. Testing (Playwright, three engines × three sizes)
- Copy snow's `playwright.config.js`: projects for chromium, firefox and webkit at desktop (1440×900), tablet (820×1180) and mobile (390×844), plus the `LIVE_URL` support. **Use a unique port per site** so tests can run in parallel: electrical 5201, drywall 5202, excavation 5203, tile 5204, flooring 5205, paving 5206, landscaping 5207, pressure-washing 5208, garage-doors 5209, roofing 5210.
- Adapt `tests/site.spec.js` and `tests/seo.spec.js` to the site's own copy and form fields:
  - no console errors
  - no horizontal overflow
  - every masked heading revealed after scrolling
  - videos wired up
  - quote starter pre-fills the form
  - form validation, then success
  - FAQ toggles
  - mobile menu and nav anchors
  - raw prerendered HTML contains the key content
  - JSON-LD parses
  - icons, sitemap, `llms.txt` and OG image all return 200
  - meta description length
- Done means `npm run build` passes, `impeccable detect --json src` returns no non-advisory findings, and **all Playwright projects pass**. Use `check()` for checkboxes and radios, not text clicks, because they're less flaky under Lenis.
- Capture screenshots at desktop and mobile. Inspect them in two bounded passes (build, inspect, fix in one batch, confirm once), then stop.

### 4h. Sub-agent boundaries
- Write only inside `<slug>/`. Don't touch `snow/`, other site folders, the root README, git, Cloudflare or DNS.
- Don't ask me questions; decide, and record assumptions in `<slug>/PRODUCT.md`.
- Finish with a short report:
  - pass/fail counts for build, detector and Playwright (per project)
  - the clip list and sources
  - the logo concept in one line
  - the signature interaction in one line
  - any assumptions
  - anything left as a placeholder

## 5. Orchestrator plan

1. **Prep:** read `snow/` per step 3, and confirm `wrangler whoami` and `gh auth status` work. Make sure the Playwright browsers are installed (`npx playwright install chromium firefox webkit`).
2. **Build in waves of 3–4 sub-agents** (installs, ffmpeg and Playwright are heavy). Suggested waves:
   - Wave A: electrical, roofing, paving, landscaping
   - Wave B: drywall, tile, flooring
   - Wave C: excavation, pressure-washing, garage-doors

   Give each sub-agent the full brief in step 4 with its row from step 2 filled in.
3. **Verify each finished site yourself.** Don't trust the report alone. In `<slug>/`, run `npm ci && npm run build && npx playwright test`, and open the desktop and mobile screenshots. Send failures back to the same sub-agent to fix.
4. **Optional finish review:** spawn `impeccable-finish-reviewer` per site with the direction contract and screenshots. Apply any `fix` items once, then move on.
5. **Commit and push one site at a time** from the repo root. Stage only that folder: `git add <slug> && git commit -m "Add <Business name> site (<slug>/)"`. Check that no `node_modules`, `dist`, `.deploy` or `test-results` are staged, then `git push`.
6. **Deploy each site:** run `cd <slug> && npm run deploy`, then `curl -I https://toptierwebsites.ca/<slug>/` (expect 200) and `npm run test:live` (expect all pass).
7. **Update the domain root (snow owns it):**
   - Add a `Sitemap: https://toptierwebsites.ca/<slug>/sitemap.xml` line for every new site to `snow/public/robots.txt`.
   - Add a "Sites" section to `snow/public/llms.txt` linking each `/slug/`.
   - Commit, push, then confirm the snow auto-build deploys and `https://toptierwebsites.ca/robots.txt` lists every sitemap.
8. **Update the root `README.md`** table with all 11 sites and their live URLs. Commit and push.
9. **Auto-deploy for each new Worker.** This uses the Cloudflare dashboard, so use the built-in browser pane, where I'm signed in. If I'm not, stop and ask me to sign in. For each `toptierwebsites-<slug>` go to Settings → Builds → GitHub and set:
   - repo `canadiancode/Top-Tier-Websites`
   - branch `main`
   - root directory `<slug>`
   - build command `npm run build && node scripts/stage-deploy.mjs`
   - deploy command `npx wrangler deploy`
   - build watch path `<slug>/*` (replace the default `*`)
   - variable `NODE_VERSION=22`
   - reuse the existing build API token; ask me before creating a new token.

   Confirm by checking that the next push touching `<slug>/` creates a "Workers Builds: toptierwebsites-<slug>" check run on GitHub that ends in success.
10. **Final report to me:** a table with each site's live URL, Playwright result (live), signature interaction, and placeholders still to replace. Also list anything you couldn't finish.

## 6. Guardrails
- Ask me before any DNS change, before creating or editing API tokens, before changing GitHub app permissions, and before deleting anything.
- Never enter passwords or sign in for me.
- Don't change the `snow` site's design or code, except the root `robots.txt` and `llms.txt` additions in step 5.7.
- Media must be free for commercial use, and every source must be credited. No competitor content or branding anywhere.
