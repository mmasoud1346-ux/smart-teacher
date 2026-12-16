import { Link } from "react-router"
import { ArrowUpLeft } from "lucide-react"
import Brand from "./Brand"
import { tools } from "../data/catalog"

/** The public footer: tool index, resources, legal pages and the wordmark. */
export default function SiteFooter() {
  return (
    <footer className="welcome-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Brand />
          <p>
            دستیار هوشمند طراحی و تولید محتوای آموزشی و یادگیری برای مدرسان.
            پیش‌نمایش تعاملی، بدون آمار ساختگی.
          </p>
        </div>
        <nav className="footer-col" aria-label="ابزارها">
          <h3>ابزارها</h3>
          {tools.map((tool) => (
            <Link key={tool.id} to={`/tools/${tool.id}`}>
              {tool.title}
            </Link>
          ))}
        </nav>
        <nav className="footer-col" aria-label="منابع">
          <h3>منابع</h3>
          <Link to="/blog">مجله</Link>
          <Link to="/courses">مسیرهای یادگیری</Link>
          <Link to="/help">مرکز راهنما</Link>
          <Link to="/pricing">پلن‌ها</Link>
        </nav>
        <nav className="footer-col" aria-label="درباره و حقوق">
          <h3>درباره و حقوق</h3>
          <Link to="/about">دربارهٔ منویو</Link>
          <Link to="/contact">تماس با ما</Link>
          <Link to="/privacy">حریم خصوصی</Link>
          <Link to="/terms">شرایط استفاده</Link>
        </nav>
      </div>
      <div className="footer-wordmark" dir="ltr" aria-hidden="true">
        Menvio
      </div>
      <div className="footer-bottom">
        <span>برای معلم‌ها، مربی‌ها و همه آن‌ها که الهام می‌بخشند.</span>
        <span dir="ltr">
          Menvio © 2026 <i /> نسخه پیش‌نمایش
        </span>
        <Link className="footer-repo" to="/contact">
          راه‌های ارتباط
          <ArrowUpLeft size={14} />
        </Link>
      </div>
    </footer>
  )
}
