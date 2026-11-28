# Top Tier Websites

Industry demo websites, one folder per site. Each folder is a self-contained project with its own `package.json`, tests, and Cloudflare deployment, served at `https://toptierwebsites.ca/<folder>/`.

| Folder | Industry | Live URL | Stack |
|---|---|---|---|
| [`snow/`](snow/) | Commercial & strata snow removal (Metro Vancouver) | https://toptierwebsites.ca/snow/ | React + Vite, Framer Motion, prerendered |

## Working on a site

```bash
cd snow
npm install
npm run dev              # local dev server
npm run test:browsers    # Playwright: Chromium, Firefox, WebKit × desktop, tablet, mobile
npm run deploy           # build, prerender, deploy to Cloudflare
npm run test:live        # same tests against the live URL
```

## Deploys

Each site's Cloudflare Worker is connected to this repo through Workers Builds. A push to `main` rebuilds and deploys only the sites whose folders changed: each Worker has its own root directory and build watch path, e.g. `snow/*`.

## Adding a new industry site

1. Create a folder named for the URL path, e.g. `electrical/` for `toptierwebsites.ca/electrical/`.
2. Set Vite's `base` to `/<folder>/` and stage the build under `.deploy/<folder>/`. Copy `snow/scripts/stage-deploy.mjs` and update the folder name.
3. Give it its own Worker in `wrangler.jsonc`, e.g. `toptierwebsites-electrical`, with the route `toptierwebsites.ca/<folder>*`. Run `npm run deploy` once, then connect the Worker to this repo in the Cloudflare dashboard (Settings → Builds). Use root directory `<folder>`, build command `npm run build && node scripts/stage-deploy.mjs`, deploy command `npx wrangler deploy`, watch path `<folder>/*`, and variable `NODE_VERSION=22`.
4. Add it to the table above.

## Domain notes

- `toptierwebsites.ca` is on Cloudflare with two proxied placeholder records (`AAAA @` and `AAAA www` → `100::`). These are what let path-based Worker routes receive traffic.
- The `snow` Worker also handles the domain root for now. It redirects `/` to `/snow/`, sends `http` and `www` to `https://toptierwebsites.ca`, and serves `/robots.txt`, `/llms.txt` and `/favicon.ico`. When a real homepage exists, move those responsibilities to it (see `snow/worker/index.js`).
