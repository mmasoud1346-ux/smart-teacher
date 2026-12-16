import { useState } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router"
import { ArrowLeft, Menu, Search, X } from "lucide-react"
import Brand from "../components/Brand"
import { articles, blogCategorySlugs } from "../data/articles"
import { matchesQuery } from "../utils"

/**
 * The public magazine shell.
 *
 * Articles used to render inside the workspace: a sidebar reading "فضای کار
 * شما", a plan badge and a search box that belonged to a signed-in product.
 * A visitor arriving from search had never signed in, so the frame promised a
 * dashboard they could not open. This shell is the magazine's own — masthead,
 * sections, and the same footer as the rest of the public site.
 */
export default function MagazineLayout() {
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState("")
  const { pathname } = useLocation()
  const section = articles.find((article) => pathname.endsWith(article.slug))
  const latest = articles[0]?.date

  const results = query.trim()
    ? articles
        .filter((article) =>
          matchesQuery(`${article.title} ${article.intro} ${article.category}`, query),
        )
        .slice(0, 5)
    : []

  const categories = Object.entries(blogCategorySlugs)

  return (
    <div className="magazine" dir="rtl">
      <a
        href="#magazine-main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById("magazine-main")?.focus()
        }}
      >
        رفتن به محتوای اصلی
      </a>

      <header className="magazine-header">
        <div className="magazine-strip">
          <span>مجلهٔ تحریریهٔ منویو</span>
          <span className="magazine-strip-rule" aria-hidden="true" />
          {latest && <span>آخرین به‌روزرسانی: {latest}</span>}
          <Link to="/" className="magazine-strip-back">
            بازگشت به منویو
            <ArrowLeft size={13} />
          </Link>
        </div>
        <div className="magazine-bar">
          <Brand />
          <nav className="magazine-nav" aria-label="بخش‌های مجله">
            <NavLink to="/blog" end>
              همهٔ مقاله‌ها
            </NavLink>
            {categories.map(([category, slug]) => (
              <NavLink key={slug} to={`/blog/category/${slug}`}>
                {category}
              </NavLink>
            ))}
          </nav>
          <div className="magazine-tools">
            <label className="magazine-search">
              <Search size={15} />
              <span className="sr-only">جست‌وجو در مجله</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجو در مقاله‌ها"
              />
            </label>
            <Link className="button primary magazine-cta" to="/">
              ورود به منویو
              <ArrowLeft size={15} />
            </Link>
            <button
              className="icon-button magazine-menu-button"
              aria-label={menu ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menu}
              onClick={() => setMenu((open) => !open)}
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {query.trim() && (
          <div className="magazine-results" role="status">
            {results.length ? (
              results.map((article) => (
                <Link key={article.slug} to={`/blog/${article.slug}`}>
                  <span>{article.title}</span>
                  <small>{article.category}</small>
                </Link>
              ))
            ) : (
              <p>مقاله‌ای با این عبارت پیدا نشد.</p>
            )}
          </div>
        )}

        {menu && (
          <nav className="magazine-mobile-nav" aria-label="منوی مجله در موبایل">
            <Link to="/blog">همهٔ مقاله‌ها</Link>
            {categories.map(([category, slug]) => (
              <Link key={slug} to={`/blog/category/${slug}`}>
                {category}
              </Link>
            ))}
            <Link to="/">بازگشت به منویو</Link>
          </nav>
        )}
      </header>

      <main id="magazine-main" tabIndex={-1} className="magazine-main">
        <Outlet />
      </main>

      <footer className="magazine-footer">
        <div>
          <Brand />
          <p>
            مجلهٔ منویو؛ راهنماها و نگاه‌های کاربردی دربارهٔ استفادهٔ آگاهانه از
            هوش مصنوعی در آموزش. هر مقاله پیش از انتشار بازبینی تحریریه می‌شود.
          </p>
        </div>
        <nav aria-label="بخش‌های مجله">
          <h2>مجله</h2>
          <Link to="/blog">همهٔ مقاله‌ها</Link>
          {categories.map(([category, slug]) => (
            <Link key={slug} to={`/blog/category/${slug}`}>
              {category}
            </Link>
          ))}
        </nav>
        <nav aria-label="منویو">
          <h2>منویو</h2>
          <Link to="/">معرفی محصول</Link>
          <Link to="/tools">ابزارهای هوشمند</Link>
          <Link to="/help">مرکز راهنما</Link>
          <Link to="/about">دربارهٔ منویو</Link>
        </nav>
        <small className="magazine-footer-note">
          {section ? `در حال مطالعه: ${section.title}` : "مجلهٔ منویو"}
        </small>
        <div className="magazine-wordmark" dir="ltr" aria-hidden="true">
          Journal
        </div>
      </footer>
    </div>
  )
}
