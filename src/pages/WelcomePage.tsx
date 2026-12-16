import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  Clock3,
  Compass,
  GraduationCap,
  PenLine,
  ShieldCheck,
  Users,
} from "lucide-react"
import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import { articles } from "../data/articles"
import { tools } from "../data/catalog"
import { usePageMeta } from "../app/meta"
import {
  PRODUCT_DESCRIPTION,
  PRODUCT_FAQS,
  PRODUCT_TITLE,
} from "../app/product"
import ProductWindow from "../components/ProductWindow"

/**
 * One entry per role, not per feature: each line says what that person makes
 * with the product. The first item is wider in the layout and carries the
 * main audience.
 */
const audiences = [
  {
    icon: BookOpen,
    title: "معلمان و دبیران",
    text: "طرح درس روزانه و آزمون‌های هم‌راستا با هدف فصل، در زمان کمتر.",
  },
  {
    icon: Users,
    title: "مدرسان و مربیان",
    text: "تمرین‌های سه‌سطحی و بازخورد ساختاریافته برای گروه‌های متفاوت.",
  },
  {
    icon: Compass,
    title: "مدرسان دوره‌های آنلاین",
    text: "محتوای جلسه، سرفصل و تمرین، آمادهٔ بازبینی و انتشار.",
  },
  {
    icon: PenLine,
    title: "سازندگان محتوای آموزشی",
    text: "چارچوب تولید محتوا با معیار کیفیت و بازبینی، نه متن خام.",
  },
  {
    icon: GraduationCap,
    title: "مدیران مجموعه‌های آموزشی",
    text: "یک زبان مشترک برای طراحی درس در تیم، با ساختار قابل بررسی.",
  },
]

const steps = [
  [
    "۰۱",
    "ابزار را انتخاب کنید",
    "از فهرست شش ابزار، گامی را که به آن نیاز دارید بردارید.",
  ],
  [
    "۰۲",
    "زمینه را بنویسید",
    "موضوع، مخاطب، زمان و هدف یادگیری را وارد کنید.",
  ],
  [
    "۰۳",
    "خروجی را بگیرید",
    "ساختاری کامل با مراحل، تمرین و ارزیابی از موتور محلی ساخته می‌شود.",
  ],
  [
    "۰۴",
    "بازبینی و استفاده",
    "ویرایش کنید، صحت علمی را بررسی کنید و نتیجه را دانلود یا در کتابخانه نگه دارید.",
  ],
]

export default function WelcomePage() {
  const navigate = useNavigate()
  const [topic, setTopic] = useState("")
  const [toolId, setToolId] = useState(tools[0].id)

  /**
   * The hero is a real entry point, not a banner: the preview beside it is
   * built by the same local engine the tool page uses, and submitting carries
   * the typed topic into the editor instead of dropping the visitor on an
   * empty form.
   */
  const startWithTopic = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = topic.trim()
    navigate(
      trimmed
        ? `/tools/${toolId}?topic=${encodeURIComponent(trimmed)}`
        : `/tools/${toolId}`,
    )
  }

  usePageMeta({
    title: PRODUCT_TITLE,
    description: PRODUCT_DESCRIPTION,
    noindex: false,
  })

  const [featured, ...rest] = articles

  return (
    <div className="welcome-page m-v2" dir="rtl">
      <a
        href="#main-content"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById("main-content")?.focus()
        }}
      >
        رفتن به محتوای اصلی
      </a>
      <SiteHeader variant="landing" />

      <main id="main-content" tabIndex={-1}>
        {/* ۱ · Hero: what the product is, the problem it solves and a real preview */}
        <section className="welcome-hero">
          <div className="hero-copy-col">
            <span className="eyebrow hero-kicker">
              <i aria-hidden="true" />
              فضای کار معلم برای طراحی درس و تولید محتوا
            </span>
            <h1>
              از یک موضوع،
              <br />
              تا <span>طرح درس</span> و محتوای کلاس.
            </h1>
            <p className="hero-lead">
              منویو فضای کار فارسی معلم است: شش ابزار برای طراحی طرح درس،
              تولید محتوای آموزشی، ساخت آزمون و تمرین، پروژه و بازبینی. موضوع
              را بنویسید و خروجی ساختاریافتهٔ قابل ویرایش را همین‌جا ببینید.
            </p>
            <form className="hero-start" onSubmit={startWithTopic}>
              <label className="sr-only" htmlFor="hero-topic">
                موضوع آموزشی
              </label>
              <input
                id="hero-topic"
                value={topic}
                maxLength={120}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="موضوع درس؛ مثلاً چرخه آب و نقش آن در طبیعت"
              />
              <label className="sr-only" htmlFor="hero-tool">
                ابزار
              </label>
              <select
                id="hero-tool"
                value={toolId}
                onChange={(event) => setToolId(event.target.value)}
              >
                {tools.map((tool) => (
                  <option key={tool.id} value={tool.id}>
                    {tool.title}
                  </option>
                ))}
              </select>
              <button className="button primary" type="submit">
                ادامه و ویرایش
                <ArrowLeft size={17} />
              </button>
            </form>
            <span className="welcome-note">
              <ShieldCheck size={15} />
              بدون ثبت‌نام؛ نمونه با الگوی محلی ساخته می‌شود و به سرویس هوش
              مصنوعی ارسال نمی‌شود.
            </span>
            <div className="hero-links">
              <Link to="/tools" className="text-link">
                همهٔ شش ابزار
                <ArrowLeft size={15} />
              </Link>
              <Link to="/dashboard" className="text-link">
                ورود به فضای کار
                <ArrowLeft size={15} />
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <span className="hero-stage-label">
              <i aria-hidden="true" />
              نمونهٔ زنده با الگوی محلی
            </span>
            <div className="hero-window">
              <ProductWindow variant="tool" toolId={toolId} topic={topic} />
            </div>
            <span className="hero-stage-caption">
              با هر تغییرِ موضوع یا ابزار، این پیش‌نمایش از همان موتور محلیِ
              صفحهٔ ابزارها دوباره ساخته می‌شود.
            </span>
          </div>
        </section>

        {/* ۲ · Workflow: from topic to finished output */}
        <section id="how" className="how-section chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۱ — گردش کار</span>
            <h2>از موضوع تا خروجی، در چهار قدم</h2>
            <p>
              آماده‌سازی خوب وقت می‌گیرد و وقتِ تدریس را می‌خورد. منویو این
              مسیر را کوتاه می‌کند: هر ابزار یک گام مشخص از آماده‌سازی را
              برمی‌دارد و یک ساختار قابل ویرایش تحویل می‌دهد.
            </p>
          </div>
          <div className="how-grid">
            {steps.map(([n, title, text]) => (
              <article key={n}>
                <span className="step-number">{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ۳ · The six tools */}
        <section id="capabilities" className="landing-capabilities chapter">
          <div className="capabilities-layout">
            <div className="capabilities-aside">
              <span className="chapter-label">۰۲ — جعبه‌ابزار</span>
              <h2>شش ابزار، هر کدام یک گام از آماده‌سازی</h2>
              <p>
                از طراحی طرح درس تا تولید محتوای آموزشی و ساخت آزمون. هر ابزار
                فرم مخصوص خودش را دارد و خروجی‌اش با قالب همان کار ساخته
                می‌شود.
              </p>
              <Link to="/tools" className="text-link">
                دیدن صفحهٔ ابزارها
                <ArrowLeft size={15} />
              </Link>
            </div>
            <ol className="tool-shelf">
              {tools.map((tool, index) => {
                const Icon = tool.icon
                return (
                  <li key={tool.id}>
                    <Link to={`/tools/${tool.id}`} className="tool-row">
                      <span className="tool-row-index" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <span className={`tool-row-icon icon-tile ${tool.color}`}>
                        <Icon size={21} />
                      </span>
                      <span className="tool-row-copy">
                        <span className="tool-row-title">
                          {tool.title}
                          {tool.label && <span className="badge">{tool.label}</span>}
                        </span>
                        <span className="tool-row-desc">{tool.desc}</span>
                        <span className="tool-row-out">
                          خروجی: {tool.outputs[0]}
                        </span>
                      </span>
                      <span className="tool-row-meta">
                        {tool.category}
                        <ArrowLeft size={16} />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* ۴ · Who it is for */}
        <section id="audience" className="landing-audience chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۳ — برای چه کسانی</span>
            <h2>هر نقش، یک استفادهٔ مشخص</h2>
            <p>
              منویو برای «معلم» به‌طور کلی ساخته نشده؛ برای کارهای مشخص هر نقش
              ساخته شده است.
            </p>
          </div>
          <div className="audience-grid">
            {audiences.map(({ icon: Icon, title, text }) => (
              <article className="audience-item" key={title}>
                <span className="audience-icon">
                  <Icon size={19} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ۵ · Library and real outputs */}
        <section id="product" className="landing-product chapter">
          <div className="product-layout">
            <div className="product-copy">
              <span className="chapter-label">۰۴ — کتابخانه</span>
              <h2>هر چه ساخته می‌شود، یک‌جا می‌ماند</h2>
              <p>
                قالب‌های آماده و محتوایی که در همین نشست ساخته می‌شوند در یک
                کتابخانه کنار هم می‌نشینند. این فهرست، همان قالب‌های واقعی
                محصول است؛ فایل متنی که می‌توانید دانلود کنید و در هر
                ویرایشگری باز کنید.
              </p>
              <ul className="product-facts">
                <li>
                  <Check size={16} />
                  قالب‌های متنی واقعی، نه تصویر
                </li>
                <li>
                  <Check size={16} />
                  خروجی‌ها در همین نشست نگه داشته می‌شوند
                </li>
                <li>
                  <Check size={16} />
                  ویرایش و دانلود، بدون حساب کاربری
                </li>
              </ul>
              <div className="product-window-actions">
                <Link to="/resources" className="button primary">
                  بازکردن کتابخانه
                  <ArrowLeft size={16} />
                </Link>
                <Link to="/tools/lesson" className="text-link">
                  امتحان طراح درس
                  <ArrowLeft size={15} />
                </Link>
              </div>
            </div>
            <div className="product-stage">
              <ProductWindow variant="library" />
            </div>
          </div>
        </section>

        {/* ۶ · Magazine */}
        <section id="journal" className="landing-journal chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۵ — مجلهٔ منویو</span>
            <h2>راهنمای عملی، نه شعار</h2>
            <p>مقاله‌هایی که از دغدغه‌های واقعی کلاس شروع می‌شوند.</p>
          </div>
          <div className="journal-editorial">
            <Link className="journal-feature" to={`/blog/${featured.slug}`}>
              <span className="journal-feature-kicker">{featured.category}</span>
              <h3>{featured.title}</h3>
              <p>{featured.intro}</p>
              <span className="journal-meta">
                <Clock3 size={14} />
                {featured.time} دقیقه مطالعه
                <ArrowLeft size={15} />
              </span>
            </Link>
            <ul className="journal-list">
              {rest.map((article) => {
                const Icon = article.icon
                return (
                  <li key={article.slug}>
                    <Link to={`/blog/${article.slug}`}>
                      <span className={`journal-art ${article.color}`}>
                        <Icon size={24} strokeWidth={1.4} />
                      </span>
                      <span className="journal-list-copy">
                        <span className="eyebrow">{article.category}</span>
                        <strong>{article.title}</strong>
                        <span className="journal-meta">
                          <Clock3 size={13} />
                          {article.time} دقیقه مطالعه
                        </span>
                      </span>
                      <ArrowLeft size={16} />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
          <Link className="journal-all" to="/blog">
            <BookMarked size={16} />
            همهٔ مقاله‌ها در مجله
            <ArrowLeft size={15} />
          </Link>
        </section>

        {/* ۷a · Honesty strip */}
        <section className="trust-section">
          <ShieldCheck size={26} />
          <div>
            <h2>اعتماد، از شفافیت شروع می‌شود.</h2>
            <p>
              این نسخه، مرجع طراحی تعاملی است. اتصال مدل هوش مصنوعی، حساب
              واقعی، ذخیرهٔ دائمی و پرداخت هنوز فعال نیست. کنترل کیفیت و تصمیم
              آموزشی همیشه در اختیار مدرس است.
            </p>
          </div>
          <ul>
            <li>
              <Check size={16} />
              بدون آمار ساختگی
            </li>
            <li>
              <Check size={16} />
              خروجی قابل ویرایش
            </li>
            <li>
              <Check size={16} />
              تصمیم نهایی با مدرس
            </li>
          </ul>
          <Link className="text-link" to="/about">
            دربارهٔ منویو و اصول طراحی
            <ArrowLeft size={15} />
          </Link>
        </section>

        {/* ۷b · Frequently asked questions (same list as the FAQPage data) */}
        <section id="faq" className="landing-faq chapter">
          <div className="faq-aside">
            <span className="chapter-label">۰۶ — پرسش‌های پرتکرار</span>
            <h2>پیش از شروع</h2>
            <p>
              اگر پاسخ پرسش این‌جا نبود، مرکز راهنما کارکرد هر ابزار را با
              جزئیات توضیح می‌دهد.
            </p>
            <Link to="/help" className="text-link">
              رفتن به مرکز راهنما
              <ArrowLeft size={15} />
            </Link>
          </div>
          <div className="faq-list">
            {PRODUCT_FAQS.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ۷c · Final call to action */}
        <section className="landing-cta">
          <span className="chapter-label">۰۷ — قدم بعدی</span>
          <h2>کلاس بعدی، از همین‌جا شروع می‌شود.</h2>
          <p>
            یک موضوع انتخاب کنید و ساختار اولیه را بسازید؛ همه‌چیز قابل ویرایش
            است.
          </p>
          <div className="button-row">
            <Link className="button primary" to="/dashboard">
              شروع در فضای کار
              <ArrowLeft size={17} />
            </Link>
            <Link className="button secondary" to="/tools/lesson">
              دیدن یک نمونه
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
