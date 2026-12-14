import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import {
  ArrowLeft,
  ArrowUpLeft,
  BookMarked,
  BookOpen,
  Check,
  Clock3,
  Compass,
  GraduationCap,
  Layers,
  ListChecks,
  Menu,
  PenLine,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react"
import Brand from "../components/Brand"
import { articles } from "../data/articles"
import { tools } from "../data/catalog"
import { scrollToId } from "../utils"
import { usePageMeta } from "../app/meta"
import ProductWindow from "../components/ProductWindow"
import { assetUrl } from "../assets"

/**
 * Every destination in the product, grouped the way a visitor would look for
 * it. The landing page is the only entry point a search engine can index, so
 * this map is what makes the rest of the site reachable from one place.
 */
const sitemapGroups = [
  {
    title: "محصول",
    links: [
      { to: "/tools", label: "ابزارهای هوشمند", note: "شش دستیار آموزشی" },
      { to: "/courses", label: "مسیرهای یادگیری", note: "سرفصل و تمرین" },
      { to: "/resources", label: "کتابخانه محتوا", note: "قالب و محتوای من" },
      { to: "/history", label: "تاریخچه فعالیت‌ها", note: "کارهای این نشست" },
    ],
  },
  {
    title: "فضای کار",
    links: [
      { to: "/dashboard", label: "داشبورد", note: "خلاصهٔ فضای کار" },
      { to: "/settings", label: "تنظیمات حساب", note: "اطلاعات و ترجیحات" },
      { to: "/pricing", label: "پلن‌ها و اشتراک", note: "ساختار پیشنهادی" },
      { to: "/login", label: "ورود و ثبت‌نام", note: "پیش‌نمایش فرم" },
    ],
  },
  {
    title: "منابع",
    links: [
      { to: "/blog", label: "مجله منویو", note: "مقاله و راهنما" },
      { to: "/help", label: "مرکز راهنما", note: "پرسش‌های پرتکرار" },
      { to: "/about", label: "دربارهٔ منویو", note: "چرا ساخته شد" },
      { to: "/contact", label: "تماس با ما", note: "کانال‌های واقعی" },
    ],
  },
  {
    title: "اعتماد و حقوق",
    links: [
      { to: "/privacy", label: "حریم خصوصی", note: "داده‌ها کجا می‌روند" },
      { to: "/terms", label: "شرایط استفاده", note: "مرزهای مسئولیت" },
      { to: "/welcome", label: "معرفی محصول", note: "همین صفحه" },
    ],
  },
]

const problems = [
  {
    icon: Clock3,
    title: "آماده‌سازی، وقت تدریس را می‌خورد",
    text: "نوشتن طرح درس و سؤال، بیشتر از خودِ کلاس زمان می‌برد.",
  },
  {
    icon: ListChecks,
    title: "طراحی تمرین و آزمون، هر بار از صفر",
    text: "ساختن سؤال و بارم‌بندی، کار تکراری و خطاپذیر است.",
  },
  {
    icon: Layers,
    title: "ابزارها پراکنده‌اند",
    text: "یک فایل برای درس، یکی برای آزمون، یکی برای تمرین؛ هیچ‌کدام کنار هم نیستند.",
  },
  {
    icon: Target,
    title: "هدف یادگیری گم می‌شود",
    text: "وقتی ساختار روشن نباشد، فعالیت کلاس به هدف درس وصل نمی‌شود.",
  },
]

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

const benefits = [
  {
    icon: Zap,
    title: "شروع سریع‌تر",
    text: "از یک موضوع تا ساختار اولیه، در چند دقیقه و نه چند ساعت.",
  },
  {
    icon: Target,
    title: "هدف روشن در هر فعالیت",
    text: "هر خروجی با هدف یادگیری، مخاطب و زمان شروع می‌شود.",
  },
  {
    icon: Layers,
    title: "یک فضای کار، نه چند فایل",
    text: "درس، آزمون، تمرین و پروژه در یک کتابخانه کنار هم می‌نشینند.",
  },
  {
    icon: TrendingUp,
    title: "بازبینی، بخشی از فرایند",
    text: "چک‌لیست کیفیت و محدودیت‌ها همراه خروجی می‌آیند تا بازبینی جا نیفتد.",
  },
  {
    icon: ShieldCheck,
    title: "تصمیم نهایی با مدرس",
    text: "هیچ خروجی بدون بررسی تخصصی برای کلاس استفاده نمی‌شود.",
  },
]

const faqs = [
  [
    "منویو چیست؟",
    "منویو یک فضای کار فارسی برای مدرسان است: شش ابزار برای طراحی درس، تولید محتوا، آزمون، تمرین، پروژه و بازبینی، به‌همراه یک کتابخانه برای نگه‌داری خروجی‌ها.",
  ],
  [
    "منویو برای چه کسانی مناسب است؟",
    "معلمان و دبیران، مدرسان و مربیان، مدرسان دوره‌های آنلاین، سازندگان محتوای آموزشی و مدیران مجموعه‌های آموزشی که می‌خواهند آماده‌سازی را منظم‌تر کنند.",
  ],
  [
    "چه ابزارهایی ارائه می‌دهد؟",
    "شش ابزار: طراح درس هوشمند، تولید محتوای آموزشی، سازنده آزمون، طراحی تمرین و تکلیف، طراح پروژه آموزشی و بازبینی محتوای درسی. هر شش ابزار در صفحهٔ ابزارها فهرست شده‌اند.",
  ],
  [
    "چگونه می‌توانم استفاده کنم؟",
    "بدون ثبت‌نام وارد فضای کار شوید، یک ابزار انتخاب کنید، موضوع و تنظیمات را بنویسید و خروجی را ویرایش و دانلود کنید. در نسخهٔ فعلی حساب واقعی و پرداخت فعال نیست.",
  ],
  [
    "آیا به دانش تخصصی هوش مصنوعی نیاز دارم؟",
    "نه. فرم‌ها با زبان ساده طراحی شده‌اند و برای هر ابزار نمونهٔ موضوع آماده وجود دارد. اگر اتصال مدل فعال شود، همان فرم‌ها بدون تغییر کار می‌کنند.",
  ],
  [
    "آیا روی موبایل هم کار می‌کند؟",
    "بله. منو، فرم‌ها و کارت‌ها برای صفحه‌های کوچک طراحی شده‌اند و خروجی پس از ساخت به دید شما می‌آید.",
  ],
  [
    "چگونه با پشتیبانی ارتباط بگیرم؟",
    "در نسخهٔ فعلی تنها کانال فعال، ثبت Issue در مخزن پروژه است. صفحهٔ تماس با ما فهرست کانال‌های فعال و فعال‌نشده را با همین صراحت نشان می‌دهد.",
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
      trimmed ? `/tools/${toolId}?topic=${encodeURIComponent(trimmed)}` : `/tools/${toolId}`,
    )
  }

  usePageMeta({
    title: "Menvio | دستیار هوشمند طراحی و تولید محتوای آموزشی",
    description:
      "منویو؛ دستیار هوشمند طراحی و تولید محتوای آموزشی. شش ابزار طرح درس، محتوا، آزمون، تمرین و پروژه در یک فضای کار فارسی؛ شروع بدون ثبت‌نام.",
    noindex: false,
  })

  return (
    <div className="welcome-page" dir="rtl">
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
      <header className="welcome-header">
        <Brand />
        <nav className="welcome-nav" aria-label="منوی معرفی">
          <a href="#capabilities" onClick={(e) => { e.preventDefault(); scrollToId("capabilities") }}>قابلیت‌ها</a>
          <Link to="/tools">ابزارها</Link>
          <a href="#how" onClick={(e) => { e.preventDefault(); scrollToId("how") }}>نحوهٔ کار</a>
          <Link to="/blog">مجله</Link>
          <Link to="/help">راهنما</Link>
          <Link to="/about">درباره</Link>
        </nav>
        {/* Below 1000px the inline nav is hidden; the same destinations stay
            reachable through this native menu. */}
        <details className="welcome-menu">
          <summary aria-label="منوی صفحه">
            <Menu size={18} />
            منو
          </summary>
          <div>
            <a href="#capabilities" onClick={(e) => { e.preventDefault(); scrollToId("capabilities") }}>قابلیت‌ها</a>
            <Link to="/tools">ابزارهای هوشمند</Link>
            <a href="#how" onClick={(e) => { e.preventDefault(); scrollToId("how") }}>نحوهٔ کار</a>
            <a href="#audience" onClick={(e) => { e.preventDefault(); scrollToId("audience") }}>مخاطبان</a>
            <a href="#sitemap" onClick={(e) => { e.preventDefault(); scrollToId("sitemap") }}>همهٔ بخش‌ها</a>
            <Link to="/courses">مسیرهای یادگیری</Link>
            <Link to="/blog">مجله</Link>
            <Link to="/pricing">پلن‌ها</Link>
            <Link to="/help">راهنما</Link>
            <Link to="/about">درباره</Link>
            <Link to="/login">ورود</Link>
          </div>
        </details>
        <div className="welcome-actions">
          <Link className="welcome-login" to="/login">ورود</Link>
          <Link to="/dashboard" className="button primary">
            شروع بدون ثبت‌نام
            <ArrowLeft size={16} />
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* ۱ · Hero */}
        <section className="welcome-hero">
          <div className="hero-backdrop" aria-hidden="true">
            <picture>
              <source
                srcSet={assetUrl("/images/hero-orb.webp")}
                type="image/webp"
              />
              <img
                src={assetUrl("/images/hero-orb.jpg")}
                alt=""
                width={1024}
                height={1024}
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
          <span className="eyebrow">
            <Sparkles size={16} />
            شش ابزار، یک فضای کار
          </span>
          <h1>
            دستیار هوشمند شما برای
            <br />
            طراحی و تولید محتوای آموزشی
          </h1>
          <p>
            شش ابزار برای طرح درس، تولید محتوا، آزمون، تمرین، پروژه و بازبینی —
            در یک فضای کار فارسی. یک موضوع بنویسید و خروجی قابل ویرایش را
            همین‌جا ببینید.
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
              <Sparkles size={17} />
              ادامه و ویرایش
            </button>
          </form>
          <span className="welcome-note">
            <ShieldCheck size={15} />
            بدون ثبت‌نام؛ نمونه با الگوی محلی ساخته می‌شود و به سرویس هوش
            مصنوعی ارسال نمی‌شود.
          </span>
          <div className="hero-visual">
            <ProductWindow variant="tool" toolId={toolId} topic={topic} />
          </div>
          <div className="hero-links">
            <Link to="/dashboard" className="button secondary">
              ورود به فضای کار
              <ArrowLeft size={16} />
            </Link>
            <Link to="/tools" className="text-link">
              همهٔ شش ابزار
              <ArrowLeft size={15} />
            </Link>
          </div>
        </section>

        {/* ۲ · مسئله و راه‌حل */}
        <section id="problem" className="landing-problem">
          <div className="landing-section-head">
            <span className="eyebrow">چرا منویو</span>
            <h2>آماده‌سازی خوب، وقت می‌خواهد؛ وقتِ تدریس را نه.</h2>
            <p>
              این چهار مشکل را از خودِ کار مدرس شروع کرده‌ایم، نه از فهرست
              قابلیت‌ها.
            </p>
          </div>
          <div className="problem-grid">
            {problems.map(({ icon: Icon, title, text }) => (
              <article className="problem-item" key={title}>
                <span className="problem-icon">
                  <Icon size={19} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="solution-panel">
            <span className="icon-tile brand">
              <Sparkles size={22} />
            </span>
            <div>
              <h3>پاسخ منویو: یک مسیر روشن از ایده تا خروجی</h3>
              <p>
                هر ابزار یک گام مشخص از آماده‌سازی را پوشش می‌دهد؛ موضوع، مخاطب
                و هدف را وارد می‌کنید و یک ساختار قابل ویرایش می‌گیرید. خروجی در
                کتابخانه می‌ماند و برای بازبینی و دانلود در دسترس است.
              </p>
            </div>
            <Link className="text-link" to="/tools">
              دیدن ابزارها
              <ArrowLeft size={15} />
            </Link>
          </div>
        </section>

        {/* ۳ · قابلیت‌ها */}
        <section id="capabilities" className="landing-capabilities">
          <div className="landing-section-head">
            <span className="eyebrow">ابزارهایی با هدف روشن</span>
            <h2>شش ابزار، هر کدام یک گام از آماده‌سازی</h2>
            <p>از طراحی یک جلسه تا بازبینی محتوای موجود.</p>
          </div>
          <div className="capability-grid">
            {tools.map((tool) => {
              const Icon = tool.icon
              return (
                <Link
                  to={`/tools/${tool.id}`}
                  className="capability-card"
                  key={tool.id}
                >
                  <div className="capability-top">
                    <span className={`icon-tile ${tool.color}`}>
                      <Icon size={22} />
                    </span>
                    {tool.label && <span className="badge">{tool.label}</span>}
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <span className="capability-benefit">
                    <Check size={14} />
                    {tool.category}
                  </span>
                  <span className="capability-link">
                    شروع ساختن
                    <ArrowLeft size={15} />
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* ۴ · نمایش واقعی محصول */}
        <section id="product" className="landing-product">
          <div className="landing-section-head">
            <span className="eyebrow">محیط واقعی، نه ماکاپ</span>
            <h2>کتابخانه‌ای که خروجی‌ها را نگه می‌دارد</h2>
            <p>
              قالب‌های آماده و محتوایی که می‌سازی، در یک کتابخانه کنار هم
              می‌نشینند. این فهرست، همان قالب‌های واقعی محصول است.
            </p>
          </div>
          <ProductWindow variant="library" />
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
        </section>

        {/* ۵ · نحوهٔ کار */}
        <section id="how" className="how-section">
          <div className="landing-section-head">
            <span className="eyebrow">مسیر استفاده</span>
            <h2>از ایده تا کلاس، در چهار قدم</h2>
          </div>
          <div className="how-grid">
            {[
              [
                "۱",
                "ابزار را انتخاب کنید",
                "از فهرست شش ابزار، گامی را که به آن نیاز دارید بردارید.",
              ],
              [
                "۲",
                "زمینه را بنویسید",
                "موضوع، مخاطب، زمان و هدف یادگیری را وارد کنید.",
              ],
              [
                "۳",
                "خروجی را دریافت کنید",
                "یک ساختار کامل با مراحل، تمرین و ارزیابی دریافت می‌کنید.",
              ],
              [
                "۴",
                "بازبینی و استفاده",
                "ویرایش کنید، صحت علمی را بررسی کنید و نتیجه را دانلود یا نگه دارید.",
              ],
            ].map(([n, title, text]) => (
              <article key={n}>
                <span className="step-number">{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ۶ · مخاطبان */}
        <section id="audience" className="landing-audience">
          <div className="landing-section-head">
            <span className="eyebrow">برای چه کسانی</span>
            <h2>هر نقش، یک استفادهٔ مشخص</h2>
            <p>منویو برای «معلم» به‌طور کلی ساخته نشده؛ برای کارهای مشخص ساخته شده.</p>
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

        {/* ۷ · مزایا */}
        <section id="benefits" className="landing-benefits">
          <div className="landing-section-head">
            <span className="eyebrow">ارزش واقعی</span>
            <h2>چه چیزی تغییر می‌کند</h2>
            <p>بدون آمار ساختگی؛ فقط تغییرهایی که در جریان کار حس می‌شود.</p>
          </div>
          <ul className="benefit-list">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <span className="benefit-index">{index + 1}</span>
                <span className="benefit-icon">
                  <Icon size={18} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ۸ · مجله و منابع */}
        <section id="journal" className="landing-journal">
          <div className="landing-section-head">
            <span className="eyebrow">مجلهٔ منویو</span>
            <h2>راهنمای عملی، نه شعار</h2>
            <p>مقاله‌هایی که از همین دغدغه‌های کلاس شروع می‌شوند.</p>
          </div>
          <div className="journal-grid">
            {articles.map((article) => {
              const Icon = article.icon
              return (
                <Link
                  className="journal-card"
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                >
                  <span className={`journal-art ${article.color}`}>
                    <Icon size={30} strokeWidth={1.4} />
                  </span>
                  <div>
                    <span className="eyebrow">{article.category}</span>
                    <h3>{article.title}</h3>
                    <p>{article.intro}</p>
                    <span className="journal-meta">
                      <Clock3 size={13} />
                      {article.time} دقیقه مطالعه
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
          <Link className="journal-all" to="/blog">
            <BookMarked size={16} />
            همهٔ مقاله‌ها در مجله
            <ArrowLeft size={15} />
          </Link>
        </section>

        {/* ۹ · اعتمادسازی */}
        <section className="trust-section">
          <ShieldCheck size={28} />
          <h2>اعتماد، از شفافیت شروع می‌شود.</h2>
          <p>
            این نسخه، مرجع طراحی تعاملی است. اتصال مدل، حساب واقعی، ذخیره دائمی
            و پرداخت هنوز فعال نیست. کنترل کیفیت و تصمیم آموزشی همیشه در اختیار
            مدرس است.
          </p>
          <div>
            <span>
              <Check size={16} />
              بدون آمار ساختگی
            </span>
            <span>
              <Check size={16} />
              خروجی قابل ویرایش
            </span>
            <span>
              <Check size={16} />
              کنترل در دست شما
            </span>
          </div>
          <Link className="text-link" to="/about">
            دربارهٔ منویو و اصول طراحی
            <ArrowLeft size={15} />
          </Link>
        </section>

        {/* ۱۰ · پرسش‌های پرتکرار */}
        <section className="landing-faq">
          <h2>پیش از شروع</h2>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        {/* ۱۱ · نقشهٔ بخش‌ها */}
        <section id="sitemap" className="landing-sitemap">
          <div className="landing-section-head">
            <span className="eyebrow">نقشهٔ کامل</span>
            <h2>همهٔ بخش‌های منویو، از یک‌جا</h2>
            <p>
              هر صفحه نشانی اختصاصی خودش را دارد؛ می‌توانید مستقیم بازش کنید یا
              به اشتراک بگذاری.
            </p>
          </div>
          <div className="sitemap-grid">
            {sitemapGroups.map((group) => (
              <nav
                className="sitemap-group panel"
                key={group.title}
                aria-label={group.title}
              >
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>
                        <span>{link.label}</span>
                        <small>{link.note}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </section>

        {/* ۱۲ · دعوت پایانی */}
        <section className="landing-cta">
          <Sparkles size={30} />
          <h2>کلاس بعدی تو، می‌تونه متفاوت باشه.</h2>
          <p>یک موضوع انتخاب کنید و ساختار اول را بسازید؛ همه‌چیز قابل ویرایش است.</p>
          <div className="button-row">
            <Link className="button primary" to="/dashboard">
              اولین قدم را بردارید
              <ArrowLeft size={17} />
            </Link>
            <Link className="button secondary" to="/tools/lesson">
              دیدن یک نمونه
            </Link>
          </div>
        </section>
      </main>

      {/* ۱۳ · فوتر */}
      <footer className="welcome-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>
              دستیار هوشمند طراحی و تولید محتوای آموزشی و یادگیری برای مدرسان.
              پیش‌نمایش تعاملی، بدون آمار ساختگی.
            </p>
          </div>
          <nav className="footer-col" aria-label="ابزارها">
            <h3>ابزارها</h3>
            {tools.map((tool) => (
              <Link key={tool.id} to={`/tools/${tool.id}`}>
                {tool.title}
              </Link>
            ))}
          </nav>
          <nav className="footer-col" aria-label="منابع">
            <h3>منابع</h3>
            <Link to="/blog">مجله</Link>
            <Link to="/courses">مسیرهای یادگیری</Link>
            <Link to="/help">مرکز راهنما</Link>
            <Link to="/pricing">پلن‌ها</Link>
          </nav>
          <nav className="footer-col" aria-label="درباره و حقوق">
            <h3>درباره و حقوق</h3>
            <Link to="/about">دربارهٔ منویو</Link>
            <Link to="/contact">تماس با ما</Link>
            <Link to="/privacy">حریم خصوصی</Link>
            <Link to="/terms">شرایط استفاده</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>برای معلم‌ها، مربی‌ها و همه آن‌ها که الهام می‌بخشند.</span>
          <span dir="ltr">
            Menvio © 2026 <i /> نسخه پیش‌نمایش
          </span>
          <Link className="footer-repo" to="/contact">
            راه‌های ارتباط
            <ArrowUpLeft size={14} />
          </Link>
        </div>
      </footer>
    </div>
  )
}
