/**
 * Turn the single-page build into a set of real pages.
 *
 * Vite produces one index.html plus a bundle. On GitHub Pages there are no
 * server rewrites, so every deep link used to resolve through a hash route:
 * one indexable URL for the whole product. This step renders each documented
 * route to HTML with the same components the app uses, writes it to
 * `dist/<path>/index.html`, and gives it its own title, description, canonical
 * and structured data. A crawler — including an answer engine that does not
 * run JavaScript — now reads the real page at the real URL.
 *
 * The client bundle still boots and takes over; React replaces the static
 * markup with the identical tree.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { RouterProvider, createMemoryRouter } from 'react-router'
import type { RouteMeta } from '../src/app/route-meta'

const base = (process.env.BASE_PATH ?? '/smart-teacher/').replace(/\/?$/, '/')
// The data layer resolves image URLs through `assetUrl` at module load, so the
// base has to exist before those modules are evaluated. ES imports are hoisted
// above this line, which is why the routes are imported dynamically below.
process.env.BASE_PATH = base

const { routes } = await import('../src/app/routes')
const { allRoutes, publicRoutes, rootRoute } = await import('../src/app/route-meta')
const origin = (process.env.SITE_ORIGIN ?? 'https://mmasoud1346-ux.github.io').replace(/\/$/, '')
const siteUrl = `${origin}${base}`
const dist = new URL('../dist/', import.meta.url)

// The workspace reads a session and scrolls on mount; neither exists in Node.
const store = new Map<string, string>()
Object.assign(globalThis, {
  localStorage: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key),
    clear: () => store.clear(),
    key: () => null,
    length: 0,
  },
  window: Object.assign(new EventTarget(), { scrollTo: () => {} }),
})

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function render(meta: RouteMeta) {
  // The memory router applies the basename to the entry it is given, so the
  // initial URL has to carry it too.
  const prefix = base.replace(/\/$/, '')
  const router = createMemoryRouter(routes, {
    initialEntries: [meta.path ? `${prefix}/${meta.path}` : `${prefix}/`],
    basename: prefix || '/',
  })
  return renderToString(createElement(RouterProvider, { router }))
}

/**
 * GitHub Pages answers `/about` with a 301 to `/about/`, so the canonical and
 * sitemap entries must name the address that actually serves the page.
 */
function absolute(path: string) {
  return path ? `${siteUrl}${path}/` : siteUrl
}

/** Site-wide nodes that every page carries. */
const siteGraph = [
  {
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: 'Menvio',
    alternateName: 'منویو',
    url: siteUrl,
    logo: `${siteUrl}favicon.svg`,
  },
  {
    '@type': 'WebSite',
    '@id': `${siteUrl}#website`,
    name: 'Menvio',
    url: siteUrl,
    inLanguage: 'fa-IR',
    publisher: { '@id': `${siteUrl}#organization` },
  },
  {
    '@type': 'SoftwareApplication',
    name: 'Menvio',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    inLanguage: 'fa-IR',
    url: siteUrl,
    description:
      'دستیار هوشمند طراحی و تولید محتوای آموزشی؛ شش ابزار طرح درس، تولید محتوا، آزمون، تمرین، پروژه و بازبینی در یک فضای کار فارسی.',
    featureList: [
      'طراح درس هوشمند',
      'تولید محتوای آموزشی',
      'سازنده آزمون',
      'طراحی تمرین و تکلیف',
      'طراح پروژه آموزشی',
      'بازبینی محتوای درسی',
    ],
  },
]

/** The FAQ block is only true on the page that shows those questions. */
const faqGraph = {
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'منویو چیست؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'منویو یک فضای کار فارسی برای مدرسان است: شش ابزار برای طراحی درس، تولید محتوا، آزمون، تمرین، پروژه و بازبینی، به‌همراه یک کتابخانه برای نگه‌داری خروجی‌ها.',
      },
    },
    {
      '@type': 'Question',
      name: 'منویو برای چه کسانی مناسب است؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'معلمان و دبیران، مدرسان و مربیان، مدرسان دوره‌های آنلاین، سازندگان محتوای آموزشی و مدیران مجموعه‌های آموزشی که می‌خواهند آماده‌سازی را منظم‌تر کنند.',
      },
    },
    {
      '@type': 'Question',
      name: 'چه ابزارهایی ارائه می‌دهد؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'شش ابزار: طراح درس هوشمند، تولید محتوای آموزشی، سازنده آزمون، طراحی تمرین و تکلیف، طراح پروژه آموزشی و بازبینی محتوای درسی. هر شش ابزار در صفحهٔ ابزارها فهرست شده‌اند.',
      },
    },
    {
      '@type': 'Question',
      name: 'چگونه می‌توانم استفاده کنم؟',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'بدون ثبت‌نام وارد فضای کار شوید، یک ابزار انتخاب کنید، موضوع و تنظیمات را بنویسید و خروجی را ویرایش و دانلود کنید. در نسخهٔ فعلی حساب واقعی و پرداخت فعال نیست.',
      },
    },
  ],
}

function head(meta: RouteMeta) {
  const title = meta.title.includes('Menvio') ? meta.title : `${meta.title} | Menvio`
  const description = meta.description ?? ''
  // /welcome is a compatibility alias for the root, so both name the root as
  // the canonical address instead of competing with each other.
  const canonical = meta.path === 'welcome' ? siteUrl : absolute(meta.path)
  const robots = meta.noindex ? 'noindex, nofollow' : 'index, follow'
  const graph = [
    ...siteGraph,
    ...(meta.path === '' || meta.path === 'welcome' ? [faqGraph] : []),
    ...(meta.jsonLd ?? []),
  ]
  return {
    title,
    description,
    canonical,
    robots,
    jsonLd: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2),
  }
}

function pageHtml(template: string, meta: RouteMeta, body: string) {
  const { title, description, canonical, robots, jsonLd } = head(meta)
  let html = template

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  )
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`,
  )
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonical}" />`,
  )
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  )
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  )
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  )
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  )
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${jsonLd}\n    </script>`,
  )
  // The template has no robots tag; each page states its own.
  if (html.includes('name="robots"')) {
    html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robots}" />`)
  } else {
    html = html.replace('</head>', `    <meta name="robots" content="${robots}" />\n  </head>`)
  }
  return html.replace('<!--app-html-->', body)
}

async function writePage(meta: RouteMeta, template: string) {
  const body = render(meta)
  const html = pageHtml(template, meta, body)
  const file = meta.path ? join(dist.pathname, meta.path, 'index.html') : join(dist.pathname, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  return file
}

function sitemap() {
  const urls = [rootRoute, ...publicRoutes.filter((meta) => meta.path !== 'welcome')].map((meta) => {
    const priority = meta.path === '' || meta.path === 'welcome' ? '1.0' : '0.7'
    return `  <url>\n    <loc>${absolute(meta.path)}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

/**
 * llms.txt: a short, human-written map of the site for answer engines. It
 * describes only what the product actually does.
 */
function llmsTxt() {
  return `# Menvio

> منویو یک فضای کار فارسی برای مدرسان است: شش ابزار برای طراحی درس، تولید محتوای آموزشی، آزمون، تمرین، پروژه و بازبینی، به‌همراه یک کتابخانه برای نگه‌داری خروجی‌ها. در نسخهٔ فعلی ابزارها با الگوی محلی کار می‌کنند؛ حساب کاربری، پرداخت و اتصال مدل فعال نیست.

## صفحات اصلی
- [معرفی محصول](${siteUrl}welcome): شش ابزار، مخاطبان و پاسخ پرسش‌های رایج
- [ابزارهای هوشمند](${siteUrl}tools): فهرست شش ابزار و کاربرد هرکدام
- [مسیرهای یادگیری](${siteUrl}courses): مسیرهای پیشنهادی برای مدرسان
- [مجله](${siteUrl}blog): راهنماها و مقاله‌های تحریریه
- [مرکز راهنما](${siteUrl}help): پاسخ‌های عملی شروع و نگه‌داری خروجی
- [دربارهٔ منویو](${siteUrl}about): وضعیت واقعی محصول و مرزهای آن

## ابزارها
${['lesson', 'content', 'quiz', 'exercise', 'project', 'improve']
  .map((id) => `- ${siteUrl}tools/${id}`)
  .join('\n')}

## یادداشت
هیچ ادعای رتبه، تعداد کاربر یا نظر مشتری در این سایت وجود ندارد. صفحات حریم خصوصی و شرایط استفاده، وضعیت پیش‌نمایش را صریح توضیح می‌دهند.
`
}

async function main() {
  const template = await readFile(new URL('index.html', dist), 'utf8')
  if (!template.includes('<!--app-html-->')) {
    throw new Error('dist/index.html is missing the <!--app-html--> placeholder')
  }

  const written: string[] = []
  for (const meta of [rootRoute, ...allRoutes]) {
    written.push(await writePage(meta, template))
  }

  // Unknown paths on GitHub Pages are served this file. It boots the same app
  // at the requested URL, so the router renders the real 404 page.
  const fallback = template
    .replace(/<title>[\s\S]*?<\/title>/, '<title>صفحه پیدا نشد | Menvio</title>')
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      '<meta name="description" content="این نشانی وجود ندارد یا جابه‌جا شده است." />',
    )
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, nofollow" />')
  await writeFile(join(dist.pathname, '404.html'), fallback)

  await writeFile(join(dist.pathname, 'sitemap.xml'), sitemap())
  await writeFile(join(dist.pathname, 'llms.txt'), llmsTxt())

  // The old single-file sitemap and redirect fallback would contradict these.
  for (const stale of ['sitemap.xml.map']) await rm(join(dist.pathname, stale), { force: true })

  console.log(`prerendered ${written.length} pages under ${base}`)
  console.log(`sitemap: ${publicRoutes.length} public URLs, llms.txt written`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
