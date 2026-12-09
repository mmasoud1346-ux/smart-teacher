import test from 'node:test'
import assert from 'node:assert/strict'
import {
  collectErrors,
  hasErrors,
  validateEmail,
  validateName,
  validateObjective,
  validatePassword,
  validateTopic,
} from './lib/validation'

test('the topic field rejects empty and too-short input in Persian', () => {
  assert.equal(validateTopic('   '), 'موضوع آموزشی را وارد کنید.')
  assert.equal(validateTopic('آب'), 'موضوع باید حداقل ۳ نویسه باشد.')
  assert.equal(validateTopic('چرخه آب'), '')
})

test('the objective field is optional but capped', () => {
  assert.equal(validateObjective(''), '')
  assert.equal(validateObjective('x'.repeat(501)).includes('۵۰۰'), true)
})

test('email validation catches the common mistakes', () => {
  assert.equal(validateEmail(''), 'ایمیل را وارد کنید.')
  for (const bad of ['ali', 'ali@', 'ali@example', 'ali @example.com', 'ali@example.c']) {
    assert.ok(validateEmail(bad), bad)
  }
  assert.equal(validateEmail('ali@example.com'), '')
  assert.equal(validateEmail('  ali@example.com  '), '')
})

test('password and name enforce a minimum length', () => {
  assert.equal(validatePassword(''), 'رمز عبور را وارد کنید.')
  assert.equal(validatePassword('1234567'), 'رمز عبور باید حداقل ۸ نویسه باشد.')
  assert.equal(validatePassword('12345678'), '')
  assert.equal(validateName(' '), 'نام و نام خانوادگی را وارد کنید.')
  assert.equal(validateName('م'), 'نام باید حداقل ۲ نویسه باشد.')
  assert.equal(validateName('مریم'), '')
})

test('collectErrors keeps only failing fields', () => {
  const errors = collectErrors({ topic: '', email: 'bad', name: '' })
  assert.deepEqual(errors, { email: 'bad' })
  assert.equal(hasErrors(errors), true)
  assert.equal(hasErrors({}), false)
})
