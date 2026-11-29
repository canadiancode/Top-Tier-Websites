// Copies dist/ to .deploy/excavation/ so asset paths match the /excavation/ URL prefix.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, '.deploy')
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
fs.cpSync(path.join(root, 'dist'), path.join(out, 'excavation'), { recursive: true })
fs.writeFileSync(
  path.join(out, '_headers'),
  [
    '/excavation/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/excavation/media/*',
    '  Cache-Control: public, max-age=2592000',
    '/excavation/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
  ].join('\n'),
)
console.log('staged .deploy/excavation/')
