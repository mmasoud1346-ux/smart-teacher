import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { articles } from './data/articles'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

const catalogSource = read('./data/catalog.ts')
const samplesSource = read('./features/tools/samples.ts')
const toolPageSource = read('./pages/ToolPage.tsx')
const workspaceSource = read('./app/Workspace.tsx')

const productSources = [
  'app/Workspace.tsx',
  'app/navigation.ts',
  'components/Brand.tsx',
  'components/CourseCard.tsx',
  'components/EmptyState.tsx',
  'components/FilterBar.tsx',
  'components/PageHeading.tsx',
  'components/SectionHeading.tsx',
  'components/ToolCard.tsx',
  'pages/AuthPage.tsx',
  'pages/BlogPage.tsx',
  'pages/CoursePage.tsx',
  'pages/CoursesPage.tsx',
  'pages/DashboardPage.tsx',
  'pages/HelpPage.tsx',
  'pages/HistoryPage.tsx',
  'pages/LibraryPage.tsx',
  'pages/NotFoundPage.tsx',
  'pages/PricingPage.tsx',
  'pages/SettingsPage.tsx',
  'pages/ToolPage.tsx',
  'pages/ToolsPage.tsx',
  'pages/WelcomePage.tsx',
  'data/catalog.ts',
].map(read)

const toolIds = [...catalogSource.matchAll(/^\s+id: "([a-z-]+)",$/gm)].map(match => match[1])
  .filter(id => ['lesson', 'content', 'quiz', 'exercise', 'project', 'improve'].includes(id))

test('tool catalog exposes six distinct tools', () => {
  assert.deepEqual(toolIds, ['lesson', 'content', 'quiz', 'exercise', 'project', 'improve'])
})

test('each tool has a dedicated local template', () => {
  for (const id of toolIds) {
    assert.ok(samplesSource.includes(id + ": `"), `missing template for ${id}`)
  }
})

test('articles have unique slugs, categories and substantive bodies', () => {
  assert.equal(articles.length, 3)
  assert.equal(new Set(articles.map(article => article.slug)).size, articles.length)
  for (const article of articles) {
    assert.match(article.slug, /^[a-z-]+$/)
    assert.ok(article.title.length > 10)
    assert.ok(article.sections.length >= 3)
    for (const section of article.sections) {
      assert.ok(section.title.length > 3)
      assert.ok(section.text.length > 300, `${article.slug} / ${section.title}`)
    }
  }
})

test('product copy never claims a fabricated live integration', () => {
  const combined = productSources.join(' ') + articles.map(article => article.title + article.intro).join(' ')
  for (const claim of ['۹۸٪', '۳,۵۰۰', 'پرداخت موفق', 'ثبت‌نام شد']) {
    assert.ok(!combined.includes(claim), `unexpected claim: ${claim}`)
  }
  assert.ok(toolPageSource.includes('به مدل AI متصل نیست'))
})

test('product is branded Menvio everywhere users can see it', () => {
  const html = read('../index.html')
  assert.ok(html.includes('<title>Menvio'))
  assert.ok(html.includes('منویو'))
  for (const source of productSources) {
    assert.ok(!source.includes('SmartTeacher'), 'stale brand in product source')
    assert.ok(!source.includes('SMART TEACHER'), 'stale brand in product source')
    assert.ok(!source.includes('اسمارت‌تیچر'), 'stale brand in product source')
  }
  assert.ok(read('./components/CourseCard.tsx').includes('MENVIO ACADEMY'), 'course artwork must carry the Menvio wordmark')
})

test('in-page anchors never replace the hash route', () => {
  const files = ['app/Workspace.tsx', 'pages/WelcomePage.tsx', 'pages/ArticlePage.tsx', 'pages/SettingsPage.tsx']
  for (const file of files) {
    const source = read(`./${file}`)
    const anchors = [...source.matchAll(/<a\b[^>]*href="#[^"]*"[^>]*>/g)].map(m => m[0])
    for (const anchor of anchors) {
      assert.ok(anchor.includes('onClick'), `anchor without scroll handler in ${file}: ${anchor.slice(0, 80)}`)
    }
  }
  assert.ok(workspaceSource.includes('id="main"'))
})

test('no package is installed without a consumer', () => {
  const pkg = JSON.parse(read('../package.json'))
  const deps = { ...pkg.dependencies, ...pkg.devDependencies }
  for (const unused of ['react-test-renderer', '@types/react-test-renderer']) {
    assert.equal(deps[unused], undefined, `${unused} is not used by any test`)
  }
})
