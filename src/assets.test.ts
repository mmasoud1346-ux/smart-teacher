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
  for (const file of ['arsha-poster.png', 'course-ai.jpg', 'course-content.jpg', 'course-growth.jpg', 'learning-book.png']) {
    assert.ok(existsSync(new URL(`../public/images/${file}`, import.meta.url)), file)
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
