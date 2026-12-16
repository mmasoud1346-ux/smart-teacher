import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router"
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import Brand from "../components/Brand"
import { assetUrl } from "../assets"
import { usePageMeta } from "../app/meta"
import {
  collectErrors,
  hasErrors,
  validateEmail,
  validateName,
  validatePassword,
  type FieldErrors,
} from "../lib/validation"

export default function AuthPage() {
  const { pathname } = useLocation()
  const signup = pathname === "/signup"
  const reset = pathname === "/forgot-password"
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})

  // Switching between login, signup and reset must not carry the previous
  // form's errors or success message across.
  useEffect(() => {
    setErrors({})
    setMessage("")
  }, [pathname])

  const title = reset
    ? "بازیابی دسترسی به حساب"
    : signup
      ? "فصل تازه تدریس را شروع کنید."
      : "ورود به فضای کار"

  usePageMeta({
    title: reset ? "بازیابی رمز عبور" : signup ? "ثبت‌نام" : "ورود",
    description: "پیش‌نمایش فرم ورود و ثبت‌نام Menvio؛ احراز هویت هنوز فعال نیست.",
  })

  const clear = (field: string) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev))

  return (
    <div className="auth-page" dir="rtl">
      <section className="auth-form-side">
        <Brand />
        <div className="auth-form-container">
          <Link className="back-link" to="/welcome">
            <ArrowRight size={16} />
            بازگشت به معرفی محصول
          </Link>
          <span className="eyebrow">فضای هوشمند تدریس</span>
          <h1>{title}</h1>
          <p>
            {reset
              ? "ایمیل حساب خود را وارد کنید."
              : signup
                ? "یک فضای شخصی برای ایده‌های آموزشی شما."
                : "ایده‌های تازه، منتظر ادامه مسیر هستند."}
          </p>
          <div className="info-banner">
            <ShieldCheck size={18} />
            <span>
              پیش‌نمایش فرم؛ احراز هویت و ارسال ایمیل فعال نیست. از اطلاعات واقعی
              و رمز اصلی خود استفاده نکنید.
            </span>
          </div>
          <form
            key={pathname}
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              const nextErrors = collectErrors({
                ...(signup ? { name: validateName(name) } : {}),
                email: validateEmail(email),
                ...(reset ? {} : { password: validatePassword(password) }),
              })
              setErrors(nextErrors)
              setMessage("")
              if (hasErrors(nextErrors)) return
              setMessage(
                reset
                  ? "قالب ایمیل معتبر است؛ سرویس ارسال ایمیل هنوز متصل نیست و پیامی ارسال نشد."
                  : "ساختار فرم معتبر است؛ ورود یا ایجاد حساب واقعی هنوز در این نسخه فعال نیست.",
              )
            }}
          >
            {signup && (
              <label>
                نام و نام خانوادگی
                <input
                  autoComplete="name"
                  placeholder="نام نمایشی شما"
                  value={name}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "auth-name-error" : undefined}
                  onChange={(e) => {
                    setName(e.target.value)
                    clear("name")
                  }}
                />
                {errors.name && (
                  <span
                    className="field-error inline"
                    id="auth-name-error"
                    role="alert"
                  >
                    {errors.name}
                  </span>
                )}
              </label>
            )}
            <label>
              ایمیل
              <input
                dir="ltr"
                type="email"
                placeholder="name@example.com"
                autoComplete={signup ? "email" : "username"}
                value={email}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "auth-email-error" : undefined}
                onChange={(e) => {
                  setEmail(e.target.value)
                  clear("email")
                }}
              />
              {errors.email && (
                <span
                  className="field-error inline"
                  id="auth-email-error"
                  role="alert"
                >
                  {errors.email}
                </span>
              )}
            </label>
            {!reset && (
              <label>
                رمز عبور
                <span className="password-field">
                  <input
                    minLength={8}
                    type={visible ? "text" : "password"}
                    autoComplete={signup ? "new-password" : "current-password"}
                    placeholder="حداقل ۸ نویسه؛ فقط برای آزمایش فرم"
                    value={password}
                    aria-invalid={errors.password ? true : undefined}
                    aria-describedby={
                      errors.password ? "auth-password-error" : undefined
                    }
                    onChange={(e) => {
                      setPassword(e.target.value)
                      clear("password")
                    }}
                  />
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={visible ? "پنهان کردن رمز" : "نمایش رمز"}
                    onClick={() => setVisible((v) => !v)}
                  >
                    {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </span>
                {errors.password && (
                  <span
                    className="field-error inline"
                    id="auth-password-error"
                    role="alert"
                  >
                    {errors.password}
                  </span>
                )}
              </label>
            )}
            {!signup && !reset && (
              <Link className="text-link" to="/forgot-password">
                رمز عبور را فراموش کرده‌اید؟
              </Link>
            )}
            {signup && (
              <p className="auth-consent">
                این فرم فقط برای بررسی طراحی و اعتبارسنجی است؛ اطلاعات ذخیره یا
                ارسال نمی‌شود.
              </p>
            )}
            <button className="button primary full" type="submit">
              {reset
                ? "بررسی فرم بازیابی"
                : signup
                  ? "بررسی فرم ثبت‌نام"
                  : "بررسی فرم ورود"}
              <ArrowLeft size={16} />
            </button>
            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}
          </form>
          <div className="auth-switch">
            {reset ? (
              <Link to="/login">بازگشت به ورود</Link>
            ) : (
              <>
                {signup ? "قبلاً همراه ما بودید؟" : "تازه به ما پیوستید؟"}
                <Link to={signup ? "/login" : "/signup"}>
                  {signup ? "فرم ورود" : "فرم ثبت‌نام"}
                </Link>
              </>
            )}
          </div>
          <Link className="button secondary full" to="/dashboard">
            بدون حساب، پیش‌نمایش را ببینید
            <ArrowLeft size={16} />
          </Link>
        </div>
        <small className="auth-footer">
          Menvio · آموزش انسانی، ابزارهای هوشمند
        </small>
      </section>
      <aside className="auth-art-side">
        <span className="eyebrow">
          <Sparkles size={15} />
          یک همراه برای مسیر حرفه‌ای شما
        </span>
        <h2>
          ایده‌های شما،
          <br />
          آغاز یادگیری‌های بزرگ.
        </h2>
        <picture>
          <source srcSet={assetUrl("/images/learning-book.webp")} type="image/webp" />
          <img
            src={assetUrl("/images/learning-book.png")}
            alt="کتاب باز؛ نماد یادگیری و خلق ایده"
            width={760}
            height={760}
            decoding="async"
          />
        </picture>
        <p>
          کلاس خوب از آمادگی شروع می‌شود.
          <br />
          منویو وقت آماده‌سازی را کم می‌کند تا انرژی‌تان برای تدریس بماند.
        </p>
        <span className="auth-art-foot" dir="ltr">
          THOUGHTFULLY BUILT FOR EDUCATORS.
        </span>
      </aside>
    </div>
  )
}
