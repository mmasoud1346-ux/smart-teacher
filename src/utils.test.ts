import test from 'node:test'
import assert from 'node:assert/strict'
import { matchesQuery, normalizeFa, safeFilename, uid } from './utils'

test('search normalization unifies Arabic letters and joiners', () => {
  assert.equal(normalizeFa('عربي'), normalizeFa('عربی'))
  assert.equal(normalizeFa('كيفيت'), normalizeFa('کیفیت'))
  assert.equal(normalizeFa('طرح‌درس'), normalizeFa('طرح درس'))
  assert.equal(normalizeFa('  Lesson  Plan  '), 'lesson plan')
})

test('matchesQuery finds Persian text typed with an Arabic keyboard', () => {
  assert.ok(matchesQuery('طراح درس هوشمند', 'هوشمند'))
  assert.ok(matchesQuery('آینده آموزش', 'آينده'))
  assert.ok(matchesQuery('درس هوشمند', 'درس  هوشمند'))
  assert.equal(matchesQuery('طراح درس', 'آزمون'), false)
})

test('safeFilename strips characters that break Windows and macOS', () => {
  assert.equal(safeFilename('درس/آزمون: فصل ۳'), 'درس آزمون فصل ۳')
  assert.equal(safeFilename('a\\b*c?"d<e>f|g'), 'a b c d e f g')
  assert.equal(safeFilename('   '), 'menvio')
  assert.equal(safeFilename('..hidden'), 'hidden')
  assert.ok(safeFilename('x'.repeat(200)).length <= 80)
})

test('uid returns a unique non-empty identifier without randomUUID', () => {
  const realCrypto = globalThis.crypto
  Object.defineProperty(globalThis, 'crypto', { value: undefined, configurable: true })
  try {
    const first = uid()
    const second = uid()
    assert.ok(first.length > 5)
    assert.notEqual(first, second)
  } finally {
    Object.defineProperty(globalThis, 'crypto', { value: realCrypto, configurable: true })
  }
})
