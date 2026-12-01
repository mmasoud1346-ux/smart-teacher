import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router"
import {
  ArrowLeft,
  ArrowUpLeft,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Crown,
  FileText,
  FolderOpen,
  GraduationCap,
  History,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Plus,
  Search,
  Settings,
  Sparkles,
  WandSparkles,
  X,
  Zap,
} from "lucide-react"
import { assetUrl } from "./assets"
import { matchesQuery, scrollToId } from "./utils"

export type SavedContent = {
  id: string
  title: string
  body: string
  type: string
  date: string
}
type AppContext = {
  saved: SavedContent[]
  save: (item: SavedContent) => void
  remove: (id: string) => void
  notify: (message: string) => void
}
export const WorkspaceContext = createContext<AppContext>(null!)
export const useWorkspace = () => useContext(WorkspaceContext)
export const fa = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value)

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
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Menvio، داشبورد">
      <span className="brand-mark">
        <Sparkles size={23} />
      </span>
      <span dir="ltr">
        Men<span>vio</span>
        <small>همراه هوشمندِ تدریس شما</small>
      </span>
    </Link>
  )
}
export function SectionHeading({
  title,
  subtitle,
  to,
  action = "مشاهده همه",
}: {
  title: string
  subtitle?: string
  to?: string
  action?: string
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {to && (
        <Link className="text-link" to={to}>
          {action}
          <ArrowLeft size={15} />
        </Link>
      )}
    </div>
  )
}
export function ToolCard({ tool }: { tool: typeof tools[number] }) {
  const Icon = tool.icon
  return (
    <Link to={`/tools/${tool.id}`} className="tool-card">
      <div className="card-top">
        <span className={`icon-tile ${tool.color}`}>
          <Icon size={23} />
        </span>
        {tool.label && (
          <span className={`badge ${tool.label === "جدید" ? "green" : ""}`}>
            {tool.label}
          </span>
        )}
      </div>
      <h3>{tool.title}</h3>
      <p>{tool.desc}</p>
      <span className="tool-card-action">
        شروع ساختن
        <ArrowLeft size={16} />
      </span>
    </Link>
  )
}
export function CourseCard({ course }: { course: typeof courses[number] }) {
  return (
    <Link to={`/courses/${course.id}`} className="course-card">
      <div className={`course-art ${course.color}`}>
        <span className="course-art-label" dir="ltr">
          {course.subtitle}
        </span>
        <div className="course-symbol">
          {course.color === "purple" ? (
            <Sparkles />
          ) : course.color === "green" ? (
            <BookOpen />
          ) : (
            <MessageCircle />
          )}
        </div>
        <span className="course-art-bottom">
          SMART TEACHER ACADEMY <span>↗</span>
        </span>
      </div>
      <div className="course-info">
        <small>
          {course.category} <span>• مقدماتی</span>
        </small>
        <h3>{course.title}</h3>
        <div>
          <span>
            <Clock3 size={13} />
            {fa(course.sessions)} جلسه آموزشی
          </span>
          <span className="text-link">
            مشاهده مسیر
            <ChevronLeft size={14} />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function Modal({
  title,
  children,
  onClose,
}: {
  title: string
  children: ReactNode
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    // Some in-app webviews lack the <dialog> modal API; fall back to an
    // inline panel instead of throwing during render.
    const dialog = ref.current as (HTMLDialogElement & { showModal?: () => void }) | null
    const canUseModal = !!dialog && typeof dialog.showModal === "function"
    const overflow = document.body.style.overflow
    if (dialog && canUseModal) dialog.showModal()
    else dialog?.setAttribute("open", "")
    document.body.style.overflow = "hidden"
    return () => {
      if (dialog && canUseModal && dialog.open) dialog.close()
      document.body.style.overflow = overflow
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-top">
        <h2 id="modal-title">{title}</h2>
        <button
          autoFocus
          className="icon-button"
          onClick={onClose}
          aria-label="بستن"
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  )
}

const nav = [
  { to: "/", label: "داشبورد", icon: LayoutDashboard },
  { to: "/tools", label: "ابزارهای هوشمند", icon: WandSparkles },
  { to: "/courses", label: "مسیر یادگیری", icon: GraduationCap },
  { to: "/resources", label: "کتابخانه محتوا", icon: FolderOpen },
  { to: "/history", label: "تاریخچه فعالیت‌ها", icon: History },
]

export default function Workspace() {
  const [saved, setSaved] = useState<SavedContent[]>([])
  const [notice, setNotice] = useState("")
  const [mobile, setMobile] = useState(false)
  const [dialog, setDialog] = useState<"search" | "notifications" | null>(null)
  const [query, setQuery] = useState("")
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    setMobile(false)
    setDialog(null)
    window.scrollTo(0, 0)
  }, [location.pathname])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setQuery("")
        setDialog((current) => (current === "search" ? null : "search"))
      }
      if (event.key === "Escape") setMobile(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(""), 4000)
    return () => clearTimeout(timer)
  }, [notice])
  const active = [
    ...nav,
    { to: "/blog", label: "مجله منویو" },
    { to: "/settings", label: "تنظیمات حساب" },
    { to: "/pricing", label: "مدیریت اشتراک" },
    { to: "/help", label: "راهنما و پشتیبانی" },
  ].find((n) =>
    n.to === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(n.to),
  )
  return (
    <WorkspaceContext.Provider
      value={{
        saved,
        save: (item) => {
          setSaved((items) => [item, ...items.filter((i) => i.id !== item.id)])
          setNotice(
            "در کتابخانهٔ این نشست نگه‌داری شد؛ با بارگذاری مجدد پاک می‌شود.",
          )
        },
        remove: (id) => setSaved((items) => items.filter((i) => i.id !== id)),
        notify: setNotice,
      }}
    >
      <div className="workspace" dir="rtl">
        <a
          href="#main"
          className="skip-link"
          onClick={(e) => {
            e.preventDefault()
            scrollToId("main")
          }}
        >
          رفتن به محتوای اصلی
        </a>
        {mobile && (
          <button
            className="sidebar-shade"
            aria-label="بستن منو"
            onClick={() => setMobile(false)}
          />
        )}
        <aside className={`sidebar ${mobile ? "open" : ""}`}>
          <div className="sidebar-brand">
            <Brand />
            <button
              className="icon-button mobile-only"
              aria-label="بستن منو"
              onClick={() => setMobile(false)}
            >
              <X size={20} />
            </button>
          </div>
          <div className="workspace-switch">
            <span className="workspace-icon">م</span>
            <div>
              <strong>فضای کار شما</strong>
              <small>حساب شخصی</small>
            </div>
            <span className="badge neutral">Starter</span>
          </div>
          <p className="nav-label">فضای کاری</p>
          <nav aria-label="منوی اصلی" className="sidebar-nav">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink end={to === "/"} key={to} to={to}>
                <Icon size={19} />
                <span>{label}</span>
                {to === "/tools" && <span className="nav-count">۶</span>}
              </NavLink>
            ))}
          </nav>
          <p className="nav-label second-label">یادگیری و همراهی</p>
          <nav aria-label="منابع و حساب" className="sidebar-nav">
            <NavLink to="/blog">
              <BookOpen size={19} />
              مجله منویو
              <span className="new-dot" />
            </NavLink>
            <NavLink to="/help">
              <CircleHelp size={19} />
              راهنما و پشتیبانی
            </NavLink>
            <NavLink to="/settings">
              <Settings size={19} />
              تنظیمات حساب
            </NavLink>
          </nav>
          <div className="sidebar-bottom">
            <div className="upgrade-card">
              <span className="upgrade-symbol">
                <Zap size={20} />
              </span>
              <strong>ایده‌های بزرگ‌تر، بدون مرز</strong>
              <p>با پلن Pro، یک قدم جلوتر تدریس کنید.</p>
              <Link to="/pricing">
                آشنایی با پلن حرفه‌ای
                <ArrowUpLeft size={16} />
              </Link>
            </div>
            <Link to="/settings" className="sidebar-profile">
              <span className="avatar">م</span>
              <div>
                <strong>مدرس مهمان</strong>
                <small>مدرس و خالق محتوا</small>
              </div>
              <ChevronLeft size={17} />
            </Link>
          </div>
        </aside>
        <div className="workspace-main">
          <header className="topbar">
            <div className="breadcrumb">
              <button
                className="icon-button mobile-only"
                onClick={() => setMobile(true)}
                aria-label="باز کردن منو"
                aria-expanded={mobile}
              >
                <Menu size={22} />
              </button>
              <span className="desktop-only">فضای کار</span>
              <ChevronLeft size={13} className="desktop-only" />
              <strong>{active?.label || "منویو"}</strong>
            </div>
            <div className="topbar-actions">
              <button
                className="header-search"
                onClick={() => {
                  setQuery("")
                  setDialog("search")
                }}
              >
                <Search size={17} />
                <span>جستجو در منویو...</span>
                <kbd>⌘ K</kbd>
              </button>
              <span className="top-separator" />
              <button
                className="icon-button notification-button"
                aria-label="اعلان‌ها"
                onClick={() => setDialog("notifications")}
              >
                <Bell size={20} />
                <i />
              </button>
              <Link
                className="avatar small"
                to="/settings"
                aria-label="حساب کاربری"
              >
                م
              </Link>
            </div>
          </header>
          <main id="main" className="page-content">
            <Outlet />
          </main>
          <footer className="workspace-footer">
            <span>با فکرهای بزرگ، آموزش را بهتر بسازیم.</span>
            <span dir="ltr">
              Menvio © 2026 <i /> نسخه پیش‌نمایش
            </span>
          </footer>
        </div>
        {dialog === "search" && (
          <Modal title="چه چیزی نیاز دارید؟" onClose={() => setDialog(null)}>
            <label className="search-field">
              <Search size={19} />
              <input
                autoFocus
                placeholder="ابزار، مسیر یادگیری یا صفحه..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="search-results">
              {[
                ...tools.map((t) => ({
                  title: t.title,
                  path: `/tools/${t.id}`,
                })),
                ...nav.map((n) => ({ title: n.label, path: n.to })),
                { title: "مجله منویو", path: "/blog" },
              ]
                .filter((item) => matchesQuery(item.title, query))
                .map((item) => (
                  <button
                    key={item.path + item.title}
                    onClick={() => {
                      navigate(item.path)
                      setDialog(null)
                    }}
                  >
                    {item.title}
                    <ArrowLeft size={16} />
                  </button>
                ))}
              {query &&
                ![
                  ...tools.map((t) => t.title),
                  ...nav.map((n) => n.label),
                  "مجله منویو",
                ].some((t) => matchesQuery(t, query)) && (
                  <div className="empty-state">
                    نتیجه‌ای پیدا نشد. عبارت کوتاه‌تری را امتحان کنید.
                  </div>
                )}
            </div>
          </Modal>
        )}
        {dialog === "notifications" && (
          <Modal title="اعلان‌های شما" onClose={() => setDialog(null)}>
            <div className="empty-state">
              <Bell size={32} />
              <h3>همه‌چیز به‌روز است</h3>
              <p>در این پیش‌نمایش اعلان جدیدی وجود ندارد.</p>
            </div>
          </Modal>
        )}
        {notice && (
          <div className="toast" role="status">
            <Check size={18} />
            {notice}
            <button aria-label="بستن پیام" onClick={() => setNotice("")}>
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </WorkspaceContext.Provider>
  )
}

export function Dashboard() {
  const { saved } = useWorkspace()
  return (
    <>
      <div className="page-heading dashboard-heading">
        <div>
          <div className="eyebrow">هر روز، فرصتی برای بهتر آموزش دادن</div>
          <h1>
            سلام، به فضای خودت خوش اومدی
            <span className="greeting-dot">.</span>
          </h1>
          <p>
            کارهای تکراری رو به ما بسپار؛ روی چیزی تمرکز کن که عاشقشی: تدریس.
          </p>
        </div>
        <span className="date-label">
          <span className="status-dot" />
          فضای کار شخصی شما
        </span>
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
            تدریس تو،
            <br />
            یک قدم <span>هوشمندانه‌تر.</span>
          </h2>
          <p>
            از اولین ایده تا یک کلاس به‌یادماندنی؛
            <br />
            ابزارها و مهارت‌های لازم، همین‌جا در کنار توست.
          </p>
          <div className="hero-buttons">
            <Link to="/tools/lesson" className="button primary">
              <Sparkles size={17} />
              اولین طرح درسم رو بسازم
              <ArrowLeft size={17} />
            </Link>
            <Link to="/courses" className="hero-secondary">
              کشف مسیر یادگیری
              <ChevronLeft size={16} />
            </Link>
          </div>
          <small className="hero-footnote">
            <span className="status-dot" />
            برای شروع، فقط یک ایده کافی‌ست.
          </small>
        </div>
        <div className="hero-visual">
          <img
            src={assetUrl("/images/learning-book.png")}
            alt="کتاب باز با حلقه‌ای از ایده‌ها؛ تصویر اختصاصی منویو"
          />
          <span className="floating-label top">
            <span className="icon-tile green">
              <Check size={17} />
            </span>
            <span>
              ایده‌ات رو به یادگیری تبدیل کن
              <small>از خلاقیت تو، با همراهی ما</small>
            </span>
          </span>
          <span className="floating-label bottom">
            <Sparkles size={19} />
            <span>فضای بیشتر برای خلاقیت</span>
            <span className="mini-avatars">
              <i>آ</i>
              <i>م</i>
              <i>س</i>
            </span>
          </span>
        </div>
      </section>
      <section className="stats-grid" aria-label="خلاصه فضای کار">
        {[
          {
            icon: FileText,
            value: fa(saved.length),
            title: "محتوای این نشست",
            detail: "آماده برای ادامه کار",
            color: "purple",
          },
          {
            icon: WandSparkles,
            value: "۶",
            title: "دستیار تخصصی",
            detail: "برای ایده‌های آموزشی شما",
            color: "blue",
          },
          {
            icon: GraduationCap,
            value: "۳",
            title: "مسیر پیشنهادی",
            detail: "یادگیری، قدم‌به‌قدم",
            color: "orange",
          },
          {
            icon: Zap,
            value: "Starter",
            title: "پلن فعلی شما",
            detail: "آشنایی با محیط محصول",
            color: "green",
          },
        ].map(({ icon: Icon, value, title, detail, color }) => (
          <div className="stat-card" key={title}>
            <span className={`stat-icon ${color}`}>
              <Icon size={20} />
            </span>
            <div>
              <strong>{value}</strong>
              <span>{title}</span>
              <small>{detail}</small>
            </div>
            <span className="stat-decoration">↗</span>
          </div>
        ))}
      </section>
      <section className="quick-tools">
        <SectionHeading
          title="امروز چی می‌خوای خلق کنی؟"
          subtitle="یک ابزار انتخاب کن و از ایده به اجرا برس."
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
              <Link className="recent-item" key={item.id} to="/resources">
                <span className="icon-tile purple">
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
              <h3>جای اولین ایده‌ات اینجاست</h3>
              <p>
                اولین محتوایت را بساز و اینجا
                <br />
                به آن برگرد.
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
              در پرامپت بعدی، سن مخاطب و هدف یادگیری را مشخص کن؛ تفاوت را در
              نتیجه می‌بینی.
            </p>
          </div>
        </section>
      </div>
      <section className="mentor-banner">
        <div className="mentor-icon">
          <MessageCircle size={25} />
          <Sparkles size={13} />
        </div>
        <div>
          <h3>برای قدم بعدی، تنها نیستی.</h3>
          <p>راهنمای شروع و پاسخ سؤال‌هایت را در مرکز راهنما پیدا کن.</p>
        </div>
        <Link to="/help" className="button secondary">
          بریم به مرکز راهنما
          <ArrowLeft size={16} />
        </Link>
      </section>
    </>
  )
}
