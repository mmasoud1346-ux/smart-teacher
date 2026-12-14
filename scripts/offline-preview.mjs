/**
 * Build a preview that opens straight from the filesystem.
 *
 * The published site depends on /smart-teacher/ absolute paths and a module
 * bundle. For a reviewer whose network cannot reach github.io, this copy
 * inlines the stylesheet, rewrites every URL to a relative one, and drops the
 * script tags — the prerendered HTML already contains the full page.
 */
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? 'dist')
const out = resolve(process.argv[3] ?? 'outputs/preview')
const base = '/smart-teacher/'

await rm(out, { recursive: true, force: true })
await cp(root, out, { recursive: true })

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) await walk(path)
    else if (entry.name.endsWith('.html')) await rewrite(path)
  }
}

function relLink(fromFile, target) {
  const clean = target.replace(/^\/+|\/+$/g, '')
  const dest = clean ? join(out, clean, 'index.html') : join(out, 'index.html')
  let rel = relative(dirname(fromFile), dest).split('\\').join('/')
  if (!rel.startsWith('.')) rel = `./${rel}`
  return rel
}

function relAsset(fromFile, target) {
  const dest = join(out, target)
  let rel = relative(dirname(fromFile), dest).split('\\').join('/')
  if (!rel.startsWith('.')) rel = `./${rel}`
  return rel
}

async function rewrite(file) {
  let html = await readFile(file, 'utf8')
  const cssFiles = [...html.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1])
  let css = ''
  for (const href of cssFiles) {
    const path = join(out, href.replace(base, ''))
    css += await readFile(path, 'utf8')
  }
  html = html.replace(/<link rel="stylesheet"[^>]*>/g, '')
  html = html.replace('</head>', `<style>${css}</style></head>`)
  // Preloads and module scripts are meaningless without a server.
  html = html.replace(/<link rel="preload"[^>]*>/g, '')
  html = html.replace(/<script type="module"[^>]*><\/script>/g, '')

  // Inlined CSS resolves its font URLs against the document, not the stylesheet,
  // so every depth needs its own relative prefix.
  const fontPrefix = relative(dirname(file), join(out, 'fonts')).split('\\').join('/')
  html = html.replace(/url\(\/smart-teacher\/fonts\//g, `url(${fontPrefix}/`)
  html = html.replace(/url\(fonts\//g, `url(${fontPrefix}/`)
  html = html.replace(/(href|src|srcSet|srcset)="\/smart-teacher\/([^"#?]*)([^"]*)"/g, (_, attr, path, rest) => {
    if (rest.startsWith('#')) return `${attr}="${relLink(file, path)}${rest}"`
    const isPage = path === '' || path.endsWith('/') || !/\.[a-z0-9]+$/i.test(path)
    return `${attr}="${isPage ? relLink(file, path) : relAsset(file, path)}${rest}"`
  })
  html = html.replace(/(href|src|srcSet|srcset)="\/smart-teacher"/g, (_, attr) => `${attr}="${relLink(file, '')}"`)
  await writeFile(file, html)
}

await walk(out)
console.log('offline preview written to', relative(process.cwd(), out))
