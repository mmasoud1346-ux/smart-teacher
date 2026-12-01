import test from 'node:test'
import assert from 'node:assert/strict'
import { buildSearchIndex, searchIndex } from './search'
import { articles } from './data/articles'
import { courses, tools } from './data/catalog'

const index = buildSearchIndex()

test('search index covers tools, courses, articles and static pages', () => {
  assert.ok(index.length >= tools.length + courses.length + articles.length + 10)
  for (const tool of tools) {
    assert.ok(index.some(entry => entry.path === `/tools/${tool.id}`), tool.id)
  }
  for (const course of courses) {
    assert.ok(index.some(entry => entry.path === `/courses/${course.id}`), course.id)
  }
})

test('a published article can be found by its title', () => {
  const article = articles[0]
  const results = searchIndex(index, article.title)
  assert.ok(results.some(entry => entry.path === `/blog/${article.slug}`))
})

test('a saved draft from this session appears in results', () => {
  const saved = [{ id: 's1', title: 'طرح درس کسرها', type: 'طرح درس' }]
  const results = searchIndex(buildSearchIndex(saved), 'کسرها')
  assert.equal(results.length, 1)
  assert.equal(results[0].path, '/resources')
})

test('an empty query returns the whole index and a miss returns nothing', () => {
  assert.equal(searchIndex(index, '   ').length, index.length)
  assert.equal(searchIndex(index, 'zzz-بدون-نتیجه-zzz').length, 0)
})
