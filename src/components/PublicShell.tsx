import type { ReactNode } from "react"
import SiteHeader from "./SiteHeader"
import SiteFooter from "./SiteFooter"

/**
 * Chrome for the supporting public pages (about, contact, legal, 404,
 * errors). It uses the same header and footer as the landing page, so a
 * visitor never leaves the brand when they open a secondary page.
 */
export default function PublicShell({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`welcome-page m-v2 public-page ${className}`.trim()} dir="rtl">
      <a
        href="#main-content"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById("main-content")?.focus()
        }}
      >
        رفتن به محتوای اصلی
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
