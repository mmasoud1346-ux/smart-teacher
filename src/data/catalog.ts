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
    color: "purple",
    label: "محبوب",
  },
  {
    id: "content",
    title: "تولید محتوای آموزشی",
    desc: "محتوای خلاقانه، متناسب با کلاس شما.",
    icon: FileText,
    color: "blue",
    label: "",
  },
  {
    id: "quiz",
    title: "سازنده آزمون",
    desc: "سؤال‌های هدفمند برای یادگیری عمیق‌تر.",
    icon: GraduationCap,
    color: "orange",
    label: "",
  },
  {
    id: "exercise",
    title: "طراحی تمرین و تکلیف",
    desc: "یادگیری را با تمرین‌های جذاب ماندگار کنید.",
    icon: WandSparkles,
    color: "green",
    label: "جدید",
  },
  {
    id: "project",
    title: "طراح پروژه آموزشی",
    desc: "دانش را به تجربه‌ای عملی تبدیل کنید.",
    icon: FolderOpen,
    color: "pink",
    label: "",
  },
  {
    id: "improve",
    title: "بازبینی محتوای درسی",
    desc: "ساختار و کیفیت محتوایتان را بازبینی کنید.",
    icon: Sparkles,
    color: "purple",
    label: "",
  },
]

export type Tool = typeof tools[number]

export const courses = [
  {
    id: "ai-teachers",
    title: "هوش مصنوعی؛ دستیار جدید شما در کلاس",
    category: "شروع مسیر",
    sessions: 6,
    color: "purple",
    subtitle: "AI FOR EDUCATORS",
    image: assetUrl("/images/course-ai.jpg"),
  },
  {
    id: "creative-content",
    title: "خلق محتوای آموزشی با هوش مصنوعی",
    category: "تولید محتوا",
    sessions: 5,
    color: "green",
    subtitle: "CREATE. TEACH. INSPIRE.",
    image: assetUrl("/images/course-content.jpg"),
  },
  {
    id: "prompting",
    title: "هنر گفت‌وگو با هوش مصنوعی",
    category: "مهارت‌های کاربردی",
    sessions: 4,
    color: "orange",
    subtitle: "THE ART OF PROMPTING",
    image: assetUrl("/images/course-growth.jpg"),
  },
]

export type Course = typeof courses[number]
