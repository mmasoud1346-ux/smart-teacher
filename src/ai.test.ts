import test from 'node:test'
import assert from 'node:assert/strict'
import { aiErrorMessage, isAbortError } from './ai'

const NETWORK_SENTENCE = 'ارتباط با سرویس هوش مصنوعی برقرار نشد؛ اتصال اینترنت را بررسی و دوباره تلاش کنید.'

test('raw browser network errors never reach the visitor', () => {
  for (const message of ['Failed to fetch', 'NetworkError when attempting to fetch resource.', 'Load failed', 'fetch failed']) {
    assert.equal(aiErrorMessage(new TypeError(message)), NETWORK_SENTENCE, message)
  }
  assert.equal(aiErrorMessage(new Error('')), NETWORK_SENTENCE)
})

test('a meaningful Persian message from the proxy is passed through', () => {
  const message = 'تعداد درخواست‌ها زیاد است؛ یک دقیقه بعد دوباره تلاش کنید.'
  assert.equal(aiErrorMessage(new Error(message)), message)
})

test('an aborted request is recognised and produces no error copy', () => {
  const abort = Object.assign(new Error('aborted'), { name: 'AbortError' })
  assert.equal(isAbortError(abort), true)
  assert.equal(isAbortError(new Error('boom')), false)
  assert.equal(aiErrorMessage(abort), '')
})
