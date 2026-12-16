import { Link } from "react-router"
import { ArrowLeft, ArrowRight } from "lucide-react"
import PublicShell from "../components/PublicShell"
import { usePageMeta } from "../app/meta"

export default function NotFoundPage() {
  usePageMeta({ title: "صفحه پیدا نشد" })
  return (
    <PublicShell className="public-error">
      <div className="pub-error-block">
        <span className="pub-error-number" aria-hidden="true">
          ۴۰۴
        </span>
        <span className="pub-kicker">
          <i aria-hidden="true" />
          این نشانی وجود ندارد
        </span>
        <h1>یک مسیر تازه انتخاب کنیم؟</h1>
        <p>
          این نشانی وجود ندارد یا جابه‌جا شده است. از این‌جا می‌توانی ادامه
          بدهی:
        </p>
        <div className="button-row">
          <Link className="button primary" to="/dashboard">
            <ArrowRight size={17} />
            بازگشت به داشبورد
          </Link>
          <Link className="button secondary" to="/">
            صفحهٔ اصلی
            <ArrowLeft size={16} />
          </Link>
        </div>
        <nav className="pub-error-links" aria-label="مسیرهای پیشنهادی">
          <Link to="/tools">ابزارهای هوشمند</Link>
          <Link to="/blog">مجلهٔ منویو</Link>
          <Link to="/help">مرکز راهنما</Link>
        </nav>
      </div>
    </PublicShell>
  )
}
