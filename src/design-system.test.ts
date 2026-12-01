import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
const rootStart = css.indexOf(':root {')
const rootEnd = css.indexOf('\n}\n', rootStart) + 3
const rootBlock = css.slice(rootStart, rootEnd)
const declared = new Map([...rootBlock.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)].map(match => [match[1], match[2].trim()]))
const used = new Set([...css.matchAll(/var\((--[a-z0-9-]+)/g)].map(match => match[1]))

function resolveHex(name: string): string {
  const value = declared.get(name)
  assert.ok(value, `${name} must be declared in :root`)
  const alias = value.match(/^var\((--[a-z0-9-]+)\)$/)
  return alias ? resolveHex(alias[1]) : value.toLowerCase()
}

function rgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '')
  return [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255) as [number, number, number]
}

function luminance(hex: string): number {
  const channel = (value: number) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  const [r, g, b] = rgb(hex).map(channel)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

function hueAndSaturation(hex: string): { hue: number; saturation: number; lightness: number } {
  const [r, g, b] = rgb(hex)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const lightness = (max + min) / 2
  const delta = max - min
  if (delta === 0) return { hue: 0, saturation: 0, lightness }
  const saturation = delta / (1 - Math.abs(2 * lightness - 1))
  let hue: number
  if (max === r) hue = 60 * (((g - b) / delta) % 6)
  else if (max === g) hue = 60 * ((b - r) / delta + 2)
  else hue = 60 * ((r - g) / delta + 4)
  return { hue: (hue + 360) % 360, saturation, lightness }
}

test('the approved Menvio palette is the only brand palette', () => {
  assert.equal(resolveHex('--canvas'), '#f5f7fa', 'light white background')
  assert.equal(resolveHex('--navy'), '#101b35', 'deep navy sections')
  assert.equal(resolveHex('--brand'), '#087bff', 'electric blue brand colour')
  assert.equal(resolveHex('--navy-deep'), '#080a0f', 'deep black detail')
  assert.equal(resolveHex('--accent'), '#ff1738', 'electric red accent')
})

test('no violet or lilac hue survives in the stylesheet', () => {
  for (const [hex] of css.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
    const { hue, saturation, lightness } = hueAndSaturation(hex)
    const violet = hue >= 245 && hue <= 330 && saturation > 0.2 && lightness > 0.1 && lightness < 0.92
    assert.ok(!violet, `violet-ish colour left in the identity: ${hex}`)
  }
  assert.ok(!/purple|lilac|violet/i.test(css), 'violet naming must be gone from the stylesheet')
})

test('the identity keeps blue as the only interactive accent', () => {
  assert.equal(resolveHex('--brand-strong'), '#0067d1', 'accessible brand blue for text and fills')
  assert.ok(contrast(resolveHex('--brand-strong'), resolveHex('--surface')) >= 4.5, 'brand text on white')
  assert.ok(contrast(resolveHex('--brand-hover'), resolveHex('--brand-soft')) >= 4.5, 'brand text on brand tint')
  assert.ok(contrast(resolveHex('--text-muted'), resolveHex('--canvas')) >= 4.5, 'muted text on canvas')
  assert.ok(contrast(resolveHex('--text-subtle'), resolveHex('--surface')) >= 4.5, 'subtle text on surface')
  assert.ok(contrast(resolveHex('--on-navy-muted'), resolveHex('--navy')) >= 4.5, 'muted text on navy')
  assert.ok(contrast(resolveHex('--danger'), resolveHex('--danger-soft')) >= 4.5, 'error text on error tint')
  assert.ok(contrast(resolveHex('--success'), resolveHex('--success-soft')) >= 4.5, 'success text on success tint')
  assert.ok(contrast(resolveHex('--warning'), resolveHex('--warning-soft')) >= 4.5, 'warning text on warning tint')
})

test('colours are declared only in the token block', () => {
  const outsideTokens = css.slice(0, rootStart) + css.slice(rootEnd)
  const raw = [...outsideTokens.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(match => match[0])
  assert.deepEqual(raw, [], 'component rules must use var(--token), never a raw colour')
  assert.ok(!/background:\s*white\b/.test(outsideTokens), 'use var(--surface) instead of the white keyword')
})

test('every token is declared once and every token is used', () => {
  for (const name of used) assert.ok(declared.has(name), `${name} is used but never declared`)
  const dead = [...declared.keys()].filter(name => !used.has(name))
  assert.deepEqual(dead, [], 'tokens that nothing renders should not ship')
  assert.ok(declared.size >= 60, `token set looks incomplete: ${declared.size}`)
})

test('typography is standardised on Vazirmatn with a fixed scale', () => {
  assert.equal(declared.get('--font-sans'), "'Vazirmatn', sans-serif")
  const families = [...css.matchAll(/font-family:\s*([^;]+);/g)].map(match => match[1].trim())
  for (const family of families) {
    assert.ok(/^(var\(--font-sans\)|inherit|'Vazirmatn')$/.test(family), `unexpected font family: ${family}`)
  }
  for (const step of ['--fs-2xs', '--fs-xs', '--fs-sm', '--fs-md', '--fs-lg', '--fs-xl', '--fs-2xl', '--fs-3xl']) {
    assert.ok(declared.has(step), `missing type step ${step}`)
  }
  assert.ok(css.includes('font-size: var(--fs-md)'), 'body copy must use the shared size step')
})

test('every interactive control declares hover, focus, active and disabled', () => {
  for (const selector of [
    '.button.primary:hover:not(:disabled)',
    '.button.secondary:hover:not(:disabled)',
    '.button:focus-visible',
    '.button:active:not(:disabled)',
    '.button:disabled',
    '.icon-button:hover',
    '.icon-button:focus-visible',
    '.icon-button:active',
    '.icon-button:disabled',
    'input:disabled',
  ]) {
    assert.ok(css.includes(selector), `missing interaction state ${selector}`)
  }
  assert.ok(css.includes(':focus-visible'), 'a global focus ring must exist')
})

test('form fields, dialogs and notifications share one visual language', () => {
  for (const selector of ['.tool-form input', '.tool-form input:focus', '.field-error', '.modal', '.toast', '.empty-state']) {
    assert.ok(css.includes(selector), `missing shared component ${selector}`)
  }
  assert.ok(css.includes('prefers-reduced-motion'), 'motion must respect reduced-motion')
})
