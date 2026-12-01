import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { articles } from './data/articles'

const appSource = readFileSync(new URL('./App.tsx', import.meta.url), 'utf8')
const catalogSource = readFileSync(new URL('./data/catalog.ts', import.meta.url), 'utf8')
const sectionSource = readFileSync(new URL('./pages/SectionPage.tsx', import.meta.url), 'utf8')

const toolIds = [...catalogSource.matchAll(/^\s+id: "([a-z-]+)",$/gm)].map(match => match[1])
  .filter(id => ['lesson', 'content', 'quiz', 'exercise', 'project', 'improve'].includes(id))

test('tool catalog exposes six distinct tools', () => {
  assert.deepEqual(toolIds, ['lesson', 'content', 'quiz', 'exercise', 'project', 'improve'])
})

test('each tool has a dedicated local template', () => {
  for (const id of toolIds) {
    assert.ok(sectionSource.includes(id + ": `"), `missing template for ${id}`)
  }
})

test('articles have unique slugs, categories and substantive bodies', () => {
  assert.equal(articles.length, 3)
  assert.equal(new Set(articles.map(article => article.slug)).size, articles.length)
  for (const article of articles) {
    assert.match(article.slug, /^[a-z-]+$/)
    assert.ok(article.title.length > 10)
    assert.ok(article.sections.length >= 3)
    for (const section of article.sections) {
      assert.ok(section.title.length > 3)
      assert.ok(section.text.length > 300, `${article.slug} / ${section.title}`)
    }
  }
})

test('product copy never claims a fabricated live integration', () => {
  const combined = appSource + catalogSource + sectionSource + articles.map(article => article.title + article.intro).join(' ')
  for (const claim of ['۹۸٪', '۳,۵۰۰', 'پرداخت موفق', 'ثبت‌نام شد']) {
    assert.ok(!combined.includes(claim), `unexpected claim: ${claim}`)
  }
  assert.ok(sectionSource.includes('به مدل AI متصل نیست'))
})

test('product is branded Menvio everywhere users can see it', async () => {
  const { readFileSync } = await import('node:fs')
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  assert.ok(html.includes('<title>Menvio'))
  assert.ok(html.includes('منویو'))
  const pages = ['App.tsx', 'pages/SectionPage.tsx', 'pages/WelcomePage.tsx', 'pages/AuthPage.tsx', 'pages/ArticlePage.tsx', 'data/catalog.ts']
  for (const page of pages) {
    const source = readFileSync(new URL(page, new URL('./', import.meta.url)), 'utf8')
    assert.ok(!source.includes('SmartTeacher'), `stale brand in ${page}`)
    assert.ok(!source.includes('SMART TEACHER'), `stale brand in ${page}`)
    assert.ok(!source.includes('اسمارت‌تیچر'), `stale brand in ${page}`)
  }
  assert.ok(appSource.includes('MENVIO ACADEMY'), 'course artwork must carry the Menvio wordmark')
})

test('in-page anchors never replace the hash route', async () => {
  const { readFileSync } = await import('node:fs')
  const files = ['App.tsx', 'pages/SectionPage.tsx', 'pages/WelcomePage.tsx', 'pages/ArticlePage.tsx']
  for (const file of files) {
    const source = readFileSync(new URL(file, new URL('./', import.meta.url)), 'utf8')
    const anchors = [...source.matchAll(/<a\b[^>]*href="#[^"]*"[^>]*>/g)].map(m => m[0])
    for (const anchor of anchors) {
      assert.ok(anchor.includes('onClick'), `anchor without scroll handler in ${file}: ${anchor.slice(0, 80)}`)
    }
  }
})

test('no package is installed without a consumer', async () => {
  const { readFileSync } = await import('node:fs')
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const deps = { ...pkg.dependencies, ...pkg.devDependencies }
  for (const unused of ['react-test-renderer', '@types/react-test-renderer']) {
    assert.equal(deps[unused], undefined, `${unused} is not used by any test`)
  }
})
