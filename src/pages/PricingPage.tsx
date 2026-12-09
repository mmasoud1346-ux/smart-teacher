import { useState } from "react"
import { BookOpen, Check, GraduationCap, ShieldCheck, Sparkles } from "lucide-react"
import PageHeading from "../components/PageHeading"
import { usePageMeta } from "../app/meta"

const plans = [
  {
    title: "Starter",
    sub: "برای آشنایی و شروع",
    price: "رایگان",
    features: [
      "آشنایی با فضای کار",
      "قالب‌های متنی آماده",
      "مطالعه راهنماهای آموزشی",
    ],
  },
  {
    title: "Pro",
    sub: "برای تدریس حرفه‌ای‌تر",
    features: [
      "ابزارهای تخصصی آموزشی",
      "کتابخانه محتوای شخصی",
      "مسیرهای یادگیری کاربردی",
      "پشتیبانی در اولویت",
    ],
  },
  {
    title: "مشاوره تخصصی",
    sub: "برای مسیر اختصاصی شما",
    price: "توافقی",
    features: [
      "نیازسنجی آموزشی",
      "طراحی جریان کاری پیشنهادی",
      "راهنمای انتخاب ابزار مناسب",
    ],
  },
]

export default function PricingPage() {
  usePageMeta({
    title: "پلن‌ها و اشتراک",
    description: "ساختار پیشنهادی پلن‌های Menvio برای مدرسان؛ فروش اشتراک هنوز فعال نیست.",
    noindex: false,
  })
  const [annual, setAnnual] = useState(false)
  return (
    <>
      <PageHeading
        eyebrow="یک قدم فراتر"
        title="پلنی متناسب با مسیر شما"
        description="معرفی ساختار پیشنهادی اشتراک؛ فروش اشتراک هنوز فعال نیست."
      />
      <div className="pricing-toggle" role="group" aria-label="دوره پرداخت">
        <button
          className={!annual ? "active" : ""}
          aria-pressed={!annual}
          onClick={() => setAnnual(false)}
        >
          ماهانه
        </button>
        <button
          className={annual ? "active" : ""}
          aria-pressed={annual}
          onClick={() => setAnnual(true)}
        >
          سالانه <span>۲ ماه هدیه</span>
        </button>
      </div>
      <div className="pricing-grid">
        {plans.map((plan, index) => {
          const recommended = index === 1
          return (
            <article
              className={`panel pricing-card ${recommended ? "recommended" : ""}`}
              key={plan.title}
            >
              {recommended && (
                <span className="pricing-ribbon">پیشنهاد برای مدرسان</span>
              )}
              <span className="icon-tile brand">
                {index === 0 ? (
                  <BookOpen />
                ) : recommended ? (
                  <Sparkles />
                ) : (
                  <GraduationCap />
                )}
              </span>
              <h2>{plan.title}</h2>
              <p>{plan.sub}</p>
              <strong className="price">
                {plan.price ?? (annual ? "۴٬۹۰۰٬۰۰۰" : "۴۹۰٬۰۰۰")}
              </strong>
              <small>
                {recommended
                  ? `تومان / ${annual ? "سال" : "ماه"} · قیمت پیشنهادی`
                  : "ساختار پیشنهادی محصول"}
              </small>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`button ${recommended ? "primary" : "secondary"} full`}
                disabled
              >
                {index === 0 ? "پلن فعلی پیش‌نمایش" : "به‌زودی؛ هنوز فعال نیست"}
              </button>
            </article>
          )
        })}
      </div>
      <p className="pricing-disclaimer">
        <ShieldCheck size={18} />
        قیمت‌ها و امکانات این صفحه پیشنهادی‌اند؛ پرداخت، اشتراک و رزرو مشاوره متصل
        نیستند.
      </p>
    </>
  )
}
