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
    when: "پیش از هر جلسه، وقتی ساختار و توزیع زمان روشن نیست.",
    outputs: [
      "طرح جلسه با چهار مرحله و سهم زمانی هر بخش",
      "پرسش‌های فعال‌سازی دانش قبلی و جمع‌بندی",
      "راهنمای تطبیق برای نیازهای متفاوت",
    ],
  },
  {
    id: "content",
    title: "تولید محتوای آموزشی",
    desc: "محتوای خلاقانه، متناسب با کلاس شما.",
    icon: FileText,
    color: "sky",
    category: "تولید محتوا",
    label: "",
    when: "وقتی متن یا روایت درس باید از صفر نوشته شود.",
    outputs: [
      "مقدمه، بدنه و جمع‌بندی با ترتیب منطقی",
      "نمونه و غیرنمونه برای روشن شدن مرز مفهوم",
      "فعالیت کوتاه برای تثبیت یادگیری",
    ],
  },
  {
    id: "quiz",
    title: "سازنده آزمون",
    desc: "سؤال‌های هدفمند برای یادگیری عمیق‌تر.",
    icon: GraduationCap,
    color: "navy",
    category: "ارزیابی و تمرین",
    label: "",
    when: "پیش از آزمون، وقتی سؤال‌ها باید به هدف درس وصل باشند.",
    outputs: [
      "نقشه آزمون با سطح‌های فهم، کاربرد و تحلیل",
      "بارم و ملاک تصحیح برای هر سؤال",
      "یادداشت مدرس برای تکمیل پاسخ‌نامه",
    ],
  },
  {
    id: "exercise",
    title: "طراحی تمرین و تکلیف",
    desc: "یادگیری را با تمرین‌های جذاب ماندگار کنید.",
    icon: WandSparkles,
    color: "sky",
    category: "ارزیابی و تمرین",
    label: "جدید",
    when: "برای تمرین کلاسی یا تکلیف، در سه سطح دشواری.",
    outputs: [
      "تمرین سه‌سطحی: بازیابی، کاربرد و انتقال",
      "چارچوب بازخورد سازنده برای هر پاسخ",
      "معیار موفقیت روشن و قابل بررسی",
    ],
  },
  {
    id: "project",
    title: "طراح پروژه آموزشی",
    desc: "دانش را به تجربه‌ای عملی تبدیل کنید.",
    icon: FolderOpen,
    color: "accent",
    category: "طراحی آموزش",
    label: "",
    when: "وقتی می‌خواهید دانش به یک تجربهٔ عملی تبدیل شود.",
    outputs: [
      "پرسش راهنما و خروجی مشخص برای پروژه",
      "پنج مرحله با تقسیم نقش‌ها",
      "روبریک ارزیابی با وزن هر معیار",
    ],
  },
  {
    id: "improve",
    title: "بازبینی محتوای درسی",
    desc: "ساختار و کیفیت محتوایتان را بازبینی کنید.",
    icon: Sparkles,
    color: "brand",
    category: "تولید محتوا",
    label: "",
    when: "پیش از تدریس یا انتشار، برای بازبینی محتوای موجود.",
    outputs: [
      "چک‌لیست هم‌راستایی فعالیت‌ها با هدف یادگیری",
      "بررسی صحت، بار شناختی و دسترس‌پذیری",
      "پیشنهاد یک ارزیابی کوتاه در پایان",
    ],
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
    image: {
      src: assetUrl("/images/course-ai-assistant.png"),
      webp: assetUrl("/images/course-ai-assistant.webp"),
      width: 1024,
      height: 576,
      alt: "کرهٔ نورانی آبی با حلقه‌های شیشه‌ای؛ نماد دستیار هوشمند در کلاس",
    },
  },
  {
    id: "creative-content",
    title: "خلق محتوای آموزشی با هوش مصنوعی",
    category: "تولید محتوا",
    sessions: 5,
    color: "sky",
    subtitle: "CREATE. TEACH. INSPIRE.",
    image: {
      src: assetUrl("/images/course-content-blue.jpg"),
      webp: assetUrl("/images/course-content-blue.webp"),
      width: 900,
      height: 506,
      alt: "مدرس در حال ساختن محتوای آموزشی با رایانه",
    },
  },
  {
    id: "prompting",
    title: "هنر گفت‌وگو با هوش مصنوعی",
    category: "مهارت‌های کاربردی",
    sessions: 4,
    color: "navy",
    subtitle: "THE ART OF PROMPTING",
    image: {
      src: assetUrl("/images/course-growth-blue.jpg"),
      webp: assetUrl("/images/course-growth-blue.webp"),
      width: 900,
      height: 506,
      alt: "مدرس در حال گفت‌وگو با هوش مصنوعی برای طراحی فعالیت کلاسی",
    },
  },
]

export type Course = typeof courses[number]
