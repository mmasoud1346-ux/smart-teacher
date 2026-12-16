import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement, type ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import DashboardPage from './pages/DashboardPage'
import ToolsPage from './pages/ToolsPage'
import LibraryPage from './pages/LibraryPage'
import HistoryPage from './pages/HistoryPage'
import WelcomePage from './pages/WelcomePage'
import { articles } from './data/articles'
import { tools, toolCategories } from './data/catalog'
import { topicExamples } from './data/tool-examples'
import { WorkspaceProvider, type SavedContent } from './features/workspace/WorkspaceProvider'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

const workspaceSource = read('./app/Workspace.tsx')
const toolsPageSource = read('./pages/ToolsPage.tsx')
const toolPageSource = read('./pages/ToolPage.tsx')
const searchSource = read('./features/search/SearchDialog.tsx')

const item: SavedContent = {
  id: 's1',
  title: 'طرح درس کسرها',
  body: 'متن نمونه',
  type: 'طراح درس هوشمند',
  date: '۱۴۰۵/۰۹/۱۰',
}

function renderPage(node: ReactNode, saved: SavedContent[] = [item]) {
  return renderToString(
    createElement(
      MemoryRouter,
      null,
      createElement(WorkspaceProvider, { initialSaved: saved, children: node }),
    ),
  )
}

test('every tool carries a catalog category and the filters come from it', () => {
  for (const tool of tools) assert.ok(tool.category, tool.id)
  assert.equal(new Set(tools.map(tool => tool.category)).size, 3)
  assert.deepEqual(toolCategories, [...new Set(tools.map(tool => tool.category))])
  assert.ok(toolsPageSource.includes('[ALL, ...toolCategories]'), 'filter tabs must be derived from the catalog')
  assert.ok(!toolsPageSource.includes('["content", "improve"]'), 'filters must not be hardcoded by tool id')
})

test('the tools page shows every category and a live result count', () => {
  const html = renderPage(createElement(ToolsPage))
  for (const category of toolCategories) assert.ok(html.includes(category), category)
  assert.ok(html.includes('filter-count'), 'result count is missing')
  assert.ok(html.includes('ابزار'), 'result count should name what is counted')
})

test('the dashboard exposes real, linked workspace numbers', () => {
  const html = renderPage(createElement(DashboardPage))
  for (const route of ['/resources', '/tools', '/courses', '/pricing']) {
    assert.ok(html.includes(`href="${route}"`), `stat card should link to ${route}`)
  }
  assert.ok(html.includes('۱'), 'saved count should reflect the workspace')
  assert.ok(!html.includes('mini-avatars'), 'decorative avatars imply users that do not exist')
  assert.ok(!html.includes('mentor-banner'), 'duplicate help banner should not return')
  assert.ok(workspaceSource.includes('fa(tools.length)'), 'sidebar count must follow the catalog')
})

test('history is a timeline while the library keeps the table', () => {
  const history = renderPage(createElement(HistoryPage))
  assert.ok(history.includes('activity-timeline'), 'history needs its own chronological view')
  assert.ok(!history.includes('content-table'), 'history should not duplicate the library table')
  assert.ok(history.includes('طرح درس کسرها'))

  const library = renderPage(createElement(LibraryPage))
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

test('screen-reader-only labels are hidden by the stylesheet', async () => {
  const { readFileSync } = await import('node:fs')
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
  assert.match(css, /\.sr-only\s*\{[^}]*position:\s*absolute[^}]*width:\s*1px/)
  assert.match(css, /\.sr-only\s*\{[^}]*clip-path:\s*inset\(50%\)/)
})

test('each tool page offers topic examples for a first run', () => {
  assert.deepEqual(Object.keys(topicExamples).sort(), tools.map(tool => tool.id).sort())
  for (const tool of tools) {
    assert.ok(topicExamples[tool.id].length >= 3, `missing topic examples for ${tool.id}`)
  }
  assert.ok(toolPageSource.includes('example-chips'), 'examples must render as chips')
})

test('the search dialog can be driven from the keyboard', () => {
  assert.ok(searchSource.includes('ArrowDown') && searchSource.includes('ArrowUp'))
  assert.ok(searchSource.includes('search-hint'), 'keyboard hint is missing')
  assert.ok(searchSource.includes('visibleResults'), 'results should be capped and keyboard-navigable')
})

test('articles carry their own publication date', () => {
  assert.equal(new Set(articles.map(article => article.date)).size, articles.length)
  for (const article of articles) assert.ok(article.date, article.slug)
})
