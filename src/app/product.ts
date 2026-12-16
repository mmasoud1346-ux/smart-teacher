import { tools } from "../data/catalog"

/**
 * The single description of what Menvio is.
 *
 * The landing page, the page metadata, the SoftwareApplication structured
 * data, the Open Graph tags and llms.txt all read from this module instead of
 * restating the product in slightly different words. If a capability is not
 * true yet, the copy says so here once and every surface stays honest.
 */
export const PRODUCT_NAME = "Menvio"
export const PRODUCT_NAME_FA = "منویو"

/** Home page title: brand first, then what a teacher can do. */
export const PRODUCT_TITLE = "Menvio | طراحی طرح درس و تولید محتوای آموزشی برای معلمان"

export const PRODUCT_DESCRIPTION =
  "منویو فضای کار فارسی معلمان و مدرسان است: شش ابزار برای طرح درس، تولید محتوا، آزمون، تمرین، پروژه و بازبینی. خروجی‌ها با الگوی محلی ساخته می‌شوند؛ بدون ثبت‌نام."

/** Short list for the SoftwareApplication `featureList`. */
export const PRODUCT_FEATURES = tools.map((tool) => tool.title)

export type ProductFaq = { question: string; answer: string }

/**
 * The questions that are visible in the landing FAQ. The FAQPage structured
 * data is generated from exactly this list, so a question can never appear in
 * JSON-LD without being on the page (and the other way round).
 */
export const PRODUCT_FAQS: readonly ProductFaq[] = [
  {
    question: "منویو چیست؟",
    answer:
      "منویو یک فضای کار فارسی برای مدرسان است: شش ابزار برای طراحی درس، تولید محتوا، آزمون، تمرین، پروژه و بازبینی، به‌همراه یک کتابخانه برای نگه‌داری خروجی‌ها.",
  },
  {
    question: "منویو برای چه کسانی مناسب است؟",
    answer:
      "معلمان و دبیران، مدرسان و مربیان، مدرسان دوره‌های آنلاین، سازندگان محتوای آموزشی و مدیران مجموعه‌های آموزشی که می‌خواهند آماده‌سازی را منظم‌تر کنند.",
  },
  {
    question: "چه ابزارهایی ارائه می‌دهد؟",
    answer:
      "شش ابزار: طراح درس هوشمند، تولید محتوای آموزشی، سازنده آزمون، طراحی تمرین و تکلیف، طراح پروژه آموزشی و بازبینی محتوای درسی. هر شش ابزار در صفحهٔ ابزارها فهرست شده‌اند.",
  },
  {
    question: "چطور شروع کنم؟",
    answer:
      "بدون ثبت‌نام وارد فضای کار شوید، یک ابزار انتخاب کنید، موضوع و تنظیمات را بنویسید و خروجی را ویرایش و دانلود کنید. در نسخهٔ فعلی حساب واقعی و پرداخت فعال نیست.",
  },
  {
    question: "به دانش هوش مصنوعی نیاز دارم؟",
    answer:
      "نه. فرم‌ها با زبان ساده طراحی شده‌اند و برای هر ابزار یک موضوع نمونه آماده است. خروجی‌ها با الگوی محلی ساخته می‌شوند و اتصال مدل هنوز فعال نیست؛ اگر فعال شود، همین فرم‌ها بدون تغییر کار می‌کنند.",
  },
  {
    question: "روی موبایل هم کار می‌کند؟",
    answer:
      "بله. منو، فرم‌ها و کارت‌ها برای صفحه‌های کوچک طراحی شده‌اند و خروجی بعد از ساخت در همان صفحه نمایش داده می‌شود.",
  },
  {
    question: "چطور با پشتیبانی در تماس باشم؟",
    answer:
      "در نسخهٔ فعلی تنها کانال فعال، ثبت Issue در مخزن پروژه است. صفحهٔ تماس با ما فهرست کانال‌های فعال و فعال‌نشده را با همین صراحت نشان می‌دهد.",
  },
]

/** Site-wide nodes that every prerendered page carries. */
export function buildSiteGraph(siteUrl: string) {
  return [
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: PRODUCT_NAME,
      alternateName: PRODUCT_NAME_FA,
      url: siteUrl,
      logo: `${siteUrl}favicon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      name: PRODUCT_NAME,
      url: siteUrl,
      inLanguage: "fa-IR",
      publisher: { "@id": `${siteUrl}#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: PRODUCT_NAME,
      alternateName: PRODUCT_NAME_FA,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "fa-IR",
      url: siteUrl,
      description: PRODUCT_DESCRIPTION,
      featureList: [...PRODUCT_FEATURES],
    },
  ]
}

/** Built from `PRODUCT_FAQS`, so it matches the visible landing FAQ exactly. */
export function buildFaqGraph() {
  return {
    "@type": "FAQPage",
    mainEntity: PRODUCT_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}
