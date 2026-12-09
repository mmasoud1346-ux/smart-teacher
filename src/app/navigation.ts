import {
  BookOpen,
  CircleHelp,
  CreditCard,
  FolderOpen,
  GraduationCap,
  History,
  LayoutDashboard,
  Settings,
  WandSparkles,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

/**
 * One source for the sidebar, the breadcrumb and the search index. Before
 * this, the same four destinations were restated in three places.
 */
export const navGroups: NavGroup[] = [
  {
    label: "فضای کاری",
    items: [
      { to: "/", label: "داشبورد", icon: LayoutDashboard },
      { to: "/tools", label: "ابزارهای هوشمند", icon: WandSparkles },
      { to: "/courses", label: "مسیر یادگیری", icon: GraduationCap },
      { to: "/resources", label: "کتابخانه محتوا", icon: FolderOpen },
      { to: "/history", label: "تاریخچه فعالیت‌ها", icon: History },
    ],
  },
  {
    label: "یادگیری و همراهی",
    items: [
      { to: "/blog", label: "مجله منویو", icon: BookOpen },
      { to: "/help", label: "راهنما و پشتیبانی", icon: CircleHelp },
      { to: "/settings", label: "تنظیمات حساب", icon: Settings },
    ],
  },
]

/** Reached from the upgrade card, but still needs a breadcrumb label. */
const pricing: NavItem = {
  to: "/pricing",
  label: "مدیریت اشتراک",
  icon: CreditCard,
}

export const allNav: NavItem[] = [
  ...navGroups.flatMap((group) => group.items),
  pricing,
]

/** The longest matching prefix wins, so `/tools/lesson` names its section. */
export function findActiveNav(pathname: string): NavItem | undefined {
  return allNav
    .filter((item) =>
      item.to === "/" ? pathname === "/" : pathname.startsWith(item.to),
    )
    .sort((a, b) => b.to.length - a.to.length)[0]
}
