import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Sparkles } from "lucide-react"
import { articles } from "../data/articles"
import { scrollToId } from "../utils"
import { usePageMeta } from "../app/meta"
import NotFoundPage from "./NotFoundPage"

/**
 * An article is read, not browsed. The header states who wrote it and when,
 * the table of contents follows the section you are in, and the body keeps a
 * measured Persian line length with numbered sections so a long piece stays
 * orientable on a phone.
 */
export default function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  const [active, setActive] = useState(0)

  usePageMeta({
    title: article ? article.title : "مقاله پیدا نشد",
    description: article?.intro,
    noindex: false,
  })

  useEffect(() => {
    if (!article || typeof IntersectionObserver === "undefined") return
    const targets = article.sections
      .map((_, index) => document.getElementById(`part-${index}`))
      .filter((node): node is HTMLElement => Boolean(node))
    if (!targets.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActive(Number(visible[0].target.id.replace("part-", "")))
        }
      },
      { rootMargin: "-110px 0px -62% 0px", threshold: 0 },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [article])

  if (!article) return <NotFoundPage />

  return (
    <>
      <Link className="back-link" to="/blog">
        <ArrowRight size={16} />
        بازگشت به مجله
      </Link>
      <header className="article-header">
        <span className="article-kicker">
          <i aria-hidden="true" />
          {article.category}
        </span>
        <h1>{article.title}</h1>
        <p className="article-standfirst">{article.intro}</p>
        <div className="article-byline">
          <span className="avatar small">
            <BookOpen size={18} />
          </span>
          <strong>تحریریه منویو</strong>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>
            <Clock3 size={14} />
            {article.time} دقیقه مطالعه
          </span>
        </div>
      </header>
      <div className="reading-layout">
        <aside className="article-toc" aria-label="فهرست مطالب">
          <strong>در این مقاله می‌خوانید</strong>
          <ol>
            {article.sections.map((s, i) => (
              <li key={s.title}>
                <a
                  href={`#part-${i}`}
                  className={active === i ? "active" : ""}
                  aria-current={active === i ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(`part-${i}`)
                  }}
                >
                  <span aria-hidden="true" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <article className="article-body">
          {article.sections.map((s, i) => (
            <section id={`part-${i}`} key={s.title}>
              <h2>{s.title}</h2>
              {s.text.split("\n").map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </section>
          ))}
          <aside className="takeaway">
            <span>
              <Sparkles size={19} />
              خلاصه کاربردی
            </span>
            <p>{article.takeaway}</p>
          </aside>
          <div className="article-endnote">
            این مقاله راهنمای عملی تحریریه است و جایگزین سیاست‌های آموزشی مؤسسه
            یا قضاوت تخصصی مدرس نیست.
          </div>
          <div className="article-next">
            <Link to="/tools" className="button primary">
              حالا یک ایده را امتحان کن
              <ArrowLeft size={17} />
            </Link>
            <Link to="/blog" className="text-link">
              مقاله‌های بیشتر
              <ArrowLeft size={15} />
            </Link>
          </div>
        </article>
      </div>
      <section className="related-articles" aria-labelledby="related-heading">
        <h2 id="related-heading">ادامه این گفت‌وگو</h2>
        <ul>
          {articles
            .filter((a) => a.slug !== slug)
            .map((a, index) => (
              <li key={a.slug}>
                <Link to={`/blog/${a.slug}`}>
                  <span className="related-index" aria-hidden="true" dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="related-copy">
                    <small>{a.category}</small>
                    <span>{a.title}</span>
                  </span>
                  <ArrowLeft size={19} />
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}
