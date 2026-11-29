// Copies dist/ to .deploy/pressure-washing/ so asset paths match the /pressure-washing/ URL prefix.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SLUG = 'pressure-washing'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, '.deploy')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
fs.cpSync(path.join(root, 'dist'), path.join(out, SLUG), { recursive: true })
fs.writeFileSync(
  path.join(out, '_headers'),
  [
    `/${SLUG}/assets/*`,
    '  Cache-Control: public, max-age=31536000, immutable',
    `/${SLUG}/media/*`,
    '  Cache-Control: public, max-age=2592000',
    `/${SLUG}/*`,
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
  ].join('\n'),
)
console.log(`staged .deploy/${SLUG}/`)
