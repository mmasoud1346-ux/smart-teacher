import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Copy,
  Download,
  FileText,
  FolderOpen,
  GraduationCap,
  LoaderCircle,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  WandSparkles,
} from "lucide-react"
import {
  CourseCard,
  courses,
  fa,
  Modal,
  SectionHeading,
  ToolCard,
  tools,
  useWorkspace,
} from "../App"
import { articles } from "../data/articles"
import { toolCategories } from "../data/catalog"
import { matchesQuery, safeFilename, scrollToId, uid } from "../utils"
import { aiEnabled, aiErrorMessage, generateWithAi } from "../ai"

export type Section = "tools" | "courses" | "resources" | "blog" | "history" | "settings" | "pricing" | "help" | "not-found"
const copy: Record<Section, [string, string, string]> = {
  tools: [
    "جعبه‌ابزار شما",
    "یک ایده از تو، هزار امکان برای آموزش",
    "دستیار تخصصی‌ات را انتخاب کن و ساختن را شروع کن.",
  ],
  courses: [
    "آکادمی منویو",
    "یادگیری امروز، تدریس بهتر فردا",
    "مسیرهای پیشنهادی برای استفاده آگاهانه از هوش مصنوعی در آموزش.",
  ],
  resources: [
    "همه ایده‌ها، یک‌جا",
    "کتابخانه محتوای شما",
    "قالب‌های کاربردی و محتوایی که در همین نشست ساخته‌اید.",
  ],
  blog: [
    "مجله منویو",
    "ایده‌های تازه، برای کلاس‌های فردا",
    "تجربه‌ها، راهنماها و نگاه‌های کاربردی به آینده آموزش.",
  ],
  history: [
    "ردپای ایده‌های شما",
    "تاریخچه فعالیت‌ها",
    "محتواهای نگه‌داری‌شده در این نشست را مرور کنید.",
  ],
  settings: [
    "فضای شخصی شما",
    "تنظیمات حساب",
    "اطلاعات و ترجیحات فضای کار خود را ویرایش کنید.",
  ],
  pricing: [
    "یک قدم فراتر",
    "پلنی متناسب با مسیر شما",
    "معرفی ساختار پیشنهادی اشتراک؛ فروش اشتراک هنوز فعال نیست.",
  ],
  help: [
    "همراه شما هستیم",
    "مرکز راهنما",
    "از اولین ایده تا دریافت خروجی؛ پاسخ‌های روشن برای شروعی ساده.",
  ],
  "not-found": [
    "خطای ۴۰۴",
    "این مسیر هنوز ساخته نشده",
    "اما ایده بعدی شما در داشبورد منتظرتان است.",
  ],
}
export function downloadText(title: string, text: string) {
  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + text], { type: "text/plain;charset=utf-8" }),
  )
  const a = document.createElement("a")
  a.href = url
  a.download = `${safeFilename(title)}.txt`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
export default function SectionPage({ section }: { section: Section }) {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("همه")
  const [selected, setSelected] = useState<string | null>(null)
  useEffect(() => {
    setQuery("")
    setFilter("همه")
    setSelected(null)
  }, [section])
  const { saved, remove } = useWorkspace()
  const c = copy[section]
  const filteredTools = tools.filter(
    (t) =>
      matchesQuery(t.title + " " + t.desc, query) &&
      (filter === "همه" || t.category === filter),
  )
  const templates = [
    {
      title: "قالب طراحی درس ۴۵ دقیقه‌ای",
      type: "قالب",
      body: "هدف یادگیری:\nپیش‌نیازها:\nشروع و ارزشیابی آغازین (۵ دقیقه):\nآموزش و مدل‌سازی (۱۰ دقیقه):\nتمرین هدایت‌شده (۱۵ دقیقه):\nکار مستقل (۱۰ دقیقه):\nخروج و ارزیابی (۵ دقیقه):\nتطبیق برای نیازهای متفاوت:\nمنابع و بررسی صحت:",
    },
    {
      title: "چک‌لیست کنترل کیفیت محتوای AI",
      type: "چک‌لیست",
      body: "□ تطابق با هدف یادگیری\n□ بررسی ادعاها با منبع معتبر\n□ تناسب زبان با سن مخاطب\n□ حذف اطلاعات شخصی دانش‌آموزان\n□ بررسی سوگیری و کلیشه\n□ تأیید پاسخ‌نامه و بارم‌بندی\n□ جایگزین دسترس‌پذیر برای تصویر و صوت\n□ بازبینی نهایی مدرس",
    },
    {
      title: "راهنمای پرامپت‌نویسی برای مدرسان",
      type: "راهنما",
      body: "نقش: به‌عنوان یک طراح آموزشی کمک کن.\nمخاطب: سن، پایه، دانش قبلی و نیازها را مشخص کنید.\nهدف: یک نتیجه قابل مشاهده تعیین کنید.\nزمینه: زمان، ابزارهای در دسترس و اندازه کلاس.\nخروجی: ساختار، تعداد بخش‌ها و طول مورد نظر.\nکنترل کیفیت: ابهام‌ها را بپرس و منابع نامطمئن را مشخص کن.\nاطلاعات شناسایی دانش‌آموزان را وارد نکنید.",
    },
  ]
  const visibleArticles = articles.filter(
    (a) =>
      (filter === "همه" || a.category === filter) &&
      matchesQuery(a.title + " " + a.intro, query),
  )
  const visibleSaved = saved.filter((i) => matchesQuery(i.title, query))
  const visibleTemplates = templates.filter((t) => matchesQuery(t.title, query))
  const filterCount =
    section === "tools"
      ? filteredTools.length
      : section === "blog"
        ? visibleArticles.length
        : filter === "قالب‌های آماده"
          ? visibleTemplates.length
          : filter === "محتوای من"
            ? visibleSaved.length
            : visibleTemplates.length + visibleSaved.length
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">{c[0]}</span>
        <h1>{c[1]}</h1>
        <p>{c[2]}</p>
      </div>
      {["tools", "blog", "resources"].includes(section) && (
        <div className="filter-bar">
          <div className="filter-tabs" role="group" aria-label="دسته‌بندی">
            {(section === "blog"
              ? ["همه", "آینده آموزش", "راهنمای عملی", "ارزشیابی"]
              : section === "resources"
                ? ["همه", "قالب‌های آماده", "محتوای من"]
                : ["همه", ...toolCategories]
            ).map((tab) => (
              <button
                key={tab}
                aria-pressed={filter === tab}
                className={filter === tab ? "active" : ""}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="filter-count" aria-live="polite">
            {fa(filterCount)}{" "}
            {section === "blog" ? "مقاله" : section === "tools" ? "ابزار" : "مورد"}
          </span>
          <label className="search-field">
            <Search size={17} />
            <input
              aria-label="جستجو در این صفحه"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو..."
            />
          </label>
        </div>
      )}
      {section === "tools" && (
        <>
          <div className="info-banner">
            <ShieldCheck size={20} />
            <span>
              محیط آزمایشی طراحی: خروجی‌ها الگوهای محلی هستند، نه پاسخ یک مدل هوش
              مصنوعی متصل.
            </span>
          </div>
          <div className="tools-grid full-tools">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          {!filteredTools.length && <Empty />}
        </>
      )}
      {section === "courses" && (
        <>
          <div className="learning-feature">
            <span className="icon-tile brand">
              <GraduationCap size={26} />
            </span>
            <div>
              <h2>از شناخت ابزار تا استفاده مسئولانه</h2>
              <p>
                مسیرها شامل سرفصل و تمرین پیشنهادی‌اند. ویدیو، ثبت‌نام و گواهی
                هنوز ارائه نمی‌شوند.
              </p>
            </div>
            <span className="badge">پیش‌نمایش آکادمی</span>
          </div>
          <div className="courses-grid all-courses">
            {courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </>
      )}
      {section === "resources" && (
        <>
          {filter !== "محتوای من" && (
            <section>
              <SectionHeading
                title="برای شروع، از یک قالب کمک بگیر"
                subtitle="فایل‌های متنی واقعی، قابل ویرایش در هر ویرایشگر."
              />
              <div className="templates-grid">
                {visibleTemplates.map((t) => (
                  <article className="template-card panel" key={t.title}>
                    <span className="icon-tile brand">
                      <FileText />
                    </span>
                    <span className="eyebrow">{t.type} · TXT</span>
                    <h3>{t.title}</h3>
                    <button
                      className="text-link"
                      onClick={() => downloadText(t.title, t.body)}
                    >
                      دریافت قالب
                      <Download size={16} />
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
          {filter !== "قالب‌های آماده" && (
            <section className="saved-section">
              <SectionHeading
                title="محتوای من"
                subtitle="فقط در همین نشست مرورگر؛ برای نگه‌داری دائمی، فایل را دانلود کنید."
                to="/tools"
                action="محتوای جدید"
              />
              {!visibleSaved.length ? (
                <Empty
                  title="هنوز محتوایی اینجا نیست"
                  text="از ابزارهای هوشمند یک نمونه بسازید و به کتابخانه اضافه کنید."
                  link
                />
              ) : (
                <div className="content-table">
                  <div className="table-head">
                    <span>عنوان محتوا</span>
                    <span>نوع</span>
                    <span>تاریخ</span>
                    <span>عملیات</span>
                  </div>
                  {visibleSaved.map((item) => (
                    <div className="table-row" key={item.id}>
                      <button
                        className="table-title"
                        onClick={() => setSelected(item.id)}
                      >
                        <FileText size={18} />
                        {item.title}
                      </button>
                      <span className="badge neutral">{item.type}</span>
                      <small>{item.date}</small>
                      <span className="row-actions">
                        <button
                          className="icon-button"
                          aria-label={`دانلود ${item.title}`}
                          onClick={() => downloadText(item.title, item.body)}
                        >
                          <Download size={17} />
                        </button>
                        <button
                          className="icon-button danger"
                          aria-label={`حذف ${item.title}`}
                          onClick={() => setSelected(`delete:${item.id}`)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}
      {section === "history" && (
        <section className="activity-section">
          <SectionHeading
            title="فعالیت‌های این نشست"
            subtitle="هر محتوا با زمان ساخت؛ ترتیب زمانی از تازه به قدیم."
            to="/tools"
            action="محتوای جدید"
          />
          {!visibleSaved.length ? (
            <Empty
              title="هنوز فعالیتی ثبت نشده"
              text="هر محتوایی که بسازید و نگه دارید، اینجا با ترتیب زمانی فهرست می‌شود."
              link
            />
          ) : (
            <ol className="activity-timeline">
              {visibleSaved.map((item) => (
                <li className="activity-item" key={item.id}>
                  <span className="activity-node" aria-hidden="true">
                    <FileText size={15} />
                  </span>
                  <div className="activity-body">
                    <div className="activity-head">
                      <button
                        className="activity-title"
                        onClick={() => setSelected(item.id)}
                      >
                        {item.title}
                      </button>
                      <span className="badge neutral">{item.type}</span>
                    </div>
                    <small className="activity-date">{item.date}</small>
                    <div className="activity-actions">
                      <button
                        className="text-link"
                        onClick={() => downloadText(item.title, item.body)}
                      >
                        <Download size={15} />
                        دانلود
                      </button>
                      <button
                        className="text-link danger"
                        onClick={() => setSelected(`delete:${item.id}`)}
                      >
                        <Trash2 size={15} />
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      )}
      {section === "blog" && (
        <>
          <div className="articles-grid">
            {visibleArticles.map((a, index) => (
                <Link
                  className={`article-card ${
                    index === 0 && filter === "همه" && !query ? "featured" : ""
                  }`}
                  key={a.slug}
                  to={`/blog/${a.slug}`}
                >
                  <div className={`article-art ${a.color}`}>
                    <a.icon size={62} strokeWidth={1} />
                    <span dir="ltr">
                      FIELD NOTES / 0{articles.indexOf(a) + 1}
                    </span>
                  </div>
                  <div className="article-card-copy">
                    <span className="eyebrow">{a.category}</span>
                    <h2>{a.title}</h2>
                    <p>{a.intro}</p>
                    <div className="article-meta">
                      <span>تحریریه منویو</span>
                      <span>
                        <Clock3 size={13} />
                        {a.time} دقیقه
                      </span>
                    </div>
                    <span className="text-link">
                      مطالعه مقاله
                      <ArrowLeft size={16} />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
          {!visibleArticles.length && <Empty />}
        </>
      )}
      {section === "settings" && <SettingsForm />}
      {section === "pricing" && <Pricing />}
      {section === "help" && <Help />}
      {section === "not-found" && (
        <div className="empty-state panel">
          <span className="error-number">۴۰۴</span>
          <h2>یک مسیر تازه انتخاب کنیم؟</h2>
          <Link className="button primary" to="/">
            <ArrowRight size={17} />
            بازگشت به داشبورد
          </Link>
        </div>
      )}
      {selected && selected.startsWith("delete:") && (
        <Modal title="این محتوا حذف شود؟" onClose={() => setSelected(null)}>
          <p className="muted">
            این عمل، محتوا را از کتابخانه این نشست حذف می‌کند و قابل بازگشت نیست.
          </p>
          <div className="button-row">
            <button
              className="button danger-button"
              onClick={() => {
                remove(selected.slice(7))
                setSelected(null)
              }}
            >
              حذف محتوا
            </button>
            <button
              className="button secondary"
              onClick={() => setSelected(null)}
            >
              انصراف
            </button>
          </div>
        </Modal>
      )}
      {selected &&
        !selected.startsWith("delete:") &&
        saved.find((i) => i.id === selected) && (
          <Modal
            title={saved.find((i) => i.id === selected)!.title}
            onClose={() => setSelected(null)}
          >
            <pre className="content-preview">
              {saved.find((i) => i.id === selected)!.body}
            </pre>
            <button
              className="button primary"
              onClick={() => {
                const item = saved.find((i) => i.id === selected)!
                downloadText(item.title, item.body)
              }}
            >
              <Download size={16} />
              دانلود فایل متنی
            </button>
          </Modal>
        )}
    </>
  )
}

function Empty({
  title = "نتیجه‌ای پیدا نشد",
  text = "فیلترها یا عبارت جستجو را تغییر دهید.",
  link = false,
}) {
  return (
    <div className="empty-state panel">
      <FolderOpen size={37} />
      <h3>{title}</h3>
      <p>{text}</p>
      {link && (
        <Link to="/tools" className="button primary">
          <Plus size={16} />
          ساخت اولین محتوا
        </Link>
      )}
    </div>
  )
}

export function buildSample(
  id: string,
  topic: string,
  level: string,
  duration: string,
  objective: string,
) {
  const header = `موضوع: ${topic}\nمخاطب: ${level}\nزمان: ${duration} دقیقه\nهدف: ${objective || "درک مفهوم و کاربرد آن در یک موقعیت واقعی"}\n\n`
  const bodies: Record<string, string> = {
    lesson: `۱. فعال‌سازی دانش قبلی (۱۰٪ زمان)\nاز یادگیرنده‌ها بخواهید یک تجربه مرتبط با «${topic}» بیان کنند. پاسخ‌ها را بدون قضاوت روی تخته دسته‌بندی کنید.\n\n۲. کاوش و توضیح (۳۰٪ زمان)\nمفهوم اصلی را با یک مثال ملموس متناسب با ${level} معرفی کنید. از دانش‌آموزان بخواهید توضیح را با کلمات خود بازگو کنند.\n\n۳. تمرین گروهی (۴۰٪ زمان)\nگروه‌های سه‌نفره یک مسئله مرتبط با موضوع انتخاب کنند و راه‌حل خود را همراه با دلیل ارائه دهند. نقش‌ها: تسهیل‌گر، ثبت‌کننده و ارائه‌دهنده.\n\n۴. ارزیابی و جمع‌بندی (۲۰٪ زمان)\nهر یادگیرنده یک نکته تازه، یک مثال و یک پرسش باقی‌مانده را بنویسد. پاسخ‌ها مبنای طراحی جلسه بعد باشند.\n\nتطبیق: راهنمای تصویری و زمان بیشتر برای نیازهای متفاوت فراهم کنید.`,
    content: `عنوان درس: آشنایی کاربردی با ${topic}\n\nمقدمه\nپیش از شروع، از مخاطب بخواهید حدس بزند این موضوع کجای زندگی او کاربرد دارد. یک مثال واقعی و قابل بررسی انتخاب کنید.\n\nبدنه پیشنهادی\n• تعریف مفهوم با زبان مناسب ${level}\n• نمایش یک نمونه و یک غیرنمونه برای روشن شدن مرز مفهوم\n• توضیح گام‌به‌گام یک کاربرد\n• پرسش مکث: «چرا این روش را انتخاب کردیم؟»\n\nفعالیت\nاز مخاطب بخواهید توضیحی کوتاه برای یک هم‌کلاسی بنویسد و یک تصویر یا نمودار به آن اضافه کند.\n\nجمع‌بندی\nسه نکته کلیدی را با مشارکت کلاس استخراج و صحت آن‌ها را با منبع درس بررسی کنید.`,
    quiz: `نقشه آزمون پیشنهادی برای ${topic}\n\n۱. فهم مفهوم (۲ نمره)\nمفهوم اصلی موضوع را با زبان خود توضیح دهید و یک مثال بزنید.\nملاک تصحیح: درستی تعریف (۱)، ارتباط مثال (۱).\n\n۲. کاربرد (۳ نمره)\nیک موقعیت واقعی مرتبط با موضوع توصیف کنید و توضیح دهید چگونه از آموخته‌ها برای حل آن استفاده می‌کنید.\nملاک: تشخیص مسئله، انتخاب روش، استدلال؛ هرکدام ۱ نمره.\n\n۳. تحلیل (۳ نمره)\nدو راه‌حل متفاوت برای یک مسئله مرتبط پیشنهاد دهید. مزیت و محدودیت هرکدام چیست؟\nملاک: مقایسه مستدل (۲)، اشاره به محدودیت (۱).\n\n۴. بازاندیشی (۲ نمره)\nکدام بخش برایتان چالش‌برانگیز بود و برای یادگیری بهتر چه می‌کنید؟\n\nیادداشت مدرس: این‌ها قالب سؤال هستند؛ پیش از اجرا باید با محتوای تدریس‌شده تکمیل و پاسخ‌نامه تخصصی تهیه شود.`,
    exercise: `تمرین سه‌مرحله‌ای: ${topic}\n\nسطح اول؛ بازیابی\nسه واژه کلیدی درس را پیدا و هرکدام را در یک جمله توضیح دهید.\n\nسطح دوم؛ کاربرد\nیک مثال جدید پیدا کنید که در کلاس بررسی نشده باشد. ارتباط آن را با مفهوم درس توضیح دهید.\n\nسطح سوم؛ انتقال\nبرای یک هم‌کلاسی که هنوز این موضوع را یاد نگرفته یک راهنمای کوتاه بسازید. می‌توانید متن، نمودار یا توضیح صوتی ارائه کنید.\n\nبازخورد\nابتدا یک نقطه قوت را مشخص کنید، سپس یک سؤال برای عمیق‌تر شدن پاسخ بپرسید و یک گام بعدی عملی پیشنهاد دهید.\n\nمعیار موفقیت: دقت مفهومی، مثال مرتبط و شفافیت توضیح.`,
    project: `پروژه: ${topic} در زندگی واقعی\n\nپرسش راهنما\nاین مفهوم چگونه می‌تواند یک مسئله کوچک در محیط پیرامون را بهتر کند؟\n\nخروجی\nیک پوستر، گزارش کوتاه یا نمونه اولیه با توضیح فرایند ساخت.\n\nمراحل\n۱. انتخاب مسئله و محدود کردن دامنه\n۲. گردآوری اطلاعات از دو منبع معتبر\n۳. طراحی راه‌حل و تقسیم نقش‌ها\n۴. ساخت نمونه و دریافت بازخورد\n۵. بازنگری و ارائه نتیجه\n\nروبریک\nصحت علمی ۳۰٪، شواهد و استدلال ۳۰٪، کیفیت فرایند ۲۵٪، وضوح ارائه ۱۵٪.\n\nملاحظه: زمان انتخاب‌شده را برای شروع پروژه در کلاس در نظر بگیرید؛ پروژه کامل به چند جلسه نیاز دارد.`,
    improve: `چارچوب بازبینی: ${topic}\n\n۱. هم‌راستایی\nآیا هر فعالیت به هدف یادگیری مشخصی متصل است؟ بخش‌های نامرتبط را علامت بزنید.\n\n۲. صحت و شواهد\nادعاها، اعداد و نقل‌قول‌ها را با منبع معتبر تطبیق دهید. منابع نامطمئن را حذف یا مشخص کنید.\n\n۳. بار شناختی\nهر بخش را به یک مفهوم اصلی محدود کنید. اصطلاح‌های تازه را تعریف و مثال ملموس اضافه کنید.\n\n۴. دسترس‌پذیری\nبرای تصویر متن جایگزین و برای صوت متن پیاده‌شده در نظر بگیرید. به تفاوت سرعت یادگیری توجه کنید.\n\n۵. ارزیابی\nیک پرسش کوتاه اضافه کنید که رسیدن به هدف را نشان دهد.\n\nتوجه: این ابزار متن شما را تحلیل نکرده است؛ این خروجی یک چک‌لیست بازبینی محلی است.`,
  }
  return (
    header +
    bodies[id] +
    "\n\n— نمونه محلی قابل ویرایش؛ صحت علمی و تناسب آموزشی باید توسط مدرس بررسی شود. —"
  )
}

/**
 * Ready-made topics lower the blank-page cost of the first run without
 * pretending to be model output: the teacher still edits every field.
 */
const topicExamples: Record<string, string[]> = {
  lesson: ["چرخه آب و نقش آن در طبیعت", "کسرهای مساوی", "انرژی‌های تجدیدپذیر"],
  content: ["مقدمه‌ای بر فتوسنتز", "نقشه‌خوانی برای پایه ششم", "قصه‌نویسی خلاق"],
  quiz: ["آزمون فصل جریان الکتریکی", "درک مطلب متن ادبی", "اعداد اعشاری"],
  exercise: ["تمرین‌های تنوع زیستی", "نوشتن نامه رسمی", "مساحت شکل‌های مرکب"],
  project: ["پروژه صرفه‌جویی آب مدرسه", "طراحی بازی آموزشی", "کاوش اقلیم محلی"],
  improve: ["بازبینی طرح درس نور", "بهبود آزمون ریاضی", "ویرایش محتوای تاریخ"],
}

export function ToolPage() {
  const { toolId } = useParams()
  const tool = tools.find((t) => t.id === toolId)
  const { save, notify } = useWorkspace()
  const [topic, setTopic] = useState("")
  const [level, setLevel] = useState("متوسطه اول")
  const [duration, setDuration] = useState("۴۵")
  const [objective, setObjective] = useState("")
  const [result, setResult] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle")
  const [error, setError] = useState("")
  const [contentId, setContentId] = useState("")
  const [generatedTitle, setGeneratedTitle] = useState("")
  // AI is opt-in: teaching material can contain student details, so the local
  // template stays the default even when a proxy is configured.
  const [useAi, setUseAi] = useState(false)
  const generationTimer = useRef<number | undefined>(undefined)
  const abortRef = useRef<AbortController | null>(null)
  const resultRef = useRef<HTMLElement>(null)
  useEffect(() => {
    setTopic("")
    setObjective("")
    setResult("")
    setStatus("idle")
    setError("")
    return () => {
      window.clearTimeout(generationTimer.current)
      // Leaving the tool must not let a late answer land in the next tool's
      // editor, so the in-flight request is cancelled.
      abortRef.current?.abort()
    }
  }, [toolId])
  // On a phone the editor sits below the form, so a finished result would
  // otherwise appear off-screen with no sign that anything happened.
  useEffect(() => {
    if (status === "ready") {
      resultRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" })
    }
  }, [status])
  if (!tool) return <SectionPage section="not-found" />
  const resetForm = () => {
    setTopic("")
    setObjective("")
    setResult("")
    setStatus("idle")
    setError("")
  }
  const Icon = tool.icon
  const start = async () => {
    if (topic.trim().length < 3) {
      setError("موضوع را با حداقل ۳ نویسه وارد کنید.")
      return
    }
    setError("")
    setStatus("loading")
    window.clearTimeout(generationTimer.current)
    abortRef.current?.abort()
    if (!useAi) {
      generationTimer.current = window.setTimeout(() => {
        setResult(buildSample(tool.id, topic, level, duration, objective))
        setGeneratedTitle(topic.trim())
        setContentId(uid())
        setStatus("ready")
      }, 650)
      return
    }
    const controller = new AbortController()
    abortRef.current = controller
    try {
      const text = await generateWithAi(
        {
          task: tool.id,
          topic,
          audience: level,
          duration,
          objective,
        },
        controller.signal,
      )
      if (controller.signal.aborted) return
      setResult(text)
      setGeneratedTitle(topic.trim())
      setContentId(uid())
      setStatus("ready")
    } catch (err) {
      if (controller.signal.aborted) return
      setStatus("idle")
      setError(aiErrorMessage(err))
    }
  }
  return (
    <>
      <Link className="back-link" to="/tools">
        <ArrowRight size={16} />
        همه ابزارها
      </Link>
      <div className="page-heading">
        <span className={`icon-tile ${tool.color}`}>
          <Icon />
        </span>
        <h1>{tool.title}</h1>
        <p>{tool.desc}</p>
      </div>
      <div className="info-banner">
        <ShieldCheck size={20} />
        {useAi
          ? "متن درخواست برای ساخت پیش‌نویس به سرویس هوش مصنوعی منویو ارسال می‌شود. اطلاعات شناسایی‌کنندهٔ دانش‌آموزان را وارد نکنید و خروجی را پیش از استفاده بررسی کنید."
          : "این ابزار به مدل AI متصل نیست. یک الگوی محلی با اطلاعات شما ساخته می‌شود؛ هیچ داده‌ای به سرویس خارجی ارسال نمی‌شود."}
      </div>
      <div className="tool-workspace">
        <form
          className="panel tool-form"
          onSubmit={(e) => {
            e.preventDefault()
            void start()
          }}
        >
          <h2>
            <span className="step-number">۱</span>موضوع و تنظیمات
          </h2>
          {aiEnabled && (
            <label className="ai-toggle">
              <input
                type="checkbox"
                checked={useAi}
                disabled={status === "loading"}
                onChange={(e) => setUseAi(e.target.checked)}
              />
              <span>
                <strong>استفاده از هوش مصنوعی برای تولید متن</strong>
                <small>
                  پیش‌فرض خاموش است؛ با روشن کردن، متن درخواست به سرویس بیرونی
                  ارسال می‌شود.
                </small>
              </span>
            </label>
          )}
          <label>
            موضوع آموزشی <span className="required">*</span>
            <textarea
              required
              minLength={3}
              maxLength={500}
              value={topic}
              aria-invalid={!!error}
              aria-describedby={error ? "topic-error" : undefined}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="مثلاً: چرخه آب و نقش آن در طبیعت"
              rows={3}
            />
            <span className="field-counter">
              {fa(topic.length)} از ۵۰۰ نویسه
            </span>
          </label>
          <div className="example-chips" role="group" aria-label="نمونه موضوع">
            <span>شروع سریع:</span>
            {(topicExamples[tool.id] ?? []).map((example) => (
              <button
                type="button"
                key={example}
                onClick={() => {
                  setTopic(example)
                  setError("")
                }}
              >
                {example}
              </button>
            ))}
          </div>
          {error && (
            <p className="field-error" id="topic-error" role="alert">
              {error}
            </p>
          )}
          <div className="form-grid">
            <label>
              گروه مخاطب
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option>دبستان</option>
                <option>متوسطه اول</option>
                <option>متوسطه دوم</option>
                <option>دانشگاه</option>
                <option>آموزش بزرگسالان</option>
              </select>
            </label>
            <label>
              زمان در دسترس
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="۳۰">۳۰ دقیقه</option>
                <option value="۴۵">۴۵ دقیقه</option>
                <option value="۶۰">۶۰ دقیقه</option>
                <option value="۹۰">۹۰ دقیقه</option>
              </select>
            </label>
          </div>
          <label>
            هدف یادگیری <small>اختیاری</small>
            <textarea
              value={objective}
              maxLength={500}
              onChange={(e) => setObjective(e.target.value)}
              placeholder="یادگیرنده در پایان چه کاری می‌تواند انجام دهد؟"
              rows={3}
            />
          </label>
          <p className="form-note">
            اطلاعات شخصی یا محرمانه دانش‌آموزان را وارد نکنید.
          </p>
          <div className="form-actions">
            <button
              className="button primary"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <LoaderCircle size={17} className="spinner" />
                  آماده‌سازی الگو...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  {result ? "ساخت نمونه تازه" : "ساخت نمونه قابل ویرایش"}
                </>
              )}
            </button>
            {(topic || objective || result) && (
              <button
                type="button"
                className="button secondary"
                onClick={resetForm}
              >
                پاک کردن
              </button>
            )}
          </div>
        </form>
        <section
          ref={resultRef}
          className="panel result-panel"
          aria-live="polite"
          aria-busy={status === "loading"}
        >
          <h2>
            <span className="step-number">۲</span>بررسی، ویرایش و دریافت
          </h2>
          {status === "loading" ? (
            <div className="empty-state">
              <LoaderCircle className="spinner" size={32} />
              <h3>{useAi ? "در حال تولید با هوش مصنوعی" : "در حال آماده‌سازی الگوی شما"}</h3>
              <p>{useAi ? "پاسخ سرویس معمولاً چند ثانیه طول می‌کشد." : "موضوع و تنظیمات در ساختار آموزشی قرار می‌گیرند."}</p>
            </div>
          ) : result ? (
            <>
              <div className="result-status">
                <CheckCircle2 size={16} />
                {useAi
                  ? "پاسخ هوش مصنوعی آماده است؛ صحت علمی آن را بررسی و ویرایش کنید."
                  : "نمونه آماده است؛ با نگاه تخصصی خودت کاملش کن."}
              </div>
              <div className="result-meta">
                <span>{level}</span>
                <span>{duration} دقیقه</span>
                {objective.trim() && <span>هدف یادگیری ثبت شد</span>}
              </div>
              <label className="sr-only" htmlFor="editable-result">
                ویرایش خروجی
              </label>
              <textarea
                id="editable-result"
                className="result-editor"
                value={result}
                onChange={(e) => setResult(e.target.value)}
              />
              <div className="button-row">
                <button
                  className="button primary"
                  disabled={!result.trim()}
                  onClick={() =>
                    save({
                      id: contentId,
                      title: generatedTitle,
                      body: result,
                      type: tool.title,
                      date: new Date().toLocaleDateString("fa-IR"),
                    })
                  }
                >
                  <FolderOpen size={16} />
                  نگه‌داری در این نشست
                </button>
                <button
                  className="button secondary"
                  onClick={() => downloadText(generatedTitle, result)}
                >
                  <Download size={16} />
                  دانلود
                </button>
                <button
                  className="icon-button"
                  aria-label="کپی خروجی"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(result)
                      notify("متن کپی شد.")
                    } catch {
                      notify(
                        "کپی خودکار ممکن نشد؛ متن خروجی را انتخاب و کپی کنید.",
                      )
                    }
                  }}
                >
                  <Copy size={18} />
                </button>
              </div>
              <p className="form-note">
                نگه‌داری نشست دائمی نیست. برای حفظ نتیجه، فایل را دانلود کنید.
              </p>
            </>
          ) : (
            <div className="empty-state tool-empty">
              <span className="result-illustration">
                <WandSparkles size={42} />
              </span>
              <h3>ایده از تو، ساختار از ما</h3>
              <p>
                اطلاعات سمت راست را تکمیل کن.
                <br />
                نمونه‌ات اینجا آماده ویرایش می‌شود.
              </p>
              <div className="mini-steps">
                <span>اطلاعات</span>
                <ChevronLeft size={13} />
                <span>نمونه</span>
                <ChevronLeft size={13} />
                <span>ویرایش</span>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

function SettingsForm() {
  const { notify } = useWorkspace()
  const [name, setName] = useState("مدرس مهمان")
  const [activeSection, setActiveSection] = useState("profile")
  // The menu used to highlight the first item forever; it now follows the
  // section that is actually on screen.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const targets = ["profile", "preferences"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0.15, 0.5, 1] },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <div className="settings-layout">
      <nav className="settings-menu" aria-label="بخش‌های تنظیمات">
        <a
          href="#profile"
          className={activeSection === "profile" ? "active" : ""}
          aria-current={activeSection === "profile" ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault()
            scrollToId("profile")
          }}
        >
          اطلاعات شخصی
        </a>
        <a
          href="#preferences"
          className={activeSection === "preferences" ? "active" : ""}
          aria-current={activeSection === "preferences" ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault()
            scrollToId("preferences")
          }}
        >
          ترجیحات
        </a>
        <Link to="/pricing">
          مدیریت اشتراک
          <ChevronLeft size={15} />
        </Link>
      </nav>
      <form
        className="panel settings-form"
        onSubmit={(e) => {
          e.preventDefault()
          notify(
            "تغییرات فقط در فرم این نشست اعمال شد؛ حساب واقعی به سرور متصل نیست.",
          )
        }}
      >
        <section id="profile">
          <SectionHeading
            title="اطلاعات شخصی"
            subtitle="این فرم، نمونه رابط تنظیمات است و اطلاعاتی به سرور ارسال نمی‌کند."
          />
          <div className="profile-form-head">
            <span className="avatar large">{name.trim()[0] || "م"}</span>
            <div>
              <strong>{name}</strong>
              <p>مدرس و خالق محتوای آموزشی</p>
            </div>
            <span className="badge">حساب نمونه</span>
          </div>
          <div className="form-grid">
            <label>
              نام و نام خانوادگی
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              ایمیل
              <input
                dir="ltr"
                type="email"
                required
                defaultValue="guest@example.com"
              />
            </label>
            <label>
              حوزه تدریس
              <input defaultValue="آموزش و تولید محتوا" />
            </label>
            <label>
              مقطع آموزشی
              <select>
                <option>متوسطه اول</option>
                <option>دبستان</option>
                <option>متوسطه دوم</option>
                <option>دانشگاه</option>
              </select>
            </label>
          </div>
        </section>
        <section id="preferences">
          <SectionHeading title="ترجیحات فضای کار" />
          <label className="checkbox-row">
            <span>
              <strong>یادآوری مسیر یادگیری</strong>
              <small>نمونه تنظیم ترجیحات اعلان‌ها</small>
            </span>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="checkbox-row">
            <span>
              <strong>ایده‌های آموزشی هفتگی</strong>
              <small>خبرنامه در این پیش‌نمایش ارسال نمی‌شود.</small>
            </span>
            <input type="checkbox" />
          </label>
        </section>
        <div className="button-row">
          <button className="button primary">اعمال در فرم</button>
          <Link className="button secondary" to="/">
            بازگشت
          </Link>
        </div>
      </form>
    </div>
  )
}
function Pricing() {
  const [annual, setAnnual] = useState(false)
  return (
    <>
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
        {[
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
            price: annual ? "۴٬۹۰۰٬۰۰۰" : "۴۹۰٬۰۰۰",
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
        ].map((plan, i) => (
          <article
            className={`panel pricing-card ${i === 1 ? "recommended" : ""}`}
            key={plan.title}
          >
            {i === 1 && (
              <span className="pricing-ribbon">پیشنهاد برای مدرسان</span>
            )}
            <span className="icon-tile brand">
              {i === 0 ? (
                <BookOpen />
              ) : i === 1 ? (
                <Sparkles />
              ) : (
                <GraduationCap />
              )}
            </span>
            <h2>{plan.title}</h2>
            <p>{plan.sub}</p>
            <strong className="price">{plan.price}</strong>
            <small>
              {i === 1
                ? `تومان / ${annual ? "سال" : "ماه"} · قیمت پیشنهادی`
                : "ساختار پیشنهادی محصول"}
            </small>
            <ul>
              {plan.features.map((f) => (
                <li key={f}>
                  <Check size={16} />
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={`button ${i === 1 ? "primary" : "secondary"} full`}
              disabled
            >
              {i === 0 ? "پلن فعلی پیش‌نمایش" : "به‌زودی؛ هنوز فعال نیست"}
            </button>
          </article>
        ))}
      </div>
      <p className="pricing-disclaimer">
        <ShieldCheck size={18} />
        قیمت‌ها و امکانات این صفحه پیشنهادی‌اند؛ پرداخت، اشتراک و رزرو مشاوره متصل
        نیستند.
      </p>
    </>
  )
}
const faqs = [
  [
    "از کجا شروع کنم؟",
    "از بخش ابزارهای هوشمند، «طراح درس هوشمند» را انتخاب کنید. موضوع، مخاطب و زمان را مشخص کنید و نمونه را بسازید. خروجی را بخوانید، ویرایش کنید و برای نگه‌داری دائمی دانلود کنید.",
  ],
  [
    "آیا خروجی‌ها واقعاً با هوش مصنوعی ساخته می‌شوند؟",
    "در نسخه فعلی خیر. این محیط مرجع طراحی و پیش‌نمایش تعاملی است. ابزارها با الگوهای محلی کار می‌کنند و به هیچ مدل هوش مصنوعی متصل نیستند.",
  ],
  [
    "محتوای من کجا نگه‌داری می‌شود؟",
    "محتوایی که به کتابخانه اضافه می‌کنید فقط در حافظه همین نشست قرار می‌گیرد و با بارگذاری مجدد پاک می‌شود. از دکمه دانلود برای دریافت فایل متنی واقعی استفاده کنید.",
  ],
  [
    "چگونه کیفیت خروجی را بررسی کنم؟",
    "هدف یادگیری، تناسب سنی، صحت علمی و دسترس‌پذیری را بازبینی کنید. قالب چک‌لیست کنترل کیفیت در کتابخانه قرار دارد. هیچ خروجی را بدون بررسی تخصصی در کلاس استفاده نکنید.",
  ],
  [
    "آیا می‌توانم اشتراک بخرم یا در دوره ثبت‌نام کنم؟",
    "هنوز نه. پلن‌ها و مسیرها برای نمایش ساختار محصول ارائه شده‌اند. پرداخت، ثبت‌نام، ویدیو و گواهی در این نسخه فعال نیستند.",
  ],
]
function Help() {
  return (
    <div className="help-layout">
      <section className="panel faq-panel">
        <SectionHeading title="پرسش‌های پرتکرار" />
        {faqs.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              {q}
              <Plus size={17} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <aside className="panel help-aside">
        <span className="icon-tile brand">
          <ShieldCheck />
        </span>
        <h2>شفاف و مسئولانه</h2>
        <p>
          نسخه فعلی، محیط پیش‌نمایش است. از وارد کردن اطلاعات شخصی دانش‌آموزان
          خودداری کنید و فایل‌های مهم را دانلود کنید.
        </p>
        <Link className="button primary" to="/tools">
          کشف ابزارها
          <ArrowLeft size={16} />
        </Link>
        <Link className="text-link" to="/welcome">
          آشنایی با منویو
          <ArrowLeft size={15} />
        </Link>
      </aside>
    </div>
  )
}

export function CoursePage() {
  const { courseId } = useParams()
  const course = courses.find((c) => c.id === courseId)
  if (!course) return <SectionPage section="not-found" />
  const lessons =
    course.id === "ai-teachers"
      ? [
          "هوش مصنوعی چه می‌کند و چه نمی‌کند؟",
          "شناخت فرصت‌ها در جریان تدریس",
          "نوشتن درخواست شفاف و قابل ارزیابی",
          "بررسی صحت و شناسایی خطا",
          "حریم خصوصی و استفاده مسئولانه",
          "طراحی یک فعالیت کلاسی",
        ]
      : course.id === "creative-content"
        ? [
            "تعریف مخاطب و هدف یادگیری",
            "تبدیل هدف به ساختار محتوایی",
            "ساخت مثال و تمرین",
            "بازبینی و دسترس‌پذیری",
            "طراحی یک بسته آموزشی کوچک",
          ]
        : [
            "ساختار یک درخواست مؤثر",
            "تعیین زمینه و محدودیت‌ها",
            "گفت‌وگوی چندمرحله‌ای و بازخورد",
            "ارزیابی و اصلاح خروجی",
          ]
  return (
    <>
      <Link className="back-link" to="/courses">
        <ArrowRight size={16} />
        همه مسیرها
      </Link>
      <div className="course-detail-hero">
        <div>
          <span className="badge">پیش‌نمایش مسیر آموزشی</span>
          <h1>{course.title}</h1>
          <p>
            یک مسیر پیشنهادی برای تبدیل ابزارهای تازه به تصمیم‌های آموزشی بهتر.
          </p>
          <div className="course-details-meta">
            <span>
              <BookOpen size={17} />
              {fa(course.sessions)} سرفصل پیشنهادی
            </span>
            <span>
              <GraduationCap size={17} />
              سطح مقدماتی
            </span>
          </div>
        </div>
        <img
          src={course.image}
          alt=""
          width={900}
          height={506}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="help-layout">
        <section className="panel syllabus">
          <SectionHeading
            title="در این مسیر چه یاد می‌گیریم؟"
            subtitle="برای هر سرفصل، یک تمرین کاربردی پیشنهاد شده است."
          />
          {lessons.map((lesson, i) => (
            <details key={lesson}>
              <summary>
                <span className="step-number">{fa(i + 1)}</span>
                {lesson}
                <Plus size={16} />
              </summary>
              <p>
                تمرین پیشنهادی: موضوع «{lesson}» را در یکی از درس‌های خود بررسی
                کنید. یک مثال عملی بنویسید، نتیجه را با معیارهای علمی درس مقایسه
                و یک محدودیت یا ریسک احتمالی را ثبت کنید.
              </p>
            </details>
          ))}
        </section>
        <aside className="panel help-aside">
          <span className="icon-tile success">
            <BookOpen />
          </span>
          <h2>یادگیری با انجام دادن</h2>
          <p>
            در حال حاضر سرفصل‌ها و تمرین پیشنهادی در دسترس‌اند؛ محتوای ویدیویی و
            ثبت‌نام هنوز فعال نیست.
          </p>
          <Link to="/tools/lesson" className="button primary">
            یک تمرین عملی شروع کن
            <ArrowLeft size={16} />
          </Link>
          <button
            className="button secondary"
            onClick={() =>
              downloadText(
                course.title,
                lessons.map((l, i) => `${i + 1}. ${l}`).join("\n"),
              )
            }
          >
            <Download size={16} />
            دریافت سرفصل‌ها
          </button>
        </aside>
      </div>
    </>
  )
}
