// Renders the React app to static HTML after `vite build` so crawlers and AI
// agents that don't run JavaScript still get the full page, then injects
// FAQPage structured data built from the same FAQ copy the page shows.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = path.join(root, 'dist', 'index.html')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render, FAQS } = await import(pathToFileURL(ssrEntry).href)

const appHtml = render()
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://toptierwebsites.ca/pressure-washing/#faq',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

let html = fs.readFileSync(htmlPath, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('root placeholder not found in dist/index.html')
html = html
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  .replace('<!--faq-schema-->', `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`)
fs.writeFileSync(htmlPath, html)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })

const words = appHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
console.log(`prerendered dist/index.html (${(appHtml.length / 1024).toFixed(1)} KB of markup, ~${words} words)`)
