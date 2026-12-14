import { Link } from "react-router"
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import PageHeading from "../components/PageHeading"
import SectionHeading from "../components/SectionHeading"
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
    <>
      <PageHeading
        eyebrow="دربارهٔ منویو"
        title="یک همراه، ساخته‌شده برای مدرس‌ها"
        description="منویو از یک پرسش ساده شروع شد: چرا آماده‌سازی یک جلسهٔ خوب باید این‌قدر وقت بگیرد؟"
      />

      <section className="about-story panel">
        <div>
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
        <aside>
          <span className="icon-tile brand">
            <Sparkles size={22} />
          </span>
          <h3>این نسخه چه چیزی است؟</h3>
          <p>
            نسخهٔ فعلی، مرجع طراحی و پیش‌نمایش تعاملی است. ابزارها با الگوهای
            محلی کار می‌کنند، حساب واقعی و پرداخت فعال نیست و محتوای کتابخانه
            فقط تا پایان همان نشست مرورگر می‌ماند.
          </p>
        </aside>
      </section>

      <section>
        <SectionHeading
          title="اصولی که در طراحی رعایت می‌شود"
          subtitle="این‌ها انتخاب‌های محصولی‌اند، نه شعار تبلیغاتی."
        />
        <div className="principles-grid">
          {principles.map(({ icon: Icon, title, text }) => (
            <article className="panel principle-card" key={title}>
              <span className="icon-tile sky">
                <Icon size={20} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-audience panel">
        <span className="icon-tile navy">
          <GraduationCap size={22} />
        </span>
        <div>
          <h2>منویو برای چه کسانی است</h2>
          <p>
            معلمان و دبیران، مدرسان و مربیان، سازندگان محتوای آموزشی، مدرسان
            دوره‌های آنلاین و مدیران مجموعه‌های آموزشی که می‌خواهند از هوش
            مصنوعی به‌شکل کاربردی و مسئولانه در کار خود استفاده کنند.
          </p>
          <Link className="text-link" to="/courses">
            دیدن مسیرهای یادگیری
            <ArrowLeft size={15} />
          </Link>
        </div>
      </section>

      <section className="about-cta">
        <h2>قدم بعدی، یک ایده است.</h2>
        <p>یک موضوع انتخاب کنید و نمونهٔ اول را بسازید؛ همه‌چیز قابل ویرایش است.</p>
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
    </>
  )
}
