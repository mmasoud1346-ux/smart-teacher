import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App, { WorkspaceContext } from './App'
import SectionPage from './pages/SectionPage'
import WelcomePage from './pages/WelcomePage'
import AuthPage from './pages/AuthPage'
import { buildSample } from './pages/SectionPage'

const store = new Map<string, string>()
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  localStorage: { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => store.set(key, value) },
  window: Object.assign(new EventTarget(), { scrollTo: () => {} }),
})
beforeEach(() => store.clear())

test('local builder personalizes output and stays transparent', () => {
  const output = buildSample('lesson', 'چرخه آب', 'دبستان', '۴۵', '')
  assert.ok(output.includes('چرخه آب'))
  assert.ok(output.includes('دبستان'))
  assert.ok(output.includes('۴۵'))
  assert.ok(!/هوش مصنوعی تولید کرد/.test(output))
})

test('each tool produces a different template', () => {
  const ids = ['lesson', 'content', 'quiz', 'exercise', 'project', 'improve']
  const outputs = ids.map(id => buildSample(id, 'کسرها', 'متوسطه اول', '۴۵', 'هدف'))
  assert.equal(new Set(outputs).size, ids.length)
  for (const output of outputs) assert.ok(output.includes('کسرها'))
})

test('public welcome page renders the product promise', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(WelcomePage)))
  assert.ok(html.includes('dir="rtl"'))
  assert.ok(html.includes('نه کارهای تکراری'))
  assert.ok(html.includes('/images/arsha-poster.png') || html.includes('images/arsha-poster.png'))
})

test('auth pages are labelled references without a live login', () => {
  const html = renderToString(createElement(MemoryRouter, { initialEntries: ['/login'] }, createElement(AuthPage)))
  assert.ok(html.includes('dir="rtl"'))
  assert.ok(html.includes('رمز') || html.includes('ورود'))
})

const contextValue = { saved: [], save: () => {}, remove: () => {}, notify: () => {} }

test('workspace and section pages render without a browser', () => {
  for (const section of ['tools', 'courses', 'resources', 'history', 'blog', 'settings', 'pricing', 'help', 'not-found'] as const) {
    const html = renderToString(
      createElement(WorkspaceContext.Provider, { value: contextValue },
        createElement(MemoryRouter, null, createElement(SectionPage, { section }))),
    )
    assert.ok(html.length > 200, section)
    assert.ok(!html.includes('undefined'), section)
  }
})

test('dashboard renders inside a router without crashing', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(App)))
  assert.ok(html.includes('dir="rtl"'))
})
