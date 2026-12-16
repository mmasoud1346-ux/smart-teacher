import { Link } from "react-router"
export default function Brand({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="brand" aria-label="Menvio، صفحهٔ اصلی">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 16.5 9.5 11l3.2 3.2L20 6.8" />
          <path d="M4 20h5" />
        </svg>
      </span>
      <span dir="ltr">
        Men<span>vio</span>
        <small>فضای کار آموزشی مدرسان</small>
      </span>
    </Link>
  )
}
