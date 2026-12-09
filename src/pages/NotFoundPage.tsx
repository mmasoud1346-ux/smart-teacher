import { Link } from "react-router"
import { ArrowRight } from "lucide-react"

export default function NotFoundPage() {
  return (
    <div className="empty-state panel">
      <span className="error-number">۴۰۴</span>
      <h2>یک مسیر تازه انتخاب کنیم؟</h2>
      <p>این نشانی وجود ندارد یا جابه‌جا شده است.</p>
      <Link className="button primary" to="/">
        <ArrowRight size={17} />
        بازگشت به داشبورد
      </Link>
    </div>
  )
}
