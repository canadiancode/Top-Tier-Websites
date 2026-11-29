// Copies dist/ to .deploy/ for the root Worker. Unlike the industry sites, home is served at the
// domain root, so nothing is nested under a folder.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, '.deploy')
fs.rmSync(out, { recursive: true, force: true })
fs.cpSync(path.join(root, 'dist'), out, { recursive: true })
fs.writeFileSync(
  path.join(out, '_headers'),
  [
    // The page itself always revalidates, so a deploy shows up on the next visit.
    '/',
    '  Cache-Control: public, max-age=0, must-revalidate',
    '/index.html',
    '  Cache-Control: public, max-age=0, must-revalidate',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/media/*',
    '  Cache-Control: public, max-age=2592000',
    '/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
    '',
  ].join('\n'),
)
console.log('staged .deploy/')
