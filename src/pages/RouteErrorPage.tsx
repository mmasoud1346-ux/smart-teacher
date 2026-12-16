import { Link, isRouteErrorResponse, useRouteError } from "react-router"
import { AlertTriangle, ArrowRight, RefreshCw } from "lucide-react"
import PublicShell from "../components/PublicShell"

/**
 * Router-level error state. Without this, a render failure showed the boot
 * screen from `main.tsx` only on first load; every later failure was a blank
 * page. It also reports missing chunks after a new deploy, which a refresh
 * fixes.
 */
export default function RouteErrorPage() {
  const error = useRouteError()
  const missing = isRouteErrorResponse(error) && error.status === 404
  return (
    <PublicShell className="public-error">
      <div className="pub-error-block">
        <span className="pub-error-icon">
          <AlertTriangle size={22} />
        </span>
        <span className="pub-kicker">
          <i aria-hidden="true" />
          {missing ? "مسیر پیدا نشد" : "خطای بارگذاری"}
        </span>
        <h1>{missing ? "این مسیر پیدا نشد" : "این صفحه بارگذاری نشد"}</h1>
        <p>
          {missing
            ? "نشانی واردشده وجود ندارد یا جابه‌جا شده است."
            : "اتصال یا نسخهٔ برنامه ممکن است به‌روز نشده باشد. صفحه را دوباره بارگذاری کن."}
        </p>
        <div className="button-row">
          <button
            className="button primary"
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={16} />
            بارگذاری دوباره
          </button>
          <Link className="button secondary" to="/dashboard">
            <ArrowRight size={16} />
            بازگشت به داشبورد
          </Link>
        </div>
      </div>
    </PublicShell>
  )
}
