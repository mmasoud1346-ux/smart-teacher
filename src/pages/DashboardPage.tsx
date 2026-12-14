import { Link } from "react-router"
import {
  ArrowLeft,
  ChevronLeft,
  FileText,
  GraduationCap,
  MessageCircle,
  Plus,
  Sparkles,
  WandSparkles,
  Zap,
} from "lucide-react"
import CourseCard from "../components/CourseCard"
import SectionHeading from "../components/SectionHeading"
import ToolCard from "../components/ToolCard"
import { assetUrl } from "../assets"
import { usePageMeta } from "../app/meta"
import { courses, tools } from "../data/catalog"
import { fa } from "../lib/format"
import { useWorkspace } from "../features/workspace/WorkspaceProvider"

export default function DashboardPage() {
  usePageMeta({
    title: "داشبورد",
    description: "خلاصهٔ فضای کار، ابزارهای هوشمند و فعالیت‌های اخیر شما.",
  })
  const { saved } = useWorkspace()
  return (
    <>
      <div className="page-heading dashboard-heading">
        <div>
          <div className="eyebrow">هر روز، فرصتی برای بهتر آموزش دادن</div>
          <h1>
            فضای کار آموزشی شما
            <span className="greeting-dot">.</span>
          </h1>
          <p>
            کارهای تکراری آماده‌سازی را به منویو بسپارید و روی طراحی درس و تدریس تمرکز کنید.
          </p>
        </div>
        <div className="dashboard-actions">
          <span className="date-label">
            <span className="status-dot" />
            فضای کار شخصی شما
          </span>
          <Link to="/tools/lesson" className="button primary">
            <Sparkles size={16} />
            شروع یک محتوا
          </Link>
        </div>
      </div>
      <section className="dashboard-hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="tiny-star">
              <Sparkles size={14} />
            </span>
            یک دستیار خلاق، کنار یک مدرس الهام‌بخش
          </span>
          <h2>
            تدریس شما،
            <br />
            یک قدم <span>هوشمندانه‌تر.</span>
          </h2>
          <p>
            از اولین ایده تا یک کلاس به‌یادماندنی؛
            <br />
            ابزارها و مهارت‌های لازم، همین‌جا در کنار شماست.
          </p>
          <div className="hero-buttons">
            <Link to="/tools/lesson" className="button primary">
              <Sparkles size={17} />
              ساخت اولین طرح درس
              <ArrowLeft size={17} />
            </Link>
            <Link to="/courses" className="hero-secondary">
              کشف مسیر یادگیری
              <ChevronLeft size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <picture>
            <source srcSet={assetUrl("/images/learning-book.webp")} type="image/webp" />
            <img
              src={assetUrl("/images/learning-book.png")}
              alt="کتاب باز با حلقه‌ای از ایده‌ها؛ تصویر اختصاصی منویو"
              width={760}
              height={760}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </section>
      <section className="stats-grid" aria-label="خلاصه فضای کار">
        {[
          {
            icon: FileText,
            value: fa(saved.length),
            title: "محتوای این نشست",
            detail: saved.length ? "در کتابخانه ببینید" : "هنوز چیزی نساخته‌اید",
            color: "brand",
            to: "/resources",
          },
          {
            icon: WandSparkles,
            value: fa(tools.length),
            title: "ابزار آماده",
            detail: "از ایده تا خروجی قابل ویرایش",
            color: "sky",
            to: "/tools",
          },
          {
            icon: GraduationCap,
            value: fa(courses.length),
            title: "مسیر یادگیری",
            detail: "سرفصل و تمرین پیشنهادی",
            color: "navy",
            to: "/courses",
          },
          {
            icon: Zap,
            value: "Starter",
            title: "پلن فعلی",
            detail: "پیش‌نمایش؛ ارتقا فعال نیست",
            color: "accent",
            to: "/pricing",
          },
        ].map(({ icon: Icon, value, title, detail, color, to }) => (
          <Link
            className="stat-card"
            key={title}
            to={to}
            aria-label={`${title}: ${value}. ${detail}`}
          >
            <span className={`stat-icon ${color}`}>
              <Icon size={20} />
            </span>
            <div>
              <strong>{value}</strong>
              <span>{title}</span>
              <small>{detail}</small>
            </div>
            <span className="stat-link" aria-hidden="true">
              <ArrowLeft size={15} />
            </span>
          </Link>
        ))}
      </section>
      <section className="quick-tools">
        <SectionHeading
          title="امروز چه چیزی می‌سازید؟"
          subtitle="یک ابزار انتخاب کنید و از ایده به اجرا برسید."
          to="/tools"
          action="همه ابزارهای هوشمند"
        />
        <div className="tools-grid dashboard-tools">
          {tools.slice(0, 4).map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
      <div className="dashboard-lower">
        <section className="learning-section">
          <SectionHeading
            title="قدم بعدی در مسیر یادگیری"
            subtitle="مهارت‌های کوچک، تغییرهای بزرگ در کلاس."
            to="/courses"
          />
          <div className="courses-grid">
            {courses.slice(0, 2).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
        <section className="recent-panel">
          <SectionHeading
            title="تازه‌های فضای کار"
            to="/history"
            action="تاریخچه"
          />
          {saved.length ? (
            saved.slice(0, 3).map((item) => (
              <Link
                className="recent-item"
                key={item.id}
                to="/resources"
                aria-label={`باز کردن ${item.title} در کتابخانه`}
              >
                <span className="icon-tile brand">
                  <FileText size={18} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <small>
                    {item.type} · {item.date}
                  </small>
                </div>
                <ChevronLeft size={16} />
              </Link>
            ))
          ) : (
            <div className="recent-empty">
              <span className="empty-art">
                <FileText size={29} />
                <Plus size={13} />
              </span>
              <h3>جای اولین ایده شما اینجاست</h3>
              <p>
                اولین محتوا را بسازید و اینجا
                <br />
                به آن برگردید.
              </p>
              <Link to="/tools" className="text-link">
                شروع یک محتوای جدید
                <ArrowLeft size={14} />
              </Link>
            </div>
          )}
          <div className="daily-tip">
            <span>
              <Sparkles size={16} />
              نکته امروز
            </span>
            <p>
              در درخواست بعدی، سن مخاطب و هدف یادگیری را مشخص کنید؛ تفاوت را در
              نتیجه می‌بینید.
            </p>
          </div>
          <div className="recent-help">
            <MessageCircle size={16} />
            <span>برای قدم بعدی تنها نیستید.</span>
            <Link className="text-link" to="/help">
              مرکز راهنما
              <ArrowLeft size={14} />
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}
