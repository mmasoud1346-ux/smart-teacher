import { Link } from "react-router"
import { ArrowLeft, Plus, ShieldCheck } from "lucide-react"
import PageHeading from "../components/PageHeading"
import SectionHeading from "../components/SectionHeading"
import { usePageMeta } from "../app/meta"

const faqs = [
  [
    "از کجا شروع کنم؟",
    "از بخش ابزارهای هوشمند، «طراح درس هوشمند» را انتخاب کنید. موضوع، مخاطب و زمان را مشخص کنید و نمونه را بسازید. خروجی را بخوانید، ویرایش کنید و برای نگه‌داری دائمی دانلود کنید.",
  ],
  [
    "آیا خروجی‌ها واقعاً با هوش مصنوعی ساخته می‌شوند؟",
    "در نسخه فعلی خیر. این محیط مرجع طراحی و پیش‌نمایش تعاملی است. ابزارها با الگوهای محلی کار می‌کنند و به هیچ مدل هوش مصنوعی متصل نیستند.",
  ],
  [
    "محتوای من کجا نگه‌داری می‌شود؟",
    "محتوایی که به کتابخانه اضافه می‌کنید فقط در حافظه همین نشست قرار می‌گیرد و با بارگذاری مجدد پاک می‌شود. از دکمه دانلود برای دریافت فایل متنی واقعی استفاده کنید.",
  ],
  [
    "چگونه کیفیت خروجی را بررسی کنم؟",
    "هدف یادگیری، تناسب سنی، صحت علمی و دسترس‌پذیری را بازبینی کنید. قالب چک‌لیست کنترل کیفیت در کتابخانه قرار دارد. هیچ خروجی را بدون بررسی تخصصی در کلاس استفاده نکنید.",
  ],
  [
    "آیا می‌توانم اشتراک بخرم یا در دوره ثبت‌نام کنم؟",
    "هنوز نه. پلن‌ها و مسیرها برای نمایش ساختار محصول ارائه شده‌اند. پرداخت، ثبت‌نام، ویدیو و گواهی در این نسخه فعال نیستند.",
  ],
]

export default function HelpPage() {
  usePageMeta({
    title: "مرکز راهنما",
    description: "پاسخ‌های روشن برای شروع، دریافت خروجی و نگه‌داری محتوا در Menvio.",
    noindex: false,
  })
  return (
    <>
      <PageHeading
        eyebrow="همراه شما هستیم"
        title="مرکز راهنما"
        description="از اولین ایده تا دریافت خروجی؛ پاسخ‌های روشن برای شروعی ساده."
      />
      <div className="help-layout">
        <section className="panel faq-panel">
          <SectionHeading title="پرسش‌های پرتکرار" />
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                {question}
                <Plus size={17} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <aside className="panel help-aside">
          <span className="icon-tile brand">
            <ShieldCheck />
          </span>
          <h2>شفاف و مسئولانه</h2>
          <p>
            نسخه فعلی، محیط پیش‌نمایش است. از وارد کردن اطلاعات شخصی دانش‌آموزان
            خودداری کنید و فایل‌های مهم را دانلود کنید.
          </p>
          <Link className="button primary" to="/tools">
            کشف ابزارها
            <ArrowLeft size={16} />
          </Link>
          <Link className="text-link" to="/welcome">
            آشنایی با منویو
            <ArrowLeft size={15} />
          </Link>
        </aside>
      </div>
    </>
  )
}
