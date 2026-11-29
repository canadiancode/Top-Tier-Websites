# Top Tier Websites

Industry demo websites, one folder per site. Each folder is a self-contained project with its own `package.json`, tests, and Cloudflare deployment, served at `https://toptierwebsites.ca/<folder>/`.

| Folder | Industry | Live URL | Stack |
|---|---|---|---|
| [`home/`](home/) | The agency homepage (domain root) | https://toptierwebsites.ca/ | React + Vite, Framer Motion, prerendered |
| [`snow/`](snow/) | Commercial & strata snow removal (Metro Vancouver) | https://toptierwebsites.ca/snow/ | React + Vite, Framer Motion, prerendered |
| [`electrical/`](electrical/) | Electrician: residential, strata and commercial | https://toptierwebsites.ca/electrical/ | React + Vite, Framer Motion, prerendered |
| [`drywall/`](drywall/) | Drywall, taping and mudding, finishing | https://toptierwebsites.ca/drywall/ | React + Vite, Framer Motion, prerendered |
| [`excavation/`](excavation/) | Excavation and earthmoving | https://toptierwebsites.ca/excavation/ | React + Vite, Framer Motion, prerendered |
| [`tile/`](tile/) | Tile and stone setting | https://toptierwebsites.ca/tile/ | React + Vite, Framer Motion, prerendered |
| [`flooring/`](flooring/) | Flooring supply and install | https://toptierwebsites.ca/flooring/ | React + Vite, Framer Motion, prerendered |
| [`paving/`](paving/) | Asphalt and paving | https://toptierwebsites.ca/paving/ | React + Vite, Framer Motion, prerendered |
| [`landscaping/`](landscaping/) | Landscaping and landscape maintenance | https://toptierwebsites.ca/landscaping/ | React + Vite, Framer Motion, prerendered |
| [`pressure-washing/`](pressure-washing/) | Pressure washing and surface restoration | https://toptierwebsites.ca/pressure-washing/ | React + Vite, Framer Motion, prerendered |
| [`garage-doors/`](garage-doors/) | Commercial garage door and gate services | https://toptierwebsites.ca/garage-doors/ | React + Vite, Framer Motion, prerendered |
| [`roofing/`](roofing/) | Roofing and siding | https://toptierwebsites.ca/roofing/ | React + Vite, Framer Motion, prerendered |

`prompts/build-service-sites.md` is the master prompt that produced the ten industry sites above.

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
- The `home` Worker (`toptierwebsites-home`, routes `toptierwebsites.ca/*` and `www.toptierwebsites.ca/*`) owns the domain root: the homepage, `/robots.txt`, `/llms.txt`, `/sitemap.xml`, `/favicon.ico`, a 404 page for unknown paths, and the `http`/`www` → `https://toptierwebsites.ca` redirects. Each industry Worker's `/<slug>*` route is more specific, so it wins over `/*`.
- When a new industry site goes live, set `live: true` for it in `home/src/content.js` and run `node scripts/capture-work.mjs <slug>` in `home/`. The root `robots.txt` and `llms.txt` are generated from that list on every build.
