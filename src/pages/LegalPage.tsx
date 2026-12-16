import { AlertTriangle, ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import PublicShell from "../components/PublicShell"
import { usePageMeta } from "../app/meta"

type Section = { title: string; body: string[]; needsReview?: boolean }

type LegalContent = {
  title: string
  eyebrow: string
  description: string
  intro: string
  sections: Section[]
}

/**
 * Privacy and terms.
 *
 * Only statements that can be checked against the code are written here.
 * Anything that needs a real business decision (legal entity, jurisdiction,
 * retention periods for a future backend) is marked as pending review instead
 * of being invented.
 */
const pages: Record<"privacy" | "terms", LegalContent> = {
  privacy: {
    eyebrow: "حریم خصوصی",
    title: "حریم خصوصی",
    description:
      "چه داده‌ای در منویو ذخیره می‌شود، کجا می‌رود و چه چیزی هنوز تعیین نشده است.",
    intro:
      "این صفحه وضعیت واقعی نسخهٔ پیش‌نمایش را توضیح می‌دهد، نه یک سند حقوقی نهایی.",
    sections: [
      {
        title: "چه داده‌ای در این نسخه پردازش می‌شود",
        body: [
          "محتوایی که در ابزارها می‌سازید فقط در حافظهٔ همین نشست مرورگر نگه داشته می‌شود و با بستن یا بازخوانی صفحه پاک می‌شود.",
          "این سایت کوکی تبلیغاتی، ابزار تحلیلی بازدیدکننده یا ردیاب شخص ثالث ندارد.",
          "اگر روزی ورود به حساب متصل شود، توکن نشست در حافظهٔ محلی مرورگر ذخیره می‌شود؛ در نسخهٔ فعلی هیچ فرمی چنین توکنی نمی‌نویسد.",
        ],
      },
      {
        title: "وقتی هوش مصنوعی را روشن می‌کنید",
        body: [
          "به‌طور پیش‌فرض خاموش است. اگر مدیر سایت آن را فعال کرده باشد و شما خودتان روشنش کنید، متن درخواست (موضوع، مخاطب، زمان و هدف) به سرویس واسط منویو فرستاده می‌شود تا پیش‌نویس ساخته شود.",
          "در همهٔ حالت‌ها اطلاعات شناسایی‌کنندهٔ دانش‌آموزان را وارد نکنید؛ رابط کاربری هم کنار هر ابزار همین هشدار را نشان می‌دهد.",
        ],
      },
      {
        title: "تصاویر و میزبانی",
        body: [
          "سایت روی GitHub Pages میزبانی می‌شود؛ همان سرویس، درخواست‌های شبکه را مانند هر میزبان دیگری ثبت می‌کند.",
          "فونت و تصاویر از همان دامنهٔ سایت بارگذاری می‌شوند و به سرویس بیرونی وصل نیستند.",
        ],
      },
      {
        title: "مواردی که به تصمیم کسب‌وکار نیاز دارد",
        needsReview: true,
        body: [
          "هویت حقوقی مالک سرویس، نشانی تماس رسمی، مدت نگه‌داری داده در نسخهٔ دارای حساب، و سازوکار پاسخ به درخواست حذف داده باید توسط صاحب محصول تعیین و با مشاور حقوقی بررسی شود.",
          "تا آن زمان این صفحه سند حقوقی معتبر نیست و نباید به‌عنوان تعهد رسمی منتشر شود.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "شرایط استفاده",
    title: "شرایط استفاده",
    description:
      "قواعد استفاده از نسخهٔ پیش‌نمایش منویو و مرزهای مسئولیت آن.",
    intro:
      "این متن وضعیت فعلی محصول را توصیف می‌کند و جایگزین یک سند حقوقی بررسی‌شده نیست.",
    sections: [
      {
        title: "ماهیت این نسخه",
        body: [
          "منویو در نسخهٔ فعلی یک محیط پیش‌نمایش طراحی است. ابزارها با الگوهای محلی کار می‌کنند و خروجی، پیش‌نویس ساختاریافته است، نه پاسخ یک مدل متصل.",
          "حساب کاربری، پرداخت، اشتراک و ذخیرهٔ دائمی در این نسخه فعال نیستند.",
        ],
      },
      {
        title: "مسئولیت خروجی",
        body: [
          "هیچ خروجی‌ای بدون بررسی تخصصی برای کلاس استفاده نشود. صحت علمی، تناسب سنی، دسترس‌پذیری و هم‌راستایی با برنامهٔ درسی باید توسط مدرس تأیید شود.",
          "استفاده از خروجی در ارزشیابی رسمی یا تصمیم‌های اثرگذار بر دانش‌آموز، نیازمند بازبینی انسانی است.",
        ],
      },
      {
        title: "استفادهٔ مجاز",
        body: [
          "ورود اطلاعات شناسایی‌کنندهٔ دانش‌آموزان، تلاش برای دورزدن محدودیت‌های سرویس یا استفادهٔ خودکار و انبوه از ابزارها مجاز نیست.",
          "محتوایی که با این ابزارها ساخته می‌شود، مالکیتش با کاربر است؛ فایل‌های متنی را می‌توانید آزادانه دانلود و ویرایش کنید.",
        ],
      },
      {
        title: "مواردی که به تصمیم کسب‌وکار نیاز دارد",
        needsReview: true,
        body: [
          "قانون حاکم، مرجع حل اختلاف، شرایط بازپرداخت در نسخهٔ دارای اشتراک و سیاست تعلیق حساب باید توسط صاحب محصول تعیین و با مشاور حقوقی نهایی شود.",
          "تا آن زمان این صفحه سند حقوقی معتبر نیست.",
        ],
      },
    ],
  },
}

export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const content = pages[kind]
  usePageMeta({
    title: content.title,
    description: content.description,
    noindex: false,
  })

  return (
    <PublicShell className="public-legal">
      <section className="pub-hero pub-hero-compact">
        <div>
          <span className="pub-kicker">
            <i aria-hidden="true" />
            {content.eyebrow}
          </span>
          <h1>{content.title}</h1>
          <p className="pub-lead">{content.description}</p>
        </div>
        <span className="pub-hero-mark" dir="ltr" aria-hidden="true">
          Legal
        </span>
      </section>
      <div className="legal-layout">
        <nav className="legal-toc" aria-label="فهرست بخش‌ها">
          <strong>در این صفحه</strong>
          {content.sections.map((section, index) => (
            <a href={`#legal-${index}`} key={section.title}>
              <span dir="ltr" aria-hidden="true">
                0{index + 1}
              </span>
              {section.title}
            </a>
          ))}
        </nav>
        <article className="legal-body">
          <p className="legal-intro">{content.intro}</p>
          {content.sections.map((section, index) => (
            <section id={`legal-${index}`} key={section.title}>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.needsReview && (
                <p className="legal-flag">
                  <AlertTriangle size={16} />
                  این بخش تا تعیین اطلاعات واقعی کسب‌وکار و بررسی حقوقی کامل
                  نیست.
                </p>
              )}
            </section>
          ))}
          <Link className="text-link" to="/contact">
            پرسش دربارهٔ این صفحه
            <ArrowLeft size={15} />
          </Link>
        </article>
      </div>
    </PublicShell>
  )
}
