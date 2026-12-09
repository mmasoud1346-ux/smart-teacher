import { useState } from "react"
import { Download, FileText, Trash2 } from "lucide-react"
import EmptyState from "../components/EmptyState"
import PageHeading from "../components/PageHeading"
import SectionHeading from "../components/SectionHeading"
import { downloadText } from "../lib/download"
import { usePageMeta } from "../app/meta"
import SavedContentDialog, {
  deleteKey,
} from "../features/workspace/SavedContentDialog"
import { useWorkspace } from "../features/workspace/WorkspaceProvider"

export default function HistoryPage() {
  usePageMeta({
    title: "تاریخچه فعالیت‌ها",
    description: "محتواهای نگه‌داری‌شده در این نشست، با ترتیب زمانی.",
  })
  const [selected, setSelected] = useState<string | null>(null)
  const { saved } = useWorkspace()

  return (
    <>
      <PageHeading
        eyebrow="ردپای ایده‌های شما"
        title="تاریخچه فعالیت‌ها"
        description="محتواهای نگه‌داری‌شده در این نشست را مرور کنید."
      />
      <section className="activity-section">
        <SectionHeading
          title="فعالیت‌های این نشست"
          subtitle="هر محتوا با زمان ساخت؛ ترتیب زمانی از تازه به قدیم."
          to="/tools"
          action="محتوای جدید"
        />
        {!saved.length ? (
          <EmptyState
            title="هنوز فعالیتی ثبت نشده"
            text="هر محتوایی که بسازید و نگه دارید، اینجا با ترتیب زمانی فهرست می‌شود."
            link
          />
        ) : (
          <ol className="activity-timeline">
            {saved.map((item) => (
              <li className="activity-item" key={item.id}>
                <span className="activity-node" aria-hidden="true">
                  <FileText size={15} />
                </span>
                <div className="activity-body">
                  <div className="activity-head">
                    <button
                      className="activity-title"
                      onClick={() => setSelected(item.id)}
                    >
                      {item.title}
                    </button>
                    <span className="badge neutral">{item.type}</span>
                  </div>
                  <small className="activity-date">{item.date}</small>
                  <div className="activity-actions">
                    <button
                      className="text-link"
                      onClick={() => downloadText(item.title, item.body)}
                    >
                      <Download size={15} />
                      دانلود
                    </button>
                    <button
                      className="text-link danger"
                      onClick={() => setSelected(deleteKey(item.id))}
                    >
                      <Trash2 size={15} />
                      حذف
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
      <SavedContentDialog
        selected={selected}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
