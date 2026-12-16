import { useEffect, useState } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router"
import {
  ArrowUpLeft,
  Bell,
  Check,
  ChevronLeft,
  Menu,
  Search,
  X,
  FolderOpen,
} from "lucide-react"
import Brand from "../components/Brand"
import Modal from "../components/Modal"
import { articles } from "../data/articles"
import { courses, tools } from "../data/catalog"
import { fa } from "../lib/format"
import SearchDialog from "../features/search/SearchDialog"
import {
  WorkspaceProvider,
  useWorkspace,
} from "../features/workspace/WorkspaceProvider"
import { findActiveNav, navGroups } from "./navigation"

export default function Workspace() {
  return (
    <WorkspaceProvider>
      <WorkspaceShell />
    </WorkspaceProvider>
  )
}

function WorkspaceShell() {
  const [mobile, setMobile] = useState(false)
  const [dialog, setDialog] = useState<"search" | "notifications" | null>(null)
  const { notice, dismissNotice } = useWorkspace()
  const location = useLocation()
  const active = findActiveNav(location.pathname)
  const detail = detailTitle(location.pathname)

  useEffect(() => {
    setMobile(false)
    setDialog(null)
    window.scrollTo(0, 0)
    // Move focus into the new page so screen-reader and keyboard users do not
    // start again from the sidebar on every navigation.
    document.getElementById("main")?.focus({ preventScroll: true })
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setDialog((current) => (current === "search" ? null : "search"))
      }
      if (event.key === "Escape") setMobile(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="workspace" dir="rtl">
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById("main")?.focus()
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
          <Brand to="/dashboard" />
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
        {navGroups.map((group, index) => (
          <div key={group.label}>
            <p className={`nav-label ${index > 0 ? "second-label" : ""}`}>
              {group.label}
            </p>
            <nav
              aria-label={index === 0 ? "منوی اصلی" : "منابع و حساب"}
              className="sidebar-nav"
            >
              {group.items.map(({ to, label, icon: Icon }) => (
                <NavLink end={to === "/"} key={to} to={to}>
                  <Icon size={19} />
                  <span>{label}</span>
                  {to === "/tools" && (
                    <span className="nav-count">{fa(tools.length)}</span>
                  )}
                  {to === "/blog" && <span className="new-dot" />}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <span className="upgrade-symbol">
              <FolderOpen size={20} />
            </span>
            <strong>کتابخانه و فضای کار شما</strong>
            <p>کارهای این نشست در کتابخانه می‌مانند؛ ذخیره‌سازی دائمی هنوز فعال نیست.</p>
            <Link to="/pricing">
              دربارهٔ پلن‌ها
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
            {active && detail ? (
              <>
                <Link className="crumb-link" to={active.to}>
                  {active.label}
                </Link>
                <ChevronLeft size={13} />
                <strong title={detail}>{detail}</strong>
              </>
            ) : (
              <strong>{active?.label || "منویو"}</strong>
            )}
          </div>
          <div className="topbar-actions">
            <button
              className="header-search"
              onClick={() => setDialog("search")}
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
        <main id="main" className="page-content" tabIndex={-1}>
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
        <SearchDialog onClose={() => setDialog(null)} />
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
          <button aria-label="بستن پیام" onClick={dismissNotice}>
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  )
}

const collectionNames: Record<string, string> = {
  templates: "قالب‌های آماده",
  mine: "محتوای من",
}

/**
 * The last breadcrumb names the open item on detail routes, and its parent is
 * a real link back to the section list.
 */
function detailTitle(pathname: string): string | undefined {
  const [, section, id] = pathname.split("/")
  if (!id) return undefined
  if (section === "tools") return tools.find((tool) => tool.id === id)?.title
  if (section === "courses") return courses.find((course) => course.id === id)?.title
  if (section === "resources") return collectionNames[id]
  if (section === "blog" && id !== "category") {
    return articles.find((article) => article.slug === id)?.title
  }
  return undefined
}
