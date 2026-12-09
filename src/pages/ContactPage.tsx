import { ArrowLeft, CircleHelp, Github, Mail, ShieldCheck } from "lucide-react"
import { Link } from "react-router"
import PageHeading from "../components/PageHeading"
import SectionHeading from "../components/SectionHeading"
import { usePageMeta } from "../app/meta"

/**
 * Contact page.
 *
 * Only channels that actually work are listed. There is no contact form,
 * because no mail or ticketing service is connected yet and a form that
 * silently drops messages would be worse than none.
 */
const repoUrl = "https://github.com/mmasoud1346-ux/smart-teacher"

const channels = [
  {
    icon: Github,
    title: "گزارش خطا و پیشنهاد ویژگی",
    text: "برای باگ، متن نادرست یا پیشنهاد قابلیت، یک Issue در مخزن پروژه باز کنید. این تنها کانال فعال و قابل پیگیری در این نسخه است.",
    action: { label: "بازکردن مخزن در گیت‌هاب", href: repoUrl, external: true },
  },
  {
    icon: CircleHelp,
    title: "پاسخ سریع دربارهٔ استفاده",
    text: "بیشتر پرسش‌های رایج — از شروع کار تا نگه‌داری خروجی — در مرکز راهنما پاسخ داده شده‌اند.",
    action: { label: "رفتن به مرکز راهنما", to: "/help" },
  },
]

export default function ContactPage() {
  usePageMeta({
    title: "تماس با ما",
    description:
      "راه‌های ارتباط با تیم منویو: گزارش خطا در مخزن پروژه، مرکز راهنما و وضعیت کانال‌های هنوز راه‌اندازی‌نشده.",
    noindex: false,
  })

  return (
    <>
      <PageHeading
        eyebrow="تماس با ما"
        title="در دسترس، اما صادقانه"
        description="فقط کانال‌هایی را فهرست کرده‌ایم که واقعاً کار می‌کنند."
      />

      <div className="contact-layout">
        <section>
          <SectionHeading title="کانال‌های فعال" />
          <div className="contact-list">
            {channels.map(({ icon: Icon, title, text, action }) => (
              <article className="panel contact-card" key={title}>
                <span className="icon-tile brand">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {"href" in action ? (
                    <a
                      className="text-link"
                      href={action.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {action.label}
                      <ArrowLeft size={15} />
                    </a>
                  ) : (
                    <Link className="text-link" to={action.to!}>
                      {action.label}
                      <ArrowLeft size={15} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="panel contact-status">
          <span className="icon-tile navy">
            <Mail size={20} />
          </span>
          <h2>کانال‌های هنوز فعال‌نشده</h2>
          <ul>
            <li>
              <strong>ایمیل پشتیبانی</strong>
              <small>نشانی رسمی و سرویس دریافت ایمیل هنوز تنظیم نشده است.</small>
            </li>
            <li>
              <strong>گفت‌وگوی زنده</strong>
              <small>در این نسخه وجود ندارد.</small>
            </li>
            <li>
              <strong>تلفن</strong>
              <small>شمارهٔ رسمی اعلام نشده است.</small>
            </li>
          </ul>
          <p className="contact-note">
            <ShieldCheck size={15} />
            اطلاعات شخصی یا محرمانه را در Issue عمومی قرار ندهید.
          </p>
        </aside>
      </div>
    </>
  )
}
