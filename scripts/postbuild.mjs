/**
 * GitHub Pages copies public/ verbatim, so the 404 fallback cannot read the
 * Vite base at runtime. This step writes the resolved base into the copied
 * dist/404.html so a renamed repository or a custom domain keeps working
 * instead of redirecting to a hard-coded /smart-teacher/ path.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const base = process.env.BASE_PATH ?? '/smart-teacher/'
const normalized = base.endsWith('/') ? base : `${base}/`
const file = new URL('../dist/404.html', import.meta.url)

const html = readFileSync(file, 'utf8')
if (!html.includes('__BASE__')) {
  console.log('404.html: base placeholder already resolved')
  process.exit(0)
}
writeFileSync(file, html.replaceAll('__BASE__', normalized))
console.log(`404.html: mapped unknown paths under ${normalized}`)
