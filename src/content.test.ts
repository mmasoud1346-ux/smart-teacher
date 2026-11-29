import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { articles } from './data/articles'

const appSource = readFileSync(new URL('./App.tsx', import.meta.url), 'utf8')
const sectionSource = readFileSync(new URL('./pages/SectionPage.tsx', import.meta.url), 'utf8')

const toolIds = [...appSource.matchAll(/^\s+id: "([a-z-]+)",$/gm)].map(match => match[1])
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
  const combined = appSource + sectionSource + articles.map(article => article.title + article.intro).join(' ')
  for (const claim of ['۹۸٪', '۳,۵۰۰', 'پرداخت موفق', 'ثبت‌نام شد']) {
    assert.ok(!combined.includes(claim), `unexpected claim: ${claim}`)
  }
  assert.ok(sectionSource.includes('به مدل AI متصل نیست'))
})
