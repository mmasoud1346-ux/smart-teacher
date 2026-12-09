import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, RouterProvider, createMemoryRouter } from 'react-router'
import WelcomePage from './pages/WelcomePage'
import AuthPage from './pages/AuthPage'
import { routes } from './app/routes'
import { buildSample } from './features/tools/samples'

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

test('every route renders its own page without a browser', () => {
  const paths = [
    '/',
    '/tools',
    '/tools/lesson',
    '/courses',
    '/courses/ai-teachers',
    '/resources',
    '/resources/templates',
    '/resources/mine',
    '/history',
    '/blog',
    '/blog/category/ai-future',
    '/blog/ai-and-teaching',
    '/settings',
    '/pricing',
    '/help',
    '/no-such-page',
    '/welcome',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/login',
    '/signup',
    '/forgot-password',
  ]
  for (const path of paths) {
    const router = createMemoryRouter(routes, { initialEntries: [path] })
    const html = renderToString(createElement(RouterProvider, { router }))
    assert.ok(html.length > 200, path)
    assert.ok(!html.includes('undefined'), path)
  }
})

test('a tool route receives its own tool, not a generic page', () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/tools/quiz'] })
  const html = renderToString(createElement(RouterProvider, { router }))
  assert.ok(html.includes('سازنده آزمون'))
  assert.ok(html.includes('آزمون فصل جریان الکتریکی'), 'topic examples belong to the quiz tool')
})
