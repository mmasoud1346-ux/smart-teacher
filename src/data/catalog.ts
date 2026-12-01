import {
  BookOpen,
  FileText,
  FolderOpen,
  GraduationCap,
  Sparkles,
  WandSparkles,
} from "lucide-react"
import { assetUrl } from "../assets"

/**
 * Product catalog lives in the data layer so the navigation shell, the
 * dashboard, the tool pages and the search index all read one source instead
 * of duplicating copy inside a UI component.
 */
export const tools = [
  {
    id: "lesson",
    title: "طراح درس هوشمند",
    desc: "از یک ایده، به یک طرح درس کامل برسید.",
    icon: BookOpen,
    color: "brand",
    category: "طراحی آموزش",
    label: "محبوب",
  },
  {
    id: "content",
    title: "تولید محتوای آموزشی",
    desc: "محتوای خلاقانه، متناسب با کلاس شما.",
    icon: FileText,
    color: "sky",
    category: "تولید محتوا",
    label: "",
  },
  {
    id: "quiz",
    title: "سازنده آزمون",
    desc: "سؤال‌های هدفمند برای یادگیری عمیق‌تر.",
    icon: GraduationCap,
    color: "navy",
    category: "ارزیابی و تمرین",
    label: "",
  },
  {
    id: "exercise",
    title: "طراحی تمرین و تکلیف",
    desc: "یادگیری را با تمرین‌های جذاب ماندگار کنید.",
    icon: WandSparkles,
    color: "success",
    category: "ارزیابی و تمرین",
    label: "جدید",
  },
  {
    id: "project",
    title: "طراح پروژه آموزشی",
    desc: "دانش را به تجربه‌ای عملی تبدیل کنید.",
    icon: FolderOpen,
    color: "accent",
    category: "طراحی آموزش",
    label: "",
  },
  {
    id: "improve",
    title: "بازبینی محتوای درسی",
    desc: "ساختار و کیفیت محتوایتان را بازبینی کنید.",
    icon: Sparkles,
    color: "brand",
    category: "تولید محتوا",
    label: "",
  },
]

export type Tool = typeof tools[number]

/**
 * Filter tabs are derived from the catalog instead of being restated in the
 * tools page, so adding a tool with a new category also adds its filter.
 */
export const toolCategories = [...new Set(tools.map(tool => tool.category))]

export const courses = [
  {
    id: "ai-teachers",
    title: "هوش مصنوعی؛ دستیار جدید شما در کلاس",
    category: "شروع مسیر",
    sessions: 6,
    color: "brand",
    subtitle: "AI FOR EDUCATORS",
    image: assetUrl("/images/course-ai.jpg"),
  },
  {
    id: "creative-content",
    title: "خلق محتوای آموزشی با هوش مصنوعی",
    category: "تولید محتوا",
    sessions: 5,
    color: "success",
    subtitle: "CREATE. TEACH. INSPIRE.",
    image: assetUrl("/images/course-content.jpg"),
  },
  {
    id: "prompting",
    title: "هنر گفت‌وگو با هوش مصنوعی",
    category: "مهارت‌های کاربردی",
    sessions: 4,
    color: "navy",
    subtitle: "THE ART OF PROMPTING",
    image: assetUrl("/images/course-growth.jpg"),
  },
]

export type Course = typeof courses[number]
