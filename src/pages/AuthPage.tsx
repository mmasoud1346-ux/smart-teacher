import { useState } from "react"
import { Link, useLocation } from "react-router"
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { Brand } from "../App"
import { assetUrl } from "../assets"

export default function AuthPage() {
  const { pathname } = useLocation()
  const signup = pathname === "/signup"
  const reset = pathname === "/forgot-password"
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState("")
  const title = reset
    ? "بازیابی دسترسی به حساب"
    : signup
      ? "فصل تازه تدریست را شروع کن."
      : "خوش برگشتی، مدرس خلاق."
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
                : "ایده‌های تازه، منتظر ادامه مسیرت هستند."}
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
            onSubmit={(e) => {
              e.preventDefault()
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
                  required
                  autoComplete="off"
                  placeholder="نام نمایشی شما"
                />
              </label>
            )}
            <label>
              ایمیل
              <input
                dir="ltr"
                required
                type="email"
                placeholder="name@example.com"
                autoComplete="off"
              />
            </label>
            {!reset && (
              <label>
                رمز عبور
                <span className="password-field">
                  <input
                    required
                    minLength={8}
                    type={visible ? "text" : "password"}
                    autoComplete="off"
                    placeholder="حداقل ۸ نویسه؛ فقط برای آزمایش فرم"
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
              </label>
            )}
            {!signup && !reset && (
              <Link
                className="text-link"
                to="/forgot-password"
                onClick={() => setMessage("")}
              >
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
              <Link to="/login" onClick={() => setMessage("")}>
                بازگشت به ورود
              </Link>
            ) : (
              <>
                {signup ? "قبلاً همراه ما بودید؟" : "تازه به ما پیوستید؟"}
                <Link
                  to={signup ? "/login" : "/signup"}
                  onClick={() => setMessage("")}
                >
                  {signup ? "فرم ورود" : "فرم ثبت‌نام"}
                </Link>
              </>
            )}
          </div>
          <Link className="button secondary full" to="/">
            بدون حساب، پیش‌نمایش را ببین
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
          ایده‌های تو،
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
          تو الهام‌بخش کلاس هستی.
          <br />
          ما کمک می‌کنیم برای الهام‌بخشی، وقت بیشتری داشته باشی.
        </p>
        <span className="auth-art-foot" dir="ltr">
          THOUGHTFULLY BUILT FOR EDUCATORS.
        </span>
      </aside>
    </div>
  )
}
