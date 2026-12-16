import { Link } from "react-router"
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import PublicShell from "../components/PublicShell"
import { usePageMeta } from "../app/meta"

/**
 * Public brand page.
 *
 * Everything stated here is verifiable from the product itself: the six
 * local tools, the session-only library and the honest preview status. No
 * user counts, testimonials or funding claims are invented.
 */
const principles = [
  {
    icon: ShieldCheck,
    title: "شفافیت پیش از هر چیز",
    text: "هر جا قابلیتی هنوز به سرور یا مدل هوش مصنوعی متصل نیست، همان‌جا نوشته شده است. هیچ عدد یا آمار ساختگی روی این سایت نیست.",
  },
  {
    icon: Users,
    title: "کنترل در دست مدرس",
    text: "خروجی هر ابزار پیش‌نویس است. بررسی صحت علمی، تناسب سنی و تصمیم نهایی همیشه با مدرس می‌ماند.",
  },
  {
    icon: BookOpen,
    title: "طراحی بر پایهٔ کار واقعی کلاس",
    text: "هر ابزار از یک کار تکرارشوندهٔ واقعی شروع شده: طرح درس، آزمون، تمرین، پروژه و بازبینی محتوا.",
  },
]

export default function AboutPage() {
  usePageMeta({
    title: "دربارهٔ منویو",
    description:
      "منویو یک فضای کار فارسی برای مدرسان است: طراحی درس، ساخت محتوای آموزشی، تمرین و آزمون، با شفافیت کامل دربارهٔ وضعیت هر قابلیت.",
    noindex: false,
  })

  return (
    <PublicShell className="public-about">
      <section className="pub-hero">
        <div>
          <span className="pub-kicker">
            <i aria-hidden="true" />
            دربارهٔ منویو
          </span>
          <h1>
            یک همراه،
            <br />
            ساخته‌شده برای <em>مدرس‌ها</em>
          </h1>
          <p className="pub-lead">
            منویو از یک پرسش ساده شروع شد: چرا آماده‌سازی یک جلسهٔ خوب باید
            این‌قدر وقت بگیرد؟
          </p>
        </div>
        <span className="pub-hero-mark" dir="ltr" aria-hidden="true">
          Menvio
        </span>
      </section>

      <section className="pub-story">
        <div className="pub-story-copy">
          <h2>چرا منویو ساخته شد</h2>
          <p>
            کار اصلی مدرس، تدریس است؛ اما بخش بزرگی از وقت او صرف آماده‌سازی
            می‌شود: نوشتن طرح درس، ساختن سؤال، طراحی تمرین، بازبینی محتوا و
            هماهنگ‌کردن همهٔ این‌ها با هدف یادگیری.
          </p>
          <p>
            منویو این کارهای تکراری را به یک فضای کار منظم تبدیل می‌کند؛ با شش
            ابزار که هر کدام یک گام مشخص از آماده‌سازی را پوشش می‌دهند، و یک
            کتابخانه که خروجی‌ها را کنار هم نگه می‌دارد.
          </p>
        </div>
        <aside className="pub-note">
          <span className="pub-note-label">
            <Sparkles size={15} />
            وضعیت این نسخه
          </span>
          <h3>این نسخه چه چیزی است؟</h3>
          <p>
            نسخهٔ فعلی، مرجع طراحی و پیش‌نمایش تعاملی است. ابزارها با الگوهای
            محلی کار می‌کنند، حساب واقعی و پرداخت فعال نیست و محتوای کتابخانه
            فقط تا پایان همان نشست مرورگر می‌ماند.
          </p>
        </aside>
      </section>

      <section className="pub-section">
        <div className="pub-section-head">
          <span className="pub-label">اصول طراحی</span>
          <h2>اصولی که در طراحی رعایت می‌شود</h2>
          <p>این‌ها انتخاب‌های محصولی‌اند، نه شعار تبلیغاتی.</p>
        </div>
        <div className="pub-principles">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article className="pub-principle" key={title}>
              <span className="pub-index" dir="ltr" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="pub-principle-icon">
                <Icon size={20} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pub-band">
        <span className="pub-band-icon">
          <GraduationCap size={24} />
        </span>
        <div>
          <h2>منویو برای چه کسانی است</h2>
          <p>
            معلمان و دبیران، مدرسان و مربیان، سازندگان محتوای آموزشی، مدرسان
            دوره‌های آنلاین و مدیران مجموعه‌های آموزشی که می‌خواهند از هوش
            مصنوعی به‌شکل کاربردی و مسئولانه در کار خود استفاده کنند.
          </p>
        </div>
        <Link className="text-link" to="/courses">
          دیدن مسیرهای یادگیری
          <ArrowLeft size={15} />
        </Link>
      </section>

      <section className="pub-cta">
        <span className="pub-label">قدم بعدی</span>
        <h2>قدم بعدی، یک ایده است.</h2>
        <p>یک موضوع انتخاب کن و نمونهٔ اول را بساز؛ همه‌چیز قابل ویرایش است.</p>
        <div className="button-row">
          <Link className="button primary" to="/tools">
            شروع در ابزارها
            <ArrowLeft size={16} />
          </Link>
          <Link className="button secondary" to="/contact">
            راه‌های تماس
          </Link>
        </div>
      </section>
    </PublicShell>
  )
}
