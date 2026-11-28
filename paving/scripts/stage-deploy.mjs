// Copies dist/ to .deploy/paving/ so asset paths match the /paving/ URL prefix.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, '.deploy')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
fs.cpSync(path.join(root, 'dist'), path.join(out, 'paving'), { recursive: true })
fs.writeFileSync(
  path.join(out, '_headers'),
  [
    '/paving/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/paving/media/*',
    '  Cache-Control: public, max-age=2592000',
    '/paving/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
  ].join('\n'),
)
console.log('staged .deploy/paving/')
