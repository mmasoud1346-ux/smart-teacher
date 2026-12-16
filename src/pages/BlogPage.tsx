import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { ArrowLeft, Clock3, Search } from "lucide-react"
import EmptyState from "../components/EmptyState"
import { usePageMeta } from "../app/meta"
import { articles, blogCategorySlugs } from "../data/articles"
import { matchesQuery } from "../utils"
import NotFoundPage from "./NotFoundPage"

const ALL = "همه"
const blogCategories = [...new Set(articles.map((article) => article.category))]

/**
 * Readable slugs for the category pages, so `/blog/category/ai-future` is a
 * real address instead of an in-page-only filter.
 */
const slugCategories = Object.fromEntries(
  Object.entries(blogCategorySlugs).map(([category, slug]) => [slug, category]),
)

/**
 * The magazine front page is an editorial layout, not a card grid: one
 * featured story, a dated list of the rest, and the topic collections. Cards
 * make every article look equally important, which is the opposite of what a
 * publication's front page should say.
 */
export default function BlogPage() {
  const { category } = useParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")

  const filter = category ? slugCategories[category] : ALL
  usePageMeta({
    title: filter && filter !== ALL ? `مجله منویو؛ ${filter}` : "مجله منویو",
    description:
      "تجربه‌ها، راهنماها و نگاه‌های کاربردی به آینده آموزش برای مدرسان.",
    noindex: false,
  })

  if (!filter) return <NotFoundPage />

  const visible = articles.filter(
    (article) =>
      (filter === ALL || article.category === filter) &&
      matchesQuery(`${article.title} ${article.intro} ${article.category}`, query),
  )
  const onFrontPage = filter === ALL && !query.trim()
  const featured = onFrontPage ? visible[0] : undefined
  const rest = featured ? visible.slice(1) : visible

  return (
    <div className="magazine-editorial">
      {onFrontPage ? (
        <header className="magazine-hero">
          <div className="magazine-hero-copy">
            <span className="magazine-kicker">
              <i aria-hidden="true" />
              مجلهٔ منویو
            </span>
            <h1>ایده‌های تازه، برای کلاس‌های فردا</h1>
            <p className="magazine-hero-lead">
              راهنماهای عملی دربارهٔ استفادهٔ آگاهانه از هوش مصنوعی در تدریس؛
              نوشته و بازبینی‌شده برای مدرسی که تصمیم نهایی با اوست.
            </p>
            <div className="magazine-hero-meta">
              <span>{visible.length} مقاله</span>
              <span aria-hidden="true">·</span>
              <span>آخرین مقاله: {articles[0]?.date}</span>
            </div>
          </div>
          <div className="magazine-hero-mark" aria-hidden="true" dir="ltr">
            Journal
          </div>
        </header>
      ) : (
        <header className="magazine-hero compact">
          <span className="eyebrow">مجلهٔ منویو</span>
          <h1>{filter === ALL ? "همهٔ مقاله‌ها" : `مقاله‌های ${filter}`}</h1>
        </header>
      )}

      <div className="magazine-controls">
        <label className="magazine-search-inline">
          <Search size={15} />
          <span className="sr-only">جست‌وجو در مقاله‌ها</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جست‌وجو در مقاله‌ها"
          />
        </label>
        <nav className="magazine-chips" aria-label="دسته‌بندی مقاله‌ها">
          <button
            type="button"
            className={filter === ALL ? "active" : ""}
            onClick={() => navigate("/blog")}
          >
            همه
          </button>
          {blogCategories.map((item) => (
            <button
              type="button"
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => navigate(`/blog/category/${blogCategorySlugs[item]}`)}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      {featured && (
        <article className="magazine-featured">
          <div className="magazine-featured-copy">
            <span className="magazine-kicker">
              <i aria-hidden="true" />
              مقالهٔ منتخب
            </span>
            <h2>
              <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
            </h2>
            <p>{featured.intro}</p>
            <div className="magazine-byline">
              <span>{featured.category}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.date}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-icon">
                <Clock3 size={13} />
                {featured.time} دقیقه
              </span>
            </div>
            <Link className="magazine-read-link" to={`/blog/${featured.slug}`}>
              ادامهٔ مطلب
              <ArrowLeft size={16} />
            </Link>
          </div>
          <div className={`magazine-featured-art ${featured.color}`} aria-hidden="true">
            <span className="magazine-art-top" dir="ltr">
              Journal / 01
            </span>
            <strong>{featured.category}</strong>
            <span className="magazine-art-time">
              <Clock3 size={14} />
              {featured.time} دقیقه مطالعه
            </span>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <section className="magazine-latest" aria-labelledby="latest-heading">
          <h2 id="latest-heading" className="magazine-section-title">
            {featured ? "تازه‌های مجله" : "مقاله‌ها"}
          </h2>
          <ul className="magazine-list">
            {rest.map((article, index) => (
              <li key={article.slug}>
                <Link to={`/blog/${article.slug}`} className="magazine-row">
                  <span className="magazine-row-index" aria-hidden="true" dir="ltr">
                    {String(index + (featured ? 2 : 1)).padStart(2, "0")}
                  </span>
                  <span className="magazine-row-copy">
                    <span className="magazine-row-category">{article.category}</span>
                    <strong>{article.title}</strong>
                    <span className="magazine-row-intro">{article.intro}</span>
                    <span className="magazine-byline">
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-icon">
                        <Clock3 size={13} />
                        {article.time} دقیقه
                      </span>
                    </span>
                  </span>
                  <ArrowLeft size={18} className="magazine-row-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!visible.length && <EmptyState />}

      {onFrontPage && (
        <section className="magazine-collections" aria-labelledby="collections-heading">
          <h2 id="collections-heading" className="magazine-section-title">
            موضوع‌ها
          </h2>
          <div className="magazine-collection-grid">
            {Object.entries(blogCategorySlugs).map(([name, slug]) => {
              const count = articles.filter((article) => article.category === name).length
              return (
                <Link key={slug} to={`/blog/category/${slug}`} className="magazine-collection">
                  <strong>{name}</strong>
                  <span>{count} مقاله</span>
                  <ArrowLeft size={16} aria-hidden="true" />
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
