import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { ArrowLeft, Clock3 } from "lucide-react"
import EmptyState from "../components/EmptyState"
import FilterBar from "../components/FilterBar"
import PageHeading from "../components/PageHeading"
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

  const visibleArticles = articles.filter(
    (article) =>
      (filter === ALL || article.category === filter) &&
      matchesQuery(`${article.title} ${article.intro}`, query),
  )

  return (
    <>
      <PageHeading
        eyebrow="مجله منویو"
        // A category page names its category in the H1; three pages sharing
        // one heading gives an answer engine nothing to tell them apart.
        title={
          filter && filter !== ALL
            ? `مقاله‌های ${filter}`
            : "ایده‌های تازه، برای کلاس‌های فردا"
        }
        description="تجربه‌ها، راهنماها و نگاه‌های کاربردی به آینده آموزش."
      />
      <FilterBar
        tabs={[ALL, ...blogCategories]}
        active={filter}
        onChange={(tab) =>
          navigate(
            tab === ALL
              ? "/blog"
              : `/blog/category/${blogCategorySlugs[tab]}`,
          )
        }
        count={visibleArticles.length}
        countLabel="مقاله"
        query={query}
        onQueryChange={setQuery}
      />
      <div className="articles-grid">
        {visibleArticles.map((article) => {
          const Icon = article.icon
          const featured = article === visibleArticles[0] && filter === ALL && !query
          return (
            <Link
              className={`article-card ${featured ? "featured" : ""}`}
              key={article.slug}
              to={`/blog/${article.slug}`}
            >
              <div className={`article-art ${article.color}`}>
                <Icon size={62} strokeWidth={1} />
                <span dir="ltr">
                  FIELD NOTES / 0{articles.indexOf(article) + 1}
                </span>
              </div>
              <div className="article-card-copy">
                <span className="eyebrow">{article.category}</span>
                <h2>{article.title}</h2>
                <p>{article.intro}</p>
                <div className="article-meta">
                  <span>تحریریه منویو</span>
                  <span>
                    <Clock3 size={13} />
                    {article.time} دقیقه
                  </span>
                </div>
                <span className="text-link">
                  مطالعه مقاله
                  <ArrowLeft size={16} />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
      {!visibleArticles.length && <EmptyState />}
    </>
  )
}
