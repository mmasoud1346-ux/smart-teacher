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
    title: "تمرین و آزمون، هر بار از صفر",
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
    "چطور شروع کنم؟",
    "بدون ثبت‌نام وارد فضای کار شو، یک ابزار انتخاب کن، موضوع و تنظیمات را بنویس و خروجی را ویرایش و دانلود کن. در نسخهٔ فعلی حساب واقعی و پرداخت فعال نیست.",
  ],
  [
    "به دانش هوش مصنوعی نیاز دارم؟",
    "نه. فرم‌ها با زبان ساده طراحی شده‌اند و برای هر ابزار نمونهٔ موضوع آماده هست. اگر اتصال مدل فعال شود، همین فرم‌ها بدون تغییر کار می‌کنند.",
  ],
  [
    "روی موبایل هم کار می‌کند؟",
    "بله. منو، فرم‌ها و کارت‌ها برای صفحه‌های کوچک طراحی شده‌اند و خروجی بعد از ساخت جلوی چشم تو می‌آید.",
  ],
  [
    "چطور با پشتیبانی در تماس باشم؟",
    "در نسخهٔ فعلی تنها کانال فعال، ثبت Issue در مخزن پروژه است. صفحهٔ تماس با ما فهرست کانال‌های فعال و فعال‌نشده را با همین صراحت نشان می‌دهد.",
  ],
]

const steps = [
  ["۰۱", "ابزار را انتخاب کن", "از فهرست شش ابزار، گامی را که به آن نیاز داری بردار."],
  ["۰۲", "زمینه را بنویس", "موضوع، مخاطب، زمان و هدف یادگیری را وارد کن."],
  ["۰۳", "خروجی را بگیر", "یک ساختار کامل با مراحل، تمرین و ارزیابی می‌گیری."],
  ["۰۴", "بازبینی و استفاده", "ویرایش کن، صحت علمی را بررسی کن و نتیجه را دانلود یا نگه دار."],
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
          <div className="hero-copy-col">
            <span className="eyebrow hero-kicker">
              <i aria-hidden="true" />
              دستیار هوشمند شما برای طراحی و تولید محتوای آموزشی
            </span>
            <h1>
              درس‌هایت را
              <br />
              <span>ساده‌تر</span> آماده کن.
            </h1>
            <p className="hero-lead">
              منویو شش ابزار دارد برای طرح درس، تولید محتوا، آزمون، تمرین،
              پروژه و بازبینی — همه در یک فضای کار فارسی. موضوع را بنویس و
              خروجی قابل ویرایش را همین‌جا ببین.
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
            <span className="hero-stage-label">
              <i aria-hidden="true" />
              نمونهٔ زنده با الگوی محلی
            </span>
            <div className="hero-window">
              <ProductWindow variant="tool" toolId={toolId} topic={topic} />
            </div>
            <span className="hero-stage-caption">
              با هر تغییرِ موضوع یا ابزار، خروجی سمت چپ از همان موتور محلیِ
              صفحهٔ ابزارها دوباره ساخته می‌شود.
            </span>
          </div>
        </section>

        {/* ۲ · مسئله و راه‌حل */}
        <section id="problem" className="landing-problem chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۱ — چرا منویو</span>
            <h2>آماده‌سازی خوب وقت می‌گیرد؛ وقتِ تدریس را نه.</h2>
            <p>
              این چهار مشکل را از خودِ کار مدرس شروع کرده‌ایم، نه از فهرست
              قابلیت‌ها.
            </p>
          </div>
          <div className="problem-grid">
            {problems.map(({ icon: Icon, title, text }, index) => (
              <article className="problem-item" key={title}>
                <span className="problem-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="problem-icon">
                  <Icon size={19} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="solution-panel">
            <div>
              <span className="chapter-label">پاسخ منویو</span>
              <h3>یک مسیر روشن از ایده تا خروجی</h3>
              <p>
                هر ابزار یک گام مشخص از آماده‌سازی را برمی‌دارد: موضوع، مخاطب و
                هدف را می‌نویسی و یک ساختار قابل ویرایش می‌گیری. خروجی در
                کتابخانه می‌ماند تا بازبینی و دانلودش کنی.
              </p>
            </div>
            <Link className="button secondary" to="/tools">
              دیدن ابزارها
              <ArrowLeft size={15} />
            </Link>
          </div>
        </section>

        {/* ۳ · قابلیت‌ها */}
        <section id="capabilities" className="landing-capabilities chapter">
          <div className="capabilities-layout">
            <div className="capabilities-aside">
              <span className="chapter-label">۰۲ — جعبه‌ابزار</span>
              <h2>شش ابزار، هر کدام یک گام از آماده‌سازی</h2>
              <p>
                از طراحی یک جلسه تا بازبینی محتوای موجود. هر ابزار فرم مخصوص
                خودش را دارد و خروجی‌اش با قالب همان کار ساخته می‌شود.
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

        {/* ۴ · نمایش واقعی محصول */}
        <section id="product" className="landing-product chapter">
          <div className="product-layout">
            <div className="product-copy">
              <span className="chapter-label">۰۳ — کتابخانه</span>
              <h2>هر چه می‌سازی، یک‌جا می‌ماند</h2>
              <p>
                قالب‌های آماده و محتوایی که می‌سازی در یک کتابخانه کنار هم
                می‌نشینند. این فهرست، همان قالب‌های واقعی محصول است؛ فایل متنی
                که می‌توانی دانلود کنی و در هر ویرایشگری باز کنی.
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

        {/* ۵ · نحوهٔ کار */}
        <section id="how" className="how-section chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۴ — مسیر استفاده</span>
            <h2>از ایده تا کلاس، در چهار قدم</h2>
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

        {/* ۶ · مخاطبان */}
        <section id="audience" className="landing-audience chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۵ — برای چه کسانی</span>
            <h2>هر نقش، یک استفادهٔ مشخص</h2>
            <p>
              منویو برای «معلم» به‌طور کلی ساخته نشده؛ برای کارهای مشخص ساخته
              شده.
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

        {/* ۷ · مزایا */}
        <section id="benefits" className="landing-benefits chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۶ — چه چیزی تغییر می‌کند</span>
            <h2>بدون آمار ساختگی؛ فقط تغییرهایی که حس می‌شود</h2>
          </div>
          <ul className="benefit-list">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <span className="benefit-index" aria-hidden="true">
                  0{index + 1}
                </span>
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
        <section id="journal" className="landing-journal chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۷ — مجلهٔ منویو</span>
            <h2>راهنمای عملی، نه شعار</h2>
            <p>مقاله‌هایی که از همین دغدغه‌های کلاس شروع می‌شوند.</p>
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

        {/* ۹ · اعتمادسازی */}
        <section className="trust-section">
          <ShieldCheck size={26} />
          <div>
            <h2>اعتماد، از شفافیت شروع می‌شود.</h2>
            <p>
              این نسخه، مرجع طراحی تعاملی است. اتصال مدل، حساب واقعی، ذخیره
              دائمی و پرداخت هنوز فعال نیست. کنترل کیفیت و تصمیم آموزشی همیشه در
              اختیار مدرس است.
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
              کنترل در دست تو
            </li>
          </ul>
          <Link className="text-link" to="/about">
            دربارهٔ منویو و اصول طراحی
            <ArrowLeft size={15} />
          </Link>
        </section>

        {/* ۱۰ · پرسش‌های پرتکرار */}
        <section className="landing-faq chapter">
          <div className="faq-aside">
            <span className="chapter-label">۰۸ — پرسش‌های پرتکرار</span>
            <h2>پیش از شروع</h2>
            <p>اگر جوابت را این‌جا پیدا نکردی، در مرکز راهنما بیشتر هست.</p>
            <Link to="/help" className="text-link">
              رفتن به مرکز راهنما
              <ArrowLeft size={15} />
            </Link>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ۱۱ · نقشهٔ بخش‌ها */}
        <section id="sitemap" className="landing-sitemap chapter">
          <div className="chapter-head">
            <span className="chapter-label">۰۹ — نقشهٔ کامل</span>
            <h2>همهٔ بخش‌های منویو، از یک‌جا</h2>
            <p>
              هر صفحه نشانی اختصاصی خودش را دارد؛ می‌توانی مستقیم بازش کنی یا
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
          <span className="chapter-label">۱۰ — قدم بعدی</span>
          <h2>کلاس بعدی تو، می‌تونه از همین‌جا شروع بشه.</h2>
          <p>
            یک موضوع انتخاب کن و ساختار اول را بساز؛ همه‌چیز قابل ویرایش است.
          </p>
          <div className="button-row">
            <Link className="button primary" to="/dashboard">
              اولین قدم را بردار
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
        <div className="footer-wordmark" dir="ltr" aria-hidden="true">
          Menvio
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
