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
import { HomeEntry, routes } from "./app/routes"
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
  for (const alias of ["/register", "subscription", "billing"]) {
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
  // No session in the preview, so the root redirects to the product page.
  // `<Navigate>` navigates on mount, which server rendering does not run, so
  // the element is checked directly and the target is rendered separately.
  const entry = HomeEntry() as { type?: unknown }
  assert.equal(entry.type, Navigate, "the root must redirect visitors without a session")
  assert.ok(renderAt("/welcome").includes("welcome-page"))

  const dashboard = renderAt("/dashboard")
  assert.ok(dashboard.includes("سلام، به فضای خودت خوش اومدی"))
  assert.ok(dashboard.includes('href="/dashboard"'), "the logo must stay inside the workspace")

  for (const path of ["/tools", "/courses", "/resources"]) {
    assert.ok(renderAt(path).includes('href="/dashboard"'), `sidebar on ${path} points at the dashboard`)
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

  const welcome = read("./pages/WelcomePage.tsx")
  for (const route of ["/about", "/contact", "/privacy", "/terms"]) {
    assert.ok(welcome.includes(`to="${route}"`), `landing footer must link ${route}`)
  }
})

test('the landing page links to every section of the product', () => {
  const html = renderAt("/welcome")
  for (const route of [
    "/tools",
    "/courses",
    "/resources",
    "/history",
    "/blog",
    "/pricing",
    "/settings",
    "/help",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/login",
  ]) {
    assert.ok(html.includes(`href="${route}"`), `landing page must link ${route}`)
  }
  assert.ok(html.includes('id="sitemap"'), "the section map needs an anchor")
  assert.equal((html.match(/class="sitemap-group panel"/g) ?? []).length, 4)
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
