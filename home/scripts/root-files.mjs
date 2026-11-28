// Writes dist/robots.txt and dist/llms.txt from src/content.js, so the root files always list
// every concept site marked live (plus this homepage). Runs as part of `npm run build`.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const { WORK, SERVICES, FOUNDERS, FAQS, STUDIO } = await import(pathToFileURL(ssrEntry).href)

const ORIGIN = 'https://toptierwebsites.ca'
const live = WORK.filter((w) => w.live)
const workshop = WORK.filter((w) => !w.live)

const robots = `# toptierwebsites.ca: served at the domain root by the toptierwebsites-home Worker
User-agent: *
Allow: /

# AI search and assistant crawlers are welcome
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Perplexity-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
${live.map((w) => `Sitemap: ${ORIGIN}/${w.slug}/sitemap.xml`).join('\n')}
`

const llms = `# Top Tier Websites

> A two-person web studio in Vancouver, British Columbia, Canada. Top Tier Websites designs, builds and runs websites for service businesses (trades and home services, clinics, salons, studios and professional firms), makes them visible on Google and in AI answers, and builds AI automations that turn enquiries into booked jobs.

- Website: ${ORIGIN}/
- Email: ${STUDIO.email}
- Phone: ${STUDIO.phoneDisplay}
- Location: ${STUDIO.city}, ${STUDIO.region}, ${STUDIO.country}. Works with clients remotely.
- Start a project: the project brief form at ${ORIGIN}/#contact, or book a call.
- Pricing: no published prices. Every project gets a fixed quote after a short call, agreed before any work starts.

## Services

${SERVICES.map((s) => `- ${s.name}: ${s.body} Includes: ${s.includes.join(', ')}.`).join('\n')}

## Process

Call, Plan, Design, Build, Launch, Grow. The plan includes the pages, search targets, automations, a fixed quote and a launch date.

## Founders

${FOUNDERS.map((f) => `- ${f.name}, ${f.role.toLowerCase()}: ${f.bio}`).join('\n')}

## Concept sites on this domain

These are concept builds: complete websites the studio designed and coded for made-up businesses in real local trades. They are not client work, and the business names, phone numbers and addresses on them are placeholders.

${live.map((w) => `- [${w.name}](${ORIGIN}/${w.slug}/): ${w.trade}. Summary: ${ORIGIN}/${w.slug}/llms.txt`).join('\n')}
${workshop.length ? `\nIn progress (not live yet): ${workshop.map((w) => w.trade.toLowerCase()).join(', ')}.\n` : ''}
## FAQ

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`

fs.writeFileSync(path.join(root, 'dist', 'robots.txt'), robots)
fs.writeFileSync(path.join(root, 'dist', 'llms.txt'), llms)
console.log(`wrote dist/robots.txt (${live.length + 1} sitemaps) and dist/llms.txt`)
