import { useEffect, useState } from "react"
import { Link } from "react-router"
import { ChevronLeft } from "lucide-react"
import PageHeading from "../components/PageHeading"
import { usePageMeta } from "../app/meta"
import SectionHeading from "../components/SectionHeading"
import {
  collectErrors,
  hasErrors,
  validateEmail,
  validateName,
  type FieldErrors,
} from "../lib/validation"
import { scrollToId } from "../utils"
import { useWorkspace } from "../features/workspace/WorkspaceProvider"

export default function SettingsPage() {
  usePageMeta({
    title: "تنظیمات حساب",
    description: "اطلاعات و ترجیحات فضای کار خود را ویرایش کنید.",
  })
  const { notify } = useWorkspace()
  const [name, setName] = useState("مدرس مهمان")
  const [email, setEmail] = useState("guest@example.com")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [activeSection, setActiveSection] = useState("profile")

  // The menu used to highlight the first item forever; it now follows the
  // section that is actually on screen.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const targets = ["profile", "preferences"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0.15, 0.5, 1] },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHeading
        eyebrow="فضای شخصی شما"
        title="تنظیمات حساب"
        description="اطلاعات و ترجیحات فضای کار خود را ویرایش کنید."
      />
      <div className="settings-layout">
        <nav className="settings-menu" aria-label="بخش‌های تنظیمات">
          <a
            href="#profile"
            className={activeSection === "profile" ? "active" : ""}
            aria-current={activeSection === "profile" ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault()
              scrollToId("profile")
            }}
          >
            اطلاعات شخصی
          </a>
          <a
            href="#preferences"
            className={activeSection === "preferences" ? "active" : ""}
            aria-current={activeSection === "preferences" ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault()
              scrollToId("preferences")
            }}
          >
            ترجیحات
          </a>
          <Link to="/pricing">
            مدیریت اشتراک
            <ChevronLeft size={15} />
          </Link>
        </nav>
        <form
          className="panel settings-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            const nextErrors = collectErrors({
              name: validateName(name),
              email: validateEmail(email),
            })
            setErrors(nextErrors)
            if (hasErrors(nextErrors)) return
            notify(
              "تغییرات فقط در فرم این نشست اعمال شد؛ حساب واقعی به سرور متصل نیست.",
            )
          }}
        >
          <section id="profile">
            <SectionHeading
              title="اطلاعات شخصی"
              subtitle="این فرم، نمونه رابط تنظیمات است و اطلاعاتی به سرور ارسال نمی‌کند."
            />
            <div className="profile-form-head">
              <span className="avatar large">{name.trim()[0] || "م"}</span>
              <div>
                <strong>{name}</strong>
                <p>مدرس و خالق محتوای آموزشی</p>
              </div>
              <span className="badge">حساب نمونه</span>
            </div>
            <div className="form-grid">
              <label>
                نام و نام خانوادگی
                <input
                  required
                  value={name}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }))
                  }}
                />
                {errors.name && (
                  <span className="field-error inline" id="name-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </label>
              <label>
                ایمیل
                <input
                  dir="ltr"
                  type="email"
                  required
                  value={email}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: "" }))
                    }
                  }}
                />
                {errors.email && (
                  <span className="field-error inline" id="email-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </label>
              <label>
                حوزه تدریس
                <input defaultValue="آموزش و تولید محتوا" />
              </label>
              <label>
                مقطع آموزشی
                <select>
                  <option>متوسطه اول</option>
                  <option>دبستان</option>
                  <option>متوسطه دوم</option>
                  <option>دانشگاه</option>
                </select>
              </label>
            </div>
          </section>
          <section id="preferences">
            <SectionHeading title="ترجیحات فضای کار" />
            <label className="checkbox-row">
              <span>
                <strong>یادآوری مسیر یادگیری</strong>
                <small>نمونه تنظیم ترجیحات اعلان‌ها</small>
              </span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="checkbox-row">
              <span>
                <strong>ایده‌های آموزشی هفتگی</strong>
                <small>خبرنامه در این پیش‌نمایش ارسال نمی‌شود.</small>
              </span>
              <input type="checkbox" />
            </label>
          </section>
          <div className="button-row">
            <button className="button primary">اعمال در فرم</button>
            <Link className="button secondary" to="/dashboard">
              بازگشت
            </Link>
          </div>
        </form>
      </div>
    </>
  )
}
