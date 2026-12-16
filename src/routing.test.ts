import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createElement, type ReactNode } from "react"
import { renderToString } from "react-dom/server"
import {
  MemoryRouter,
  Navigate,
  RouterProvider,
  createMemoryRouter,
} from "react-router"
import { RootEntry, routes } from "./app/routes"
import WelcomePage from "./pages/WelcomePage"
import { RequireSession, authRequired } from "./app/guards"
import { applyPageMeta } from "./app/meta"
import { articles } from "./data/articles"

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8")

function renderAt(path: string): string {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return renderToString(createElement(RouterProvider, { router }))
}

test('every section has its own route and no path is declared twice', () => {
  const paths: string[] = []
  const walk = (list: typeof routes, parent = "") => {
    for (const route of list) {
      if (!route.path) {
        // Index routes and pathless layouts share their parent's address.
        if (route.children) walk(route.children, parent)
        continue
      }
      const path = route.path.startsWith("/")
        ? route.path
        : `${parent}/${route.path}`.replace(/\/+$/, "")
      if (route.path !== "*") paths.push(path)
      if (route.children) walk(route.children, path === "/" ? "" : path)
    }
  }
  walk(routes)
  for (const expected of [
    "/",
    "/welcome",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/login",
    "/signup",
    "/forgot-password",
    "/tools",
    "/tools/:toolId",
    "/courses",
    "/courses/:courseId",
    "/resources",
    "/resources/:collection",
    "/history",
    "/blog",
    "/blog/category/:category",
    "/blog/:slug",
    "/settings",
    "/pricing",
    "/help",
  ]) {
    assert.ok(paths.includes(expected), `missing route ${expected}`)
  }
  assert.equal(new Set(paths).size, paths.length, "duplicate route path")
  assert.ok(routes.every((route) => route.errorElement), "public routes need an error boundary")
})

test('documented aliases redirect instead of returning 404', () => {
  const items: Array<{ path: string; element?: unknown }> = []
  const walk = (list: typeof routes) => {
    for (const route of list) {
      items.push({ path: route.path ?? "", element: route.element })
      if (route.children) walk(route.children)
    }
  }
  walk(routes)
  for (const alias of ["/register", "/subscription", "/billing"]) {
    const match = items.find((item) => item.path === alias)
    assert.ok(match, `missing alias ${alias}`)
    const element = match.element as { type?: unknown } | undefined
    assert.equal(element?.type, Navigate, `${alias} should redirect`)
  }
})

test('library collections and blog categories are real addresses', () => {
  const templates = renderAt("/resources/templates")
  assert.ok(templates.includes("قالب‌های آماده"))
  assert.ok(templates.includes("filter-count"))
  assert.ok(!templates.includes("هنوز محتوایی اینجا نیست"), "the templates view hides the saved table")

  const mine = renderAt("/resources/mine")
  assert.ok(mine.includes("محتوای من"))
  assert.ok(mine.includes("هنوز محتوایی اینجا نیست"))

  const category = renderAt("/blog/category/ai-future")
  const first = articles.find((article) => article.category === "آینده آموزش")!
  const other = articles.find((article) => article.category !== "آینده آموزش")!
  assert.ok(category.includes(first.title))
  assert.ok(!category.includes(other.title), "a category page must not list other categories")

  assert.ok(renderAt("/resources/unknown").includes("۴۰۴"))
  assert.ok(renderAt("/blog/category/unknown").includes("۴۰۴"))
})

test('the breadcrumb names the open item and links back to its section', () => {
  const html = renderAt("/tools/lesson")
  assert.ok(html.includes('href="/tools"'), "breadcrumb parent must link to the section")
  assert.ok(html.includes("طراح درس هوشمند"))
  const course = renderAt("/courses/ai-teachers")
  assert.ok(course.includes('href="/courses"'))
  assert.ok(course.includes("هوش مصنوعی؛ دستیار جدید شما در کلاس"))
})

test('unknown routes fall through to the dedicated 404 page', () => {
  const html = renderAt("/this/does/not/exist")
  assert.ok(html.includes("۴۰۴"))
  assert.ok(html.includes('href="/dashboard"'))
})

test('the root is the public home while the workspace keeps /dashboard', () => {
  // No session in the preview, so the root renders the landing page directly.
  // Redirecting to /welcome would publish the same content under two URLs.
  const entry = RootEntry() as { type?: unknown }
  assert.equal(entry.type, WelcomePage, "the root must render the landing page")
  assert.ok(renderAt("/").includes("welcome-page"))
  assert.ok(renderAt("/welcome").includes("welcome-page"))

  const dashboard = renderAt("/dashboard")
  assert.ok(dashboard.includes("فضای کار آموزشی شما"))
  assert.ok(dashboard.includes('href="/dashboard"'), "the logo must stay inside the workspace")

  for (const path of ["/tools", "/tools/lesson", "/courses", "/courses/ai-teachers", "/resources", "/pricing", "/help"]) {
    const html = renderAt(path)
    assert.ok(html.includes('welcome-page'), `${path} uses the public shell`)
    assert.ok(!html.includes('sidebar-nav'), `${path} must not render the workspace sidebar`)
    assert.ok(!html.includes('upgrade-card'), `${path} must not show the plan upgrade card`)
    assert.ok(!html.includes('class="topbar"'), `${path} must not carry the workspace topbar`)
  }
})

test('the workspace guard stays open in preview and protects a connected app', () => {
  assert.equal(authRequired, false, "the preview deliberately has no auth server")
  const html = renderToString(
    createElement(MemoryRouter, null, createElement(RequireSession, null, "محتوا")),
  )
  assert.equal(html, "محتوا")
})

test('every page declares its own document metadata', () => {
  const pages = [
    "DashboardPage",
    "ToolsPage",
    "ToolPage",
    "CoursesPage",
    "CoursePage",
    "LibraryPage",
    "HistoryPage",
    "BlogPage",
    "ArticlePage",
    "SettingsPage",
    "PricingPage",
    "HelpPage",
    "NotFoundPage",
    "WelcomePage",
    "AuthPage",
    "RouteErrorPage",
  ].filter((page) => page !== "RouteErrorPage")
  for (const page of pages) {
    const source = read(`./pages/${page}.tsx`)
    assert.ok(source.includes("usePageMeta("), `${page} must set its title`)
  }
  // With no DOM (server render, tests) the call is a no-op instead of a crash.
  assert.equal(applyPageMeta({ title: "بی‌سر" }), undefined)
})

test('public pages opt into indexing while workspace pages stay private', () => {
  assert.ok(read("./pages/WelcomePage.tsx").includes("noindex: false"))
  assert.ok(read("./pages/BlogPage.tsx").includes("noindex: false"))
  assert.ok(read("./pages/ArticlePage.tsx").includes("noindex: false"))
  assert.ok(read("./pages/PricingPage.tsx").includes("noindex: false"))
  assert.ok(!read("./pages/SettingsPage.tsx").includes("noindex: false"))
  assert.ok(!read("./pages/HistoryPage.tsx").includes("noindex: false"))
})

test('the trust pages are public, honest and reachable from the landing footer', () => {
  const about = renderAt("/about")
  assert.ok(about.includes("دربارهٔ منویو"))
  assert.ok(about.includes("پیش‌نمایش"), "the about page must state the preview status")

  const contact = renderAt("/contact")
  assert.ok(contact.includes("github.com/mmasoud1346-ux/smart-teacher"))
  assert.ok(contact.includes("هنوز فعال‌نشده"), "unavailable channels must be named")

  for (const kind of ["privacy", "terms"]) {
    const html = renderAt(`/${kind}`)
    assert.ok(html.includes("بررسی حقوقی"), `${kind} must flag the parts pending legal review`)
  }

  const footer = read("./components/SiteFooter.tsx")
  for (const route of ["/about", "/contact", "/privacy", "/terms"]) {
    assert.ok(footer.includes(`to="${route}"`), `landing footer must link ${route}`)
  }
})

test('the landing page links to every public section of the product', () => {
  const html = renderAt("/welcome")
  for (const route of [
    "/tools",
    "/courses",
    "/resources",
    "/blog",
    "/pricing",
    "/help",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/login",
    "/dashboard",
  ]) {
    assert.ok(html.includes(`href="${route}"`), `landing page must link ${route}`)
  }
  // Every tool has its own page, reachable straight from the tool shelf.
  for (const id of ["lesson", "content", "quiz", "exercise", "project", "improve"]) {
    assert.ok(html.includes(`href="/tools/${id}"`), `landing page must link /tools/${id}`)
  }
  assert.ok(html.includes('id="faq"'), "the FAQ needs an anchor")
  for (const anchor of ["how", "capabilities", "audience", "product"]) {
    assert.ok(html.includes(`href="#${anchor}"`), `header must link #${anchor}`)
  }
})

test('internal navigation never reloads the document', () => {
  for (const page of [
    "DashboardPage",
    "ToolsPage",
    "LibraryPage",
    "BlogPage",
    "HelpPage",
  ]) {
    const source = read(`./pages/${page}.tsx`)
    assert.ok(!/<a\s[^>]*href="\//.test(source), `${page} must use <Link> for internal routes`)
  }
})

test('every prerendered URL has metadata and a real page behind it', async () => {
  const { allRoutes, publicRoutes, rootRoute, findRouteMeta } = await import('./app/route-meta')
  assert.ok(rootRoute.path === '', 'the root serves the landing page')
  for (const route of [rootRoute, ...allRoutes]) {
    assert.ok(route.title, `${route.path} needs a title`)
    assert.ok(route.description, `${route.path} needs a description`)
    const html = renderAt(route.path ? `/${route.path}` : '/welcome')
    assert.ok(html.length > 500, `${route.path} rendered almost nothing`)
    assert.ok(!html.includes('۴۰۴'), `${route.path} resolved to the not-found page`)
  }
  // Public routes are indexable; workspace routes stay out of the index.
  for (const route of publicRoutes) assert.notEqual(route.noindex, true, `${route.path} should be indexable`)
  for (const path of ['dashboard', 'history', 'settings']) {
    assert.notEqual(findRouteMeta(path)?.noindex, false, `${path} must stay noindex`)
  }
})

test('every dynamic route in the table is covered by route metadata', async () => {
  const { allRoutes } = await import('./app/route-meta')
  const covered = new Set(allRoutes.map((route) => route.path.split('/')[0]))
  const dynamic = ['tools', 'courses', 'blog', 'resources']
  for (const prefix of dynamic) {
    assert.ok(covered.has(prefix), `no prerendered page for /${prefix}`)
  }
  assert.equal(new Set(allRoutes.map((route) => route.path)).size, allRoutes.length, 'duplicate prerender path')
})

test('the magazine is a public publication, not the workspace shell', () => {
  for (const path of ['/blog', '/blog/ai-and-teaching', '/blog/category/assessment']) {
    const html = renderAt(path)
    assert.ok(html.includes('class="magazine"'), `${path} needs the magazine shell`)
    assert.ok(!html.includes('sidebar-nav'), `${path} must not render the workspace sidebar`)
    assert.ok(!html.includes('فضای کار شما'), `${path} must not promise a signed-in workspace`)
    assert.ok(!html.includes('upgrade-card'), `${path} must not show the plan upgrade card`)
    assert.ok(html.includes('magazine-footer'), `${path} needs the magazine footer`)
    assert.ok(html.includes('id="magazine-main"'), `${path} needs a skip target`)
    assert.ok(!html.includes('article-cover'), `${path} must not ship the decorative cover panel`)
  }
  // The workspace still owns its own screens, but not the public tool pages.
  assert.ok(renderAt('/dashboard').includes('sidebar-nav'))
  assert.ok(!renderAt('/tools/lesson').includes('sidebar-nav'))
})

test('the public root never renders inside the workspace shell', () => {
  const html = renderAt('/')
  assert.ok(html.includes('welcome-page'), 'the root renders the landing page')
  assert.ok(!html.includes('sidebar-nav'), 'the landing page must not carry the dashboard sidebar')
  assert.ok(!html.includes('class="topbar"'), 'the landing page must not carry the workspace topbar')
  assert.ok(!html.includes('upgrade-card'), 'the landing page must not show a plan upgrade card')
  assert.ok(html.includes('welcome-footer'), 'the landing page keeps its own footer')
})

test('the magazine front page is an editorial layout, not a card grid', () => {
  const front = renderAt('/blog')
  assert.ok(front.includes('magazine-hero'), 'the front page needs an editorial masthead')
  assert.ok(front.includes('magazine-featured'), 'one story must be featured')
  assert.ok(front.includes('magazine-list'), 'the rest must be a dated list')
  assert.ok(front.includes('magazine-collections'), 'the front page needs topic collections')
  assert.equal((front.match(/class="magazine-featured"/g) ?? []).length, 1, 'only one featured story')

  // A category page keeps its own heading and does not repeat the front page.
  const category = renderAt('/blog/category/assessment')
  assert.ok(category.includes('مقاله‌های ارزشیابی'))
  assert.ok(!category.includes('magazine-featured'), 'a category page has no featured slot')
  assert.ok(!category.includes('magazine-collections'), 'collections belong to the front page')
})
