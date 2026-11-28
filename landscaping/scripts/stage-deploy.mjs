// Copies dist/ to .deploy/landscaping/ so asset paths match the /landscaping/ URL prefix.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, '.deploy')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
fs.cpSync(path.join(root, 'dist'), path.join(out, 'landscaping'), { recursive: true })
fs.writeFileSync(
  path.join(out, '_headers'),
  [
    '/landscaping/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/landscaping/media/*',
    '  Cache-Control: public, max-age=2592000',
    '/landscaping/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
  ].join('\n'),
)
console.log('staged .deploy/landscaping/')
