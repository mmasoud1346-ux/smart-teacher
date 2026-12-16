import { Link } from "react-router"
import { ArrowLeft, Menu } from "lucide-react"
import Brand from "./Brand"
import { scrollToId } from "../utils"

/**
 * The public site header, shared by the landing page and every supporting
 * page (about, contact, help, legal). `variant="landing"` points the section
 * links at the landing anchors; `variant="page"` keeps only destinations that
 * exist on the other pages, so links never lead nowhere.
 */
export default function SiteHeader({
  variant = "page",
}: {
  variant?: "landing" | "page"
}) {
  const landing = variant === "landing"

  return (
    <header className="welcome-header">
      <Brand />
      <nav className="welcome-nav" aria-label="منوی معرفی">
        {landing ? (
          <>
            <a
              href="#how"
              onClick={(e) => {
                e.preventDefault()
                scrollToId("how")
              }}
            >
              گردش کار
            </a>
            <a
              href="#capabilities"
              onClick={(e) => {
                e.preventDefault()
                scrollToId("capabilities")
              }}
            >
              ابزارها
            </a>
            <a
              href="#audience"
              onClick={(e) => {
                e.preventDefault()
                scrollToId("audience")
              }}
            >
              مخاطبان
            </a>
          </>
        ) : (
          <Link to="/tools">ابزارها</Link>
        )}
        <Link to="/blog">مجله</Link>
        <Link to="/help">راهنما</Link>
        <Link to="/about">درباره</Link>
        {!landing && <Link to="/contact">تماس</Link>}
      </nav>
      {/* Below 1000px the inline nav is hidden; the same destinations stay
          reachable through this native menu. */}
      <details className="welcome-menu">
        <summary aria-label="منوی صفحه">
          <Menu size={18} />
          منو
        </summary>
        <div>
          {landing ? (
            <>
              <a
                href="#how"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId("how")
                }}
              >
                گردش کار
              </a>
              <a
                href="#capabilities"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId("capabilities")
                }}
              >
                ابزارهای هوشمند
              </a>
              <a
                href="#audience"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId("audience")
                }}
              >
                مخاطبان
              </a>
              <a
                href="#product"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId("product")
                }}
              >
                کتابخانه
              </a>
            </>
          ) : (
            <Link to="/tools">ابزارهای هوشمند</Link>
          )}
          <Link to="/courses">مسیرهای یادگیری</Link>
          <Link to="/blog">مجله</Link>
          <Link to="/pricing">پلن‌ها</Link>
          <Link to="/help">راهنما</Link>
          <Link to="/about">درباره</Link>
          <Link to="/contact">تماس</Link>
          <Link to="/login">ورود</Link>
        </div>
      </details>
      <div className="welcome-actions">
        <Link className="welcome-login" to="/login">
          ورود
        </Link>
        <Link to="/dashboard" className="button primary">
          شروع بدون ثبت‌نام
          <ArrowLeft size={16} />
        </Link>
      </div>
    </header>
  )
}
