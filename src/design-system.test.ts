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

test('the five approved brand values are unchanged', () => {
  assert.equal(resolveHex('--navy-800'), '#101b35', 'Deep Navy')
  assert.equal(resolveHex('--navy-950'), '#080a0f', 'Space Black')
  assert.equal(resolveHex('--blue-500'), '#087bff', 'Electric Blue')
  assert.equal(resolveHex('--navy-500'), '#26364f', 'Blue Gray')
  assert.equal(resolveHex('--cold-white'), '#f5f7fa', 'Cold White')
})

test('the product is dark-first, not a white surface', () => {
  assert.equal(resolveHex('--background-primary'), '#101b35', 'the page base is Deep Navy')
  assert.equal(resolveHex('--canvas'), '#101b35', 'canvas aliases the dark base')
  assert.equal(resolveHex('--background-deep'), '#080a0f', 'deep surfaces use Space Black')
  assert.equal(resolveHex('--surface-primary'), '#1d2d4a', 'cards are Blue Gray tones, never white')
  assert.equal(resolveHex('--text-primary'), '#f5f7fa', 'primary text is Cold White')
  assert.notEqual(resolveHex('--surface'), '#ffffff')
})

test('navy, blue, gray and black ship full 50–950 scales', () => {
  for (const family of ['navy', 'blue', 'gray']) {
    for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
      assert.ok(declared.has(`--${family}-${step}`), `missing --${family}-${step}`)
    }
  }
  for (const step of [700, 800, 900, 950]) {
    assert.ok(declared.has(`--black-${step}`), `missing --black-${step}`)
  }
})

test('the semantic token layer exists exactly as specified', () => {
  for (const name of [
    'background-primary', 'background-secondary', 'background-elevated', 'background-overlay',
    'surface-primary', 'surface-secondary', 'surface-tertiary', 'surface-hover', 'surface-active',
    'text-primary', 'text-secondary', 'text-muted', 'text-disabled', 'text-inverse',
    'border-subtle', 'border-default', 'border-strong', 'border-focus',
    'interactive-primary', 'interactive-hover', 'interactive-active', 'interactive-disabled',
    'brand-primary', 'brand-deep', 'brand-dark', 'brand-surface',
  ]) {
    assert.ok(declared.has(`--${name}`), `missing semantic token --${name}`)
  }
})

/* The six complementary colours approved for teaching roles. They are markers
   and fills only; the allow-list keeps them fixed and stops any other violet
   or red from slipping into the identity. */
const complementary = new Map([
  ['--role-activate', '#42d9e8'],
  ['--role-explain', '#8c9eff'],
  ['--role-practice', '#35bfa0'],
  ['--role-assess', '#f2b84b'],
  ['--role-adapt', '#b65bce'],
  ['--role-review', '#ff756b'],
])
const complementaryHexes = new Set(complementary.values())

test('the approved complementary palette is exactly the six role tokens', () => {
  for (const [name, hex] of complementary) {
    assert.equal(resolveHex(name), hex, `${name} must keep its approved value`)
  }
  for (const name of declared.keys()) {
    if (name.startsWith('--role-')) assert.ok(complementary.has(name), `unexpected role token ${name}`)
  }
})

test('violet and pink appear only in the approved complementary role tokens', () => {
  for (const [hex] of css.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
    const { hue, saturation, lightness } = hueAndSaturation(hex)
    const violet = hue >= 245 && hue <= 330 && saturation > 0.2 && lightness > 0.1 && lightness < 0.92
    if (violet) assert.ok(complementaryHexes.has(hex.toLowerCase()), `violet-ish colour outside the approved roles: ${hex}`)
  }
  assert.ok(!/purple|lilac/i.test(css), 'violet naming must stay limited to the approved role token')
  for (const line of css.split('\n').filter(entry => /violet/i.test(entry))) {
    assert.match(line, /--role-adapt|Violet —/, `unexpected violet mention: ${line.trim()}`)
  }
})

test('red exists only in functional error tokens and the coral review role', () => {
  assert.equal(declared.has('--accent'), false, 'the decorative red accent must be gone')
  for (const [name, value] of declared) {
    const match = value.match(/^#[0-9a-fA-F]{6}$/)
    if (!match) continue
    const { hue, saturation } = hueAndSaturation(value.toLowerCase())
    const red = (hue <= 15 || hue >= 345) && saturation > 0.35
    if (red) {
      assert.match(name, /^--(danger|warning)(-|$)|^--role-review$/, `${name} uses red outside the error or review role: ${value}`)
    }
  }
})

test('text, controls and focus clear WCAG AA on dark surfaces', () => {
  const bg = resolveHex('--background-primary')
  const surface = resolveHex('--surface-primary')
  const surface2 = resolveHex('--surface-secondary')
  const checks: Array<[string, string, string, number]> = [
    ['--text-primary', '--background-primary', bg, 4.5],
    ['--text-secondary', '--background-primary', bg, 4.5],
    ['--text-muted', '--surface-primary', surface, 4.5],
    ['--text-muted', '--surface-secondary', surface2, 4.5],
    ['--text-subtle', '--background-primary', bg, 4.5],
    ['--text-subtle', '--surface-primary', surface, 4.5],
    ['--text-disabled', '--surface-primary', surface, 4.5],
    ['--brand-strong', '--background-primary', bg, 4.5],
    ['--brand-strong', '--surface-primary', surface, 4.5],
    ['--text-inverse', '--interactive-primary', resolveHex('--interactive-primary'), 4.5],
    ['--text-inverse', '--interactive-hover', resolveHex('--interactive-hover'), 4.5],
    ['--danger', '--danger-soft', resolveHex('--danger-soft'), 4.5],
    ['--success', '--success-soft', resolveHex('--success-soft'), 4.5],
    ['--warning', '--warning-soft', resolveHex('--warning-soft'), 4.5],
    ['--info', '--info-soft', resolveHex('--info-soft'), 4.5],
  ]
  for (const [fg, bgName, background, minimum] of checks) {
    const ratio = contrast(resolveHex(fg), background)
    assert.ok(ratio >= minimum, `${fg} on ${bgName} is ${ratio.toFixed(2)}:1, needs ${minimum}:1`)
  }
  const boundary = contrast(resolveHex('--border-strong'), surface)
  assert.ok(boundary >= 3, `control borders need 3:1, got ${boundary.toFixed(2)}:1`)
  const focus = contrast(resolveHex('--border-focus'), bg)
  assert.ok(focus >= 3, `focus ring needs 3:1, got ${focus.toFixed(2)}:1`)
})

test('colours are declared only in the token block', () => {
  const outsideTokens = css.slice(0, rootStart) + css.slice(rootEnd)
  const raw = [...outsideTokens.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(match => match[0])
  assert.deepEqual(raw, [], 'component rules must use var(--token), never a raw colour')
  assert.ok(!/background:\s*white\b/.test(outsideTokens), 'use var(--surface) instead of the white keyword')
})

test('every semantic token is declared once and used; scales are reference values', () => {
  for (const name of used) assert.ok(declared.has(name), `${name} is used but never declared`)
  const scale = /^--(navy|blue|gray|black)-\d+$/
  const dead = [...declared.keys()].filter(name => !used.has(name) && !scale.test(name))
  assert.deepEqual(dead, [], 'semantic tokens that nothing renders should not ship')
  assert.ok(declared.size >= 80, `token set looks incomplete: ${declared.size}`)
})

test('typography is standardised on Vazirmatn with a fixed scale', () => {
  assert.equal(declared.get('--font-sans'), "'Vazirmatn', sans-serif")
  assert.equal(declared.get('--font-display'), "'Instrument Serif', 'Vazirmatn', serif")
  const families = [...css.matchAll(/font-family:\s*([^;]+);/g)].map(match => match[1].trim())
  for (const family of families) {
    assert.ok(
      /^(var\(--font-sans\)|var\(--font-display\)|inherit|'Vazirmatn'|'Instrument Serif')$/.test(family),
      `unexpected font family: ${family}`,
    )
  }
  for (const step of ['--fs-2xs', '--fs-xs', '--fs-sm', '--fs-md', '--fs-lg', '--fs-xl', '--fs-2xl', '--fs-3xl', '--fs-4xl', '--fs-hero', '--fs-wordmark']) {
    assert.ok(declared.has(step), `missing type step ${step}`)
  }
  assert.ok(Number.parseFloat(declared.get('--fs-md') ?? '0') >= 14, 'body copy must stay readable at 14px or more')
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
