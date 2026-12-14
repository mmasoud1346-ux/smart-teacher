import { articles, blogCategorySlugs } from "../data/articles"
import { courses, tools } from "../data/catalog"
import type { PageMeta } from "./meta"

/**
 * The one place that answers "what is this URL called?".
 *
 * Pages still set their own runtime title through `usePageMeta`, but the build
 * has to write a real <title>, description and canonical into each prerendered
 * HTML file before any JavaScript runs — that is what a search or answer
 * engine reads. Keeping the answers here means the build never invents copy.
 */
export type RouteMeta = PageMeta & {
  /** Path relative to the site root, without a leading slash. Empty for `/`. */
  path: string
  /** Structured data appended to the site-wide graph on this page. */
  jsonLd?: Record<string, unknown>[]
}

const blog = {
  title: "مجله منویو",
  description: "تجربه‌ها، راهنماها و نگاه‌های کاربردی به آینده آموزش برای مدرسان.",
}

const toolPages: RouteMeta[] = tools.map((tool) => ({
  path: `tools/${tool.id}`,
  title: tool.title,
  description: `${tool.desc} ${tool.when}`,
  noindex: false,
  jsonLd: [
    {
      "@type": "WebPage",
      name: tool.title,
      description: tool.desc,
      inLanguage: "fa-IR",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "منویو", item: "https://mmasoud1346-ux.github.io/smart-teacher/" },
        { "@type": "ListItem", position: 2, name: "ابزارهای هوشمند", item: "https://mmasoud1346-ux.github.io/smart-teacher/tools" },
        { "@type": "ListItem", position: 3, name: tool.title, item: `https://mmasoud1346-ux.github.io/smart-teacher/tools/${tool.id}` },
      ],
    },
  ],
}))

const coursePages: RouteMeta[] = courses.map((course) => ({
  path: `courses/${course.id}`,
  title: course.title,
  description: `${course.category}؛ ${course.sessions} سرفصل پیشنهادی.`,
  noindex: false,
  jsonLd: [
    {
      "@type": "Course",
      name: course.title,
      description: `${course.category}؛ ${course.sessions} سرفصل پیشنهادی.`,
      inLanguage: "fa-IR",
      provider: {
        "@type": "Organization",
        name: "Menvio",
        url: "https://mmasoud1346-ux.github.io/smart-teacher/",
      },
    },
  ],
}))

const articlePages: RouteMeta[] = articles.map((article) => ({
  path: `blog/${article.slug}`,
  title: article.title,
  description: article.intro,
  noindex: false,
  jsonLd: [
    {
      "@type": "BlogPosting",
      headline: article.title,
      description: article.intro,
      inLanguage: "fa-IR",
      articleSection: article.category,
      author: { "@type": "Organization", name: "تحریریه منویو" },
      publisher: { "@type": "Organization", name: "Menvio" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "منویو", item: "https://mmasoud1346-ux.github.io/smart-teacher/" },
        { "@type": "ListItem", position: 2, name: "مجله منویو", item: "https://mmasoud1346-ux.github.io/smart-teacher/blog" },
        { "@type": "ListItem", position: 3, name: article.title, item: `https://mmasoud1346-ux.github.io/smart-teacher/blog/${article.slug}` },
      ],
    },
  ],
}))

const categoryPages: RouteMeta[] = Object.entries(blogCategorySlugs).map(
  ([category, slug]) => ({
    path: `blog/category/${slug}`,
    title: `مجله منویو؛ ${category}`,
    description: blog.description,
    noindex: false,
  }),
)

/** Public pages, in the order a sitemap should list them. */
export const publicRoutes: RouteMeta[] = [
  {
    path: "welcome",
    title: "Menvio | دستیار هوشمند طراحی و تولید محتوای آموزشی",
    description:
      "منویو؛ دستیار هوشمند طراحی و تولید محتوای آموزشی. شش ابزار طرح درس، محتوا، آزمون، تمرین و پروژه در یک فضای کار فارسی؛ شروع بدون ثبت‌نام.",
    noindex: false,
  },
  {
    path: "tools",
    title: "ابزارهای هوشمند",
    description: "شش دستیار آموزشی برای طرح درس، محتوا، آزمون، تمرین، پروژه و بازبینی.",
    noindex: false,
  },
  ...toolPages,
  {
    path: "courses",
    title: "مسیرهای یادگیری",
    description: "مسیرهای پیشنهادی برای استفادهٔ آگاهانه از هوش مصنوعی در آموزش.",
    noindex: false,
  },
  ...coursePages,
  {
    path: "blog",
    ...blog,
    noindex: false,
  },
  ...articlePages,
  ...categoryPages,
  {
    path: "help",
    title: "مرکز راهنما",
    description: "پاسخ‌های روشن برای شروع، دریافت خروجی و نگه‌داری محتوا در Menvio.",
    noindex: false,
  },
  {
    path: "pricing",
    title: "پلن‌ها و اشتراک",
    description: "ساختار پیشنهادی پلن‌های Menvio برای مدرسان؛ فروش اشتراک هنوز فعال نیست.",
    noindex: false,
  },
  {
    path: "about",
    title: "دربارهٔ منویو",
    description:
      "منویو یک فضای کار فارسی برای مدرسان است: طراحی درس، ساخت محتوای آموزشی، تمرین و آزمون، با شفافیت کامل دربارهٔ وضعیت هر قابلیت.",
    noindex: false,
  },
  {
    path: "contact",
    title: "تماس با ما",
    description:
      "راه‌های ارتباط با تیم منویو: گزارش خطا در مخزن پروژه، مرکز راهنما و وضعیت کانال‌های هنوز راه‌اندازی‌نشده.",
    noindex: false,
  },
  {
    path: "privacy",
    title: "حریم خصوصی",
    description:
      "چه داده‌ای در منویو ذخیره می‌شود، کجا می‌رود و چه چیزی هنوز تعیین نشده است.",
    noindex: false,
  },
  {
    path: "terms",
    title: "شرایط استفاده",
    description: "قواعد استفاده از نسخهٔ پیش‌نمایش منویو و مرزهای مسئولیت آن.",
    noindex: false,
  },
  { path: "login", title: "ورود", description: "پیش‌نمایش فرم ورود Menvio؛ احراز هویت هنوز فعال نیست." },
  { path: "signup", title: "ثبت‌نام", description: "پیش‌نمایش فرم ثبت‌نام Menvio؛ احراز هویت هنوز فعال نیست." },
  { path: "forgot-password", title: "بازیابی رمز عبور", description: "پیش‌نمایش فرم بازیابی رمز؛ ارسال ایمیل هنوز فعال نیست." },
  { path: "resources", title: "کتابخانه محتوای شما", description: "قالب‌های متنی آماده و محتوایی که در همین نشست ساخته‌اید؛ قابل دانلود و ویرایش." },
  { path: "resources/templates", title: "قالب‌های آماده", description: "قالب‌های متنی آماده و محتوایی که در همین نشست ساخته‌اید؛ قابل دانلود و ویرایش." },
  { path: "resources/mine", title: "محتوای من", description: "قالب‌های متنی آماده و محتوایی که در همین نشست ساخته‌اید؛ قابل دانلود و ویرایش." },
]

/** Workspace pages: prerendered so deep links answer 200, but never indexed. */
export const privateRoutes: RouteMeta[] = [
  { path: "dashboard", title: "داشبورد", description: "خلاصهٔ فضای کار، ابزارهای هوشمند و فعالیت‌های اخیر شما." },
  { path: "history", title: "تاریخچه فعالیت‌ها", description: "محتواهای نگه‌داری‌شده در این نشست، با ترتیب زمانی." },
  { path: "settings", title: "تنظیمات حساب", description: "اطلاعات و ترجیحات فضای کار خود را ویرایش کنید." },
]

export const allRoutes: RouteMeta[] = [...publicRoutes, ...privateRoutes]

/** The root URL serves the landing page; the client then routes to /welcome. */
export const rootRoute: RouteMeta = { ...publicRoutes[0], path: "" }

export function findRouteMeta(path: string): RouteMeta | undefined {
  const clean = path.replace(/^\/+|\/+$/g, "")
  if (!clean) return rootRoute
  return allRoutes.find((route) => route.path === clean)
}
