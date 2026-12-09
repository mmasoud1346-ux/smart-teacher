import { articles } from "./data/articles"
import { courses, tools } from "./data/catalog"
import { matchesQuery } from "./utils"

export type SearchEntry = {
  title: string
  hint: string
  path: string
}

type SavedLike = { id: string; title: string; type: string }

const pages: SearchEntry[] = [
  { title: "داشبورد", hint: "صفحه", path: "/dashboard" },
  { title: "ابزارهای هوشمند", hint: "صفحه", path: "/tools" },
  { title: "مسیر یادگیری", hint: "صفحه", path: "/courses" },
  { title: "کتابخانه محتوا", hint: "صفحه", path: "/resources" },
  { title: "قالب‌های آماده", hint: "کتابخانه", path: "/resources/templates" },
  { title: "محتوای من", hint: "کتابخانه", path: "/resources/mine" },
  { title: "تاریخچه فعالیت‌ها", hint: "صفحه", path: "/history" },
  { title: "مجله منویو", hint: "صفحه", path: "/blog" },
  { title: "تنظیمات حساب", hint: "صفحه", path: "/settings" },
  { title: "مدیریت اشتراک", hint: "صفحه", path: "/pricing" },
  { title: "راهنما و پشتیبانی", hint: "صفحه", path: "/help" },
  { title: "معرفی محصول", hint: "صفحه", path: "/welcome" },
  { title: "دربارهٔ منویو", hint: "صفحه", path: "/about" },
  { title: "تماس با ما", hint: "صفحه", path: "/contact" },
  { title: "حریم خصوصی", hint: "صفحه", path: "/privacy" },
  { title: "شرایط استفاده", hint: "صفحه", path: "/terms" },
]

/**
 * One index for the global search: tools, learning paths, published articles,
 * static pages and whatever the visitor saved during this session. Earlier the
 * search only covered tools and navigation, so a published article or a saved
 * draft was unfindable.
 */
export function buildSearchIndex(saved: SavedLike[] = []): SearchEntry[] {
  return [
    ...tools.map((tool) => ({
      title: tool.title,
      hint: "ابزار",
      path: `/tools/${tool.id}`,
    })),
    ...courses.map((course) => ({
      title: course.title,
      hint: "مسیر یادگیری",
      path: `/courses/${course.id}`,
    })),
    ...articles.map((article) => ({
      title: article.title,
      hint: "مقاله",
      path: `/blog/${article.slug}`,
    })),
    ...saved.map((item) => ({
      title: item.title,
      hint: item.type,
      path: "/resources",
    })),
    ...pages,
  ]
}

export function searchIndex(entries: SearchEntry[], query: string): SearchEntry[] {
  const needle = query.trim()
  if (!needle) return entries
  return entries.filter(
    (entry) => matchesQuery(entry.title, needle) || matchesQuery(entry.hint, needle),
  )
}
