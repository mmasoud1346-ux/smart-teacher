import { Link } from "react-router"
import { FolderOpen, Plus } from "lucide-react"

type EmptyStateProps = {
  title?: string
  text?: string
  /** Show the "build the first content" action. */
  link?: boolean
}

export default function EmptyState({
  title = "نتیجه‌ای پیدا نشد",
  text = "فیلترها یا عبارت جستجو را تغییر دهید.",
  link = false,
}: EmptyStateProps) {
  return (
    <div className="empty-state panel">
      <FolderOpen size={37} />
      <h3>{title}</h3>
      <p>{text}</p>
      {link && (
        <Link to="/tools" className="button primary">
          <Plus size={16} />
          ساخت اولین محتوا
        </Link>
      )}
    </div>
  )
}
