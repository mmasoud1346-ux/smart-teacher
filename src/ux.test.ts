import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { Dashboard, WorkspaceContext } from './App'
import SectionPage from './pages/SectionPage'
import WelcomePage from './pages/WelcomePage'
import { articles } from './data/articles'
import { tools, toolCategories } from './data/catalog'

const sectionSource = readFileSync(new URL('./pages/SectionPage.tsx', import.meta.url), 'utf8')
const appSource = readFileSync(new URL('./App.tsx', import.meta.url), 'utf8')

const item = {
  id: 's1',
  title: 'طرح درس کسرها',
  body: 'متن نمونه',
  type: 'طراح درس هوشمند',
  date: '۱۴۰۵/۰۹/۱۰',
}

function render(node: React.ReactNode, context = { saved: [item], save: () => {}, remove: () => {}, notify: () => {} }) {
  return renderToString(
    createElement(
      WorkspaceContext.Provider,
      { value: context },
      createElement(MemoryRouter, null, node),
    ),
  )
}

test('every tool carries a catalog category and the filters come from it', () => {
  for (const tool of tools) assert.ok(tool.category, tool.id)
  assert.equal(new Set(tools.map(tool => tool.category)).size, 3)
  assert.deepEqual(toolCategories, [...new Set(tools.map(tool => tool.category))])
  assert.ok(!sectionSource.includes('["content", "improve"]'), 'filters must not be hardcoded by tool id')
})

test('the tools page shows every category and a live result count', () => {
  const html = render(createElement(SectionPage, { section: 'tools' }))
  for (const category of toolCategories) assert.ok(html.includes(category), category)
  assert.ok(html.includes('filter-count'), 'result count is missing')
  assert.ok(html.includes('ابزار'), 'result count should name what is counted')
})

test('the dashboard exposes real, linked workspace numbers', () => {
  const html = render(createElement(Dashboard))
  for (const route of ['/resources', '/tools', '/courses', '/pricing']) {
    assert.ok(html.includes(`href="${route}"`), `stat card should link to ${route}`)
  }
  assert.ok(html.includes('۱'), 'saved count should reflect the workspace')
  assert.ok(!html.includes('mini-avatars'), 'decorative avatars imply users that do not exist')
  assert.ok(!html.includes('mentor-banner'), 'duplicate help banner should not return')
  assert.ok(appSource.includes('fa(tools.length)'), 'sidebar count must follow the catalog')
})

test('history is a timeline while the library keeps the table', () => {
  const history = render(createElement(SectionPage, { section: 'history' }))
  assert.ok(history.includes('activity-timeline'), 'history needs its own chronological view')
  assert.ok(!history.includes('content-table'), 'history should not duplicate the library table')
  assert.ok(history.includes('طرح درس کسرها'))

  const library = render(createElement(SectionPage, { section: 'resources' }))
  assert.ok(library.includes('content-table'), 'the library keeps the editable table')
  assert.ok(library.includes('templates-grid'), 'the library keeps the ready-made templates')
})

test('the welcome page keeps its links reachable on a phone', () => {
  const html = renderToString(createElement(MemoryRouter, null, createElement(WelcomePage)))
  assert.ok(html.includes('welcome-nav'), 'desktop navigation is missing')
  assert.ok(html.includes('welcome-menu'), 'below 1000px the header needs a menu')
  for (const route of ['/blog', '/pricing', '/login']) {
    assert.ok(html.includes(`href="${route}"`), `menu should reach ${route}`)
  }
})

test('each tool page offers topic examples for a first run', () => {
  for (const tool of tools) {
    assert.ok(sectionSource.includes(`  ${tool.id}: [`), `missing topic examples for ${tool.id}`)
  }
  assert.ok(sectionSource.includes('example-chips'), 'examples must render as chips')
})

test('the search dialog can be driven from the keyboard', () => {
  assert.ok(appSource.includes('ArrowDown') && appSource.includes('ArrowUp'))
  assert.ok(appSource.includes('search-hint'), 'keyboard hint is missing')
  assert.ok(appSource.includes('visibleResults'), 'results should be capped and keyboard-navigable')
})

test('articles carry their own publication date', () => {
  assert.equal(new Set(articles.map(article => article.date)).size, articles.length)
  for (const article of articles) assert.ok(article.date, article.slug)
})
