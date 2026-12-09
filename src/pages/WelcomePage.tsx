import { Link } from "react-router"
import { ArrowLeft, BookOpen, Check, Menu, ShieldCheck, Sparkles } from "lucide-react"
import Brand from "../components/Brand"
import ToolCard from "../components/ToolCard"
import { tools } from "../data/catalog"
import { assetUrl } from "../assets"
import { scrollToId } from "../utils"
import { usePageMeta } from "../app/meta"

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
      { to: "/", label: "داشبورد", note: "خلاصهٔ فضای کار" },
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

export default function WelcomePage() {
  usePageMeta({
    title: "Menvio | فضای هوشمند تدریس",
    description: "فضای یکپارچه طراحی درس، ساخت محتوای آموزشی و یادگیری مهارت‌های تازه برای مدرسان.",
    noindex: false,
  })
  return (
    <div className="welcome-page" dir="rtl">
      <header className="welcome-header">
        <Brand />
        <nav className="welcome-nav" aria-label="منوی معرفی">
          <a href="#capabilities" onClick={(e) => { e.preventDefault(); scrollToId("capabilities") }}>قابلیت‌ها</a>
          <a href="#how" onClick={(e) => { e.preventDefault(); scrollToId("how") }}>چطور کار می‌کند؟</a>
          <a href="#sitemap" onClick={(e) => { e.preventDefault(); scrollToId("sitemap") }}>همهٔ بخش‌ها</a>
          <Link to="/blog">مجله</Link>
          <Link to="/pricing">پلن‌ها</Link>
          <Link to="/about">درباره</Link>
          <Link to="/login">ورود / ثبت‌نام</Link>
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
            <a href="#how" onClick={(e) => { e.preventDefault(); scrollToId("how") }}>چطور کار می‌کند؟</a>
            <a href="#sitemap" onClick={(e) => { e.preventDefault(); scrollToId("sitemap") }}>همهٔ بخش‌ها</a>
            <Link to="/tools">ابزارها</Link>
            <Link to="/courses">مسیرهای یادگیری</Link>
            <Link to="/blog">مجله</Link>
            <Link to="/pricing">پلن‌ها</Link>
            <Link to="/about">درباره</Link>
            <Link to="/help">راهنما</Link>
            <Link to="/login">ورود / ثبت‌نام</Link>
          </div>
        </details>
        <Link to="/dashboard" className="button primary">
          ورود به پیش‌نمایش
          <ArrowLeft size={16} />
        </Link>
      </header>
      <main>
        <section className="welcome-hero">
          <span className="eyebrow">
            <Sparkles size={16} />
            آموزش انسانی‌تر، با همراهی هوش مصنوعی
          </span>
          <h1>
            وقتت برای تدریس است،
            <br />
            نه کارهای تکراری.
          </h1>
          <p>
            منویو، فضای یکپارچه طراحی درس، ساخت محتوای آموزشی و یادگیری
            مهارت‌های تازه برای مدرس‌های فرداست.
          </p>
          <div className="button-row">
            <Link to="/dashboard" className="button primary">
              کشف فضای کار
              <ArrowLeft size={17} />
            </Link>
            <Link to="/tools/lesson" className="button secondary">
              امتحان یک نمونه
            </Link>
          </div>
          <span className="welcome-note">
            <ShieldCheck size={15} />
            پیش‌نمایش تعاملی؛ بدون ثبت‌نام و بدون ارسال داده به مدل AI
          </span>
          <div className="product-preview">
            <picture>
              <source srcSet={assetUrl("/images/arsha-poster.webp")} type="image/webp" />
              <img
                src={assetUrl("/images/arsha-poster.png")}
                alt="پوستر اصلی؛ موج‌های ایده و خلاقیت در فضای شیشه‌ای"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div>
              <span>
                <BookOpen size={24} />
                یک فضای آرام برای ایده‌های بزرگ
              </span>
              <h2>
                ایده، طرح درس، تمرین.
                <br />
                همه در یک مسیر روشن.
              </h2>
              <Link to="/dashboard" className="button primary">
                ببین چطور کار می‌کند
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </section>
        <section id="capabilities">
          <div className="page-heading">
            <span className="eyebrow">ابزارهایی با هدف روشن</span>
            <h2>کمک به کار واقعی یک مدرس</h2>
            <p>از طراحی یک جلسه تا آماده‌سازی تمرین و ارزشیابی.</p>
          </div>
          <div className="tools-grid">
            {tools.slice(0, 4).map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </section>
        <section id="how" className="how-section">
          <h2>از ایده تا کلاس، در سه قدم</h2>
          <div>
            {[
              ["۱", "زمینه را مشخص کن", "موضوع، مخاطب و هدف آموزشی را بنویس."],
              [
                "۲",
                "نمونه را شکل بده",
                "ساختار پیشنهادی را بخوان و با نگاه خودت ویرایش کن.",
              ],
              [
                "۳",
                "برای کلاس آماده کن",
                "صحت علمی را بررسی و نتیجه را دریافت کن.",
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
        </section>
        <section className="landing-faq">
          <h2>پیش از شروع</h2>
          <details>
            <summary>آیا این نسخه رایگان است؟</summary>
            <p>
              پیش‌نمایش بدون ثبت‌نام قابل استفاده است و هیچ پرداختی انجام نمی‌شود.
            </p>
          </details>
          <details>
            <summary>آیا هوش مصنوعی به محصول متصل است؟</summary>
            <p>
              هنوز خیر؛ ابزارها نمونه‌های ساختاریافته محلی ارائه می‌کنند تا جریان
              کار قابل ارزیابی باشد.
            </p>
          </details>
          <details>
            <summary>چگونه خروجی را نگه دارم؟</summary>
            <p>
              از دکمه دانلود استفاده کنید؛ کتابخانه فعلی فقط تا پایان نشست باقی
              می‌ماند.
            </p>
          </details>
        </section>
        <section id="sitemap" className="landing-sitemap">
          <div className="page-heading">
            <span className="eyebrow">نقشهٔ کامل</span>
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
        <section className="landing-cta">
          <Sparkles size={30} />
          <h2>کلاس بعدی تو، می‌تونه متفاوت باشه.</h2>
          <Link className="button primary" to="/dashboard">
            اولین قدم رو بردار
            <ArrowLeft size={17} />
          </Link>
        </section>
      </main>
      <footer className="welcome-footer">
        <Brand />
        <span>برای معلم‌ها، مربی‌ها و همه آن‌ها که الهام می‌بخشند.</span>
        <nav className="welcome-footer-links" aria-label="لینک‌های پانوشت">
          <Link to="/tools">ابزارها</Link>
          <Link to="/courses">مسیرها</Link>
          <Link to="/resources">کتابخانه</Link>
          <Link to="/blog">مجله</Link>
          <Link to="/pricing">پلن‌ها</Link>
          <Link to="/about">درباره</Link>
          <Link to="/contact">تماس</Link>
          <Link to="/help">راهنما</Link>
          <Link to="/privacy">حریم خصوصی</Link>
          <Link to="/terms">شرایط استفاده</Link>
        </nav>
      </footer>
    </div>
  )
}
