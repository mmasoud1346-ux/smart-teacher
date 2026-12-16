import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, RouterProvider, createMemoryRouter } from 'react-router'
import WelcomePage from './pages/WelcomePage'
import AuthPage from './pages/AuthPage'
import { routes } from './app/routes'
import { buildSample } from './features/tools/samples'
import { tools } from './data/catalog'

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
  assert.ok(html.includes('فضای کار معلم'))
  assert.ok(!html.includes('hero-orb'), 'the decorative orb must not return to the hero')
})

test('the landing page carries every required section', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(WelcomePage)))
  for (const anchor of ['how', 'capabilities', 'audience', 'product', 'journal', 'faq']) {
    assert.ok(html.includes(`id="${anchor}"`), `missing section #${anchor}`)
  }
  assert.ok(html.includes('پیش از شروع'), 'FAQ section is missing')
  assert.ok(html.includes('منویو چیست؟'), 'the FAQ questions must be visible on the page')
  assert.ok(html.includes('trust-section'), 'trust section is missing')
  assert.ok(html.includes('landing-cta'), 'final call to action is missing')
})

test('the product preview shows real engine output, not a designed mockup', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(WelcomePage)))
  assert.ok(html.includes('product-window'), 'the real interface preview is missing')
  assert.ok(html.includes('چرخه آب و نقش آن در طبیعت'))
  assert.ok(html.includes('فعال‌سازی دانش قبلی'), 'the excerpt must come from the local engine')
})

test('the footer lists every tool and the legal pages', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(WelcomePage)))
  for (const tool of tools) assert.ok(html.includes(`href="/tools/${tool.id}"`), tool.id)
  for (const route of ['/about', '/contact', '/privacy', '/terms', '/blog', '/help']) {
    assert.ok(html.includes(`href="${route}"`), route)
  }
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

test('the hero is a working entry point, not a banner', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(WelcomePage)))
  assert.ok(html.includes('id="hero-topic"'), 'the hero needs a topic field')
  assert.ok(html.includes('id="hero-tool"'), 'the hero needs a tool picker')
  for (const tool of tools) assert.ok(html.includes(`value="${tool.id}"`), tool.id)
  assert.ok(html.includes('ادامه و ویرایش'), 'the hero form needs a submit action')
  assert.ok(html.includes('main-content'), 'the landing page needs a skip target')
})

test('a topic carried from the hero lands in the tool form', () => {
  const topic = 'کسرهای ریاضی پایه ششم'
  const router = createMemoryRouter(routes, {
    initialEntries: [`/tools/lesson?topic=${encodeURIComponent(topic)}`],
  })
  const html = renderToString(createElement(RouterProvider, { router }))
  assert.ok(html.includes(topic), 'the typed topic must survive the navigation')
})

test('each tool page states what it produces and where to go next', () => {
  for (const tool of tools) {
    const router = createMemoryRouter(routes, { initialEntries: [`/tools/${tool.id}`] })
    const html = renderToString(createElement(RouterProvider, { router }))
    assert.ok(html.includes('tool-guide'), tool.id)
    assert.ok(html.includes(tool.outputs[0]), tool.id)
    assert.ok(html.includes(tool.when), tool.id)
  }
})
