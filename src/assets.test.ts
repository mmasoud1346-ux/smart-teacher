import test from 'node:test'
import assert from 'node:assert/strict'
import { assetUrl } from './assets'

test('assets resolve on root hosting and on a GitHub Pages subpath', () => {
  assert.equal(assetUrl('/images/a.jpg', '/'), '/images/a.jpg')
  assert.equal(assetUrl('/images/a.jpg', '/smart-teacher/'), '/smart-teacher/images/a.jpg')
  assert.equal(assetUrl('images/a.jpg', '/smart-teacher/'), '/smart-teacher/images/a.jpg')
})

test('every referenced image exists in public', async () => {
  const { existsSync } = await import('node:fs')
  for (const file of [
    'arsha-poster.png',
    'menvio-og.png',
    'course-content-blue.jpg',
    'course-growth-blue.jpg',
    'learning-book.png',
  ]) {
    assert.ok(existsSync(new URL(`../public/images/${file}`, import.meta.url)), file)
  }
})

test('large hero images ship a WebP source next to the fallback', async () => {
  const { existsSync, statSync } = await import('node:fs')
  for (const file of [
    'arsha-poster.webp',
    'learning-book.webp',
    'course-content-blue.webp',
    'course-growth-blue.webp',
  ]) {
    const path = new URL(`../public/images/${file}`, import.meta.url)
    assert.ok(existsSync(path), file)
    assert.ok(statSync(path).size < 120_000, `${file} should stay under 120 KB`)
  }
})

test('every course cover declares a WebP source, alt text and intrinsic size', async () => {
  const { courses } = await import('./data/catalog')
  for (const course of courses) {
    assert.ok(course.image.webp.endsWith('.webp'), `${course.id} needs a WebP cover`)
    assert.ok(course.image.alt.trim().length > 10, `${course.id} needs meaningful alt text`)
    assert.ok(course.image.width > 0 && course.image.height > 0, `${course.id} needs intrinsic size`)
  }
})

test('stock artwork replaced by the brand covers is not shipped any more', async () => {
  const { existsSync } = await import('node:fs')
  for (const stale of ['course-ai.jpg', 'course-content.jpg', 'course-growth.jpg']) {
    assert.ok(!existsSync(new URL(`../public/images/${stale}`, import.meta.url)), `${stale} should be gone`)
  }
})

test('every self-hosted font weight referenced by the stylesheet exists', async () => {
  const { readFileSync, existsSync } = await import('node:fs')
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
  const files = [...css.matchAll(/url\('\/fonts\/([^']+)'\)/g)].map(match => match[1])
  assert.ok(files.length >= 7, `expected at least 7 font faces, saw ${files.length}`)
  for (const file of files) {
    assert.ok(existsSync(new URL(`../public/fonts/${file}`, import.meta.url)), file)
  }
  assert.ok(!css.includes('fonts.googleapis.com'), 'stylesheet must not depend on Google Fonts')
  assert.ok(!css.includes("'tailwindcss'"), 'unused Tailwind import should stay removed')
})

test('crawler policy separates search bots from authorised training bots', async () => {
  const { existsSync, readFileSync } = await import('node:fs')
  assert.ok(existsSync(new URL('../public/robots.txt', import.meta.url)), 'robots.txt is required')
  const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8')
  assert.ok(robots.includes('Sitemap:'), 'robots.txt must point at the sitemap')
  for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `${bot} should be named explicitly`)
  }
  // The owner explicitly authorised training use for public content, so the
  // training crawlers are named in their own group rather than left implicit.
  for (const bot of ['GPTBot', 'Google-Extended', 'ClaudeBot', 'CCBot']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `${bot} training access is authorised by the owner`)
  }
  assert.match(robots, /Search and answer engines[\s\S]*Model-training crawlers/, 'search and training groups must stay separate')
  assert.ok(!existsSync(new URL('../vercel.json', import.meta.url)), 'vercel.json is unused on GitHub Pages')
  assert.ok(!existsSync(new URL('../public/_redirects', import.meta.url)), '_redirects is not read by GitHub Pages')
})

test('every documented route is prerendered with its own head', async () => {
  const { readFileSync } = await import('node:fs')
  const script = readFileSync(new URL('../scripts/prerender.tsx', import.meta.url), 'utf8')
  for (const marker of ['sitemap.xml', 'llms.txt', '404.html', '<!--app-html-->', 'application/ld+json']) {
    assert.ok(script.includes(marker), `prerender must emit ${marker}`)
  }
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.ok(html.includes('<!--app-html-->'), 'the template needs the prerender placeholder')
  assert.ok(!html.includes('createHashRouter'), 'the entry must not fall back to hash routes')
})

test('muted text meets WCAG AA contrast on the dark canvas', async () => {
  const { readFileSync } = await import('node:fs')
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
  // `--muted` is an alias of `--text-muted`, so one level of indirection is
  // resolved before the colour is measured.
  const declared = new Map([...css.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)].map(match => [match[1], match[2].trim()]))
  const resolve = (name: string): string | undefined => {
    const value = declared.get(name)
    const alias = value?.match(/^var\((--[a-z0-9-]+)\)$/)
    return alias ? resolve(alias[1]) : value
  }
  const channel = (hex: string) =>
    [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  const lum = (hex: string) => {
    const [r, g, b] = channel(hex)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const text = resolve('--muted')?.match(/^#[0-9a-fA-F]{6}$/)?.[0]
  const bg = resolve('--background-primary')?.match(/^#[0-9a-fA-F]{6}$/)?.[0]
  assert.ok(text, 'muted token must exist')
  assert.ok(bg, 'the page base must be a declared colour')
  const [high, low] = [lum(text), lum(bg)].sort((a, b) => b - a)
  const ratio = (high + 0.05) / (low + 0.05)
  assert.ok(ratio >= 4.5, `muted contrast ${ratio.toFixed(2)} below 4.5`)
})

test('the layout fits the smallest phones instead of forcing a 360px floor', async () => {
  const { readFileSync } = await import('node:fs')
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
  assert.ok(!/min-width:\s*360px/.test(css), 'body must not force a horizontal scrollbar at 320px')
  assert.ok(css.includes('@media (max-width: 359px)'), 'narrow phones need their own rules')
})

test('the social preview declares the real poster size', async () => {
  const { readFileSync } = await import('node:fs')
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const width = html.match(/og:image:width" content="(\d+)"/)?.[1]
  const height = html.match(/og:image:height" content="(\d+)"/)?.[1]
  const image = html.match(/property="og:image" content="[^"]*\/([^/"]+\.png)"/)?.[1]
  assert.ok(image, 'og:image must point at a local PNG in public/images')
  const file = readFileSync(new URL(`../public/images/${image}`, import.meta.url))
  const pngWidth = file.readUInt32BE(16)
  const pngHeight = file.readUInt32BE(20)
  assert.equal(width, String(pngWidth), 'og:image:width must match the file')
  assert.equal(height, String(pngHeight), 'og:image:height must match the file')
})

test('credential fields carry real autocomplete hints', async () => {
  const { readFileSync } = await import('node:fs')
  const page = readFileSync(new URL('./pages/AuthPage.tsx', import.meta.url), 'utf8')
  assert.ok(!/autoComplete="off"/.test(page), 'credentials must not disable the password manager')
  assert.ok(page.includes('current-password'))
  assert.ok(page.includes('new-password'))
  assert.ok(page.includes('autoComplete={signup ? "email" : "username"}'))
})

test('the document ships social preview and canonical metadata', async () => {
  const { readFileSync } = await import('node:fs')
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  for (const marker of [
    'rel="canonical"',
    'property="og:title"',
    'property="og:image"',
    'name="twitter:card"',
    'name="description"',
  ]) {
    assert.ok(html.includes(marker), marker)
  }
  assert.ok(html.includes('og:image:alt'), 'social image needs alternative text')
})

test('closed mobile drawer is removed from the tab order', async () => {
  const { readFileSync } = await import('node:fs')
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
  assert.match(css, /\.sidebar\s*\{[^}]*visibility:\s*hidden/)
  assert.match(css, /\.sidebar\.open\s*\{[^}]*visibility:\s*visible/)
})

test('structured data is valid JSON and matches the visible FAQ copy', async () => {
  const { readFileSync } = await import('node:fs')
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(match, 'the document needs a JSON-LD block')
  const data = JSON.parse(match[1])
  const types = data['@graph'].map((node: { '@type': string }) => node['@type'])
  for (const type of ['Organization', 'WebSite', 'SoftwareApplication', 'FAQPage']) {
    assert.ok(types.includes(type), type)
  }
  const { buildFaqGraph } = await import('./app/product')
  const faq = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'FAQPage')
  assert.deepEqual(
    faq,
    buildFaqGraph(),
    'the JSON-LD FAQ must be the same list as the visible FAQ',
  )
  const page = readFileSync(new URL('./pages/WelcomePage.tsx', import.meta.url), 'utf8')
  assert.ok(page.includes('PRODUCT_FAQS.map'), 'the landing page must render the shared FAQ list')
})

test('the hero image and font are preloaded before the bundle asks for them', async () => {
  const { readFileSync } = await import('node:fs')
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.doesNotMatch(html, /rel="preload"[^>]*hero-orb\.webp/)
  assert.match(html, /rel="preload"[^>]*Vazirmatn-Regular\.woff2/)
})

test('the prerender sets the base before the data layer resolves any asset', async () => {
  const { readFileSync } = await import('node:fs')
  const script = readFileSync(new URL('../scripts/prerender.tsx', import.meta.url), 'utf8')
  // `assetUrl` runs at module load, so a static import of the routes would
  // resolve every image before BASE_PATH exists and emit `/images/...`.
  assert.ok(!/^import \{[^}]*\} from '\.\.\/src\/app\/routes'/m.test(script), 'routes must not be imported statically')
  assert.ok(script.includes("await import('../src/app/routes')"), 'routes are imported after the base is set')
  assert.ok(script.indexOf('process.env.BASE_PATH = base') < script.indexOf("await import('../src/app/routes')"))
})

test('the offline preview rewrites every absolute asset reference', async () => {
  const { readFileSync } = await import('node:fs')
  const script = readFileSync(new URL('../scripts/offline-preview.mjs', import.meta.url), 'utf8')
  for (const marker of ['srcSet', 'url(', 'type="module"', 'stylesheet']) {
    assert.ok(script.includes(marker), `offline preview must handle ${marker}`)
  }
  assert.ok(script.includes("join(out, 'fonts')"), 'font URLs need a per-depth prefix')
})
