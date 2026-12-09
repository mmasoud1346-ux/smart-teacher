import { Link, useParams } from "react-router"
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Sparkles } from "lucide-react"
import { articles } from "../data/articles"
import { scrollToId } from "../utils"
import { usePageMeta } from "../app/meta"
import NotFoundPage from "./NotFoundPage"

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)
  usePageMeta({
    title: article ? article.title : "مقاله پیدا نشد",
    description: article?.intro,
    noindex: false,
  })
  if (!article) return <NotFoundPage />
  const Icon = article.icon
  return (
    <>
      <Link className="back-link" to="/blog">
        <ArrowRight size={16} />
        بازگشت به مجله
      </Link>
      <header className="article-header">
        <span className="badge">{article.category}</span>
        <h1>{article.title}</h1>
        <p>{article.intro}</p>
        <div className="article-byline">
          <span className="avatar small">
            <BookOpen size={18} />
          </span>
          <strong>تحریریه منویو</strong>
          <span>{article.date}</span>
          <span>
            <Clock3 size={14} />
            {article.time} دقیقه مطالعه
          </span>
        </div>
      </header>
      <div className={`article-cover ${article.color}`}>
        <Icon size={96} strokeWidth={1} />
        <span dir="ltr">
          SMARTER TEACHING.
          <br />
          HUMAN AT HEART.
        </span>
        <Sparkles size={32} />
      </div>
      <div className="reading-layout">
        <aside className="article-toc">
          <strong>در این مقاله می‌خوانید</strong>
          {article.sections.map((s, i) => (
            <a
              href={`#part-${i}`}
              key={s.title}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(`part-${i}`)
              }}
            >
              {s.title}
            </a>
          ))}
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
          <Link to="/tools" className="button primary">
            حالا یک ایده را امتحان کن
            <ArrowLeft size={17} />
          </Link>
        </article>
      </div>
      <section className="related-articles">
        <h2>ادامه این گفت‌وگو</h2>
        {articles
          .filter((a) => a.slug !== slug)
          .map((a) => (
            <Link key={a.slug} to={`/blog/${a.slug}`}>
              <span>{a.title}</span>
              <ArrowLeft size={19} />
            </Link>
          ))}
      </section>
    </>
  )
}
