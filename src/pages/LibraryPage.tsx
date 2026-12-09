import { useState } from "react"
import { Download, FileText, Trash2 } from "lucide-react"
import EmptyState from "../components/EmptyState"
import FilterBar from "../components/FilterBar"
import PageHeading from "../components/PageHeading"
import SectionHeading from "../components/SectionHeading"
import { libraryTemplates } from "../data/templates"
import { downloadText } from "../lib/download"
import { matchesQuery } from "../utils"
import SavedContentDialog, {
  deleteKey,
} from "../features/workspace/SavedContentDialog"
import { useWorkspace } from "../features/workspace/WorkspaceProvider"

const ALL = "همه"
const TEMPLATES = "قالب‌های آماده"
const MINE = "محتوای من"

export default function LibraryPage() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState(ALL)
  const [selected, setSelected] = useState<string | null>(null)
  const { saved } = useWorkspace()

  const visibleTemplates = libraryTemplates.filter((template) =>
    matchesQuery(template.title, query),
  )
  const visibleSaved = saved.filter((item) => matchesQuery(item.title, query))
  const count =
    filter === TEMPLATES
      ? visibleTemplates.length
      : filter === MINE
        ? visibleSaved.length
        : visibleTemplates.length + visibleSaved.length

  return (
    <>
      <PageHeading
        eyebrow="همه ایده‌ها، یک‌جا"
        title="کتابخانه محتوای شما"
        description="قالب‌های کاربردی و محتوایی که در همین نشست ساخته‌اید."
      />
      <FilterBar
        tabs={[ALL, TEMPLATES, MINE]}
        active={filter}
        onChange={setFilter}
        count={count}
        countLabel="مورد"
        query={query}
        onQueryChange={setQuery}
      />
      {filter !== MINE && (
        <section>
          <SectionHeading
            title="برای شروع، از یک قالب کمک بگیر"
            subtitle="فایل‌های متنی واقعی، قابل ویرایش در هر ویرایشگر."
          />
          <div className="templates-grid">
            {visibleTemplates.map((template) => (
              <article className="template-card panel" key={template.title}>
                <span className="icon-tile brand">
                  <FileText />
                </span>
                <span className="eyebrow">{template.type} · TXT</span>
                <h3>{template.title}</h3>
                <button
                  className="text-link"
                  onClick={() => downloadText(template.title, template.body)}
                >
                  دریافت قالب
                  <Download size={16} />
                </button>
              </article>
            ))}
          </div>
          {!visibleTemplates.length && <EmptyState />}
        </section>
      )}
      {filter !== TEMPLATES && (
        <section className="saved-section">
          <SectionHeading
            title="محتوای من"
            subtitle="فقط در همین نشست مرورگر؛ برای نگه‌داری دائمی، فایل را دانلود کنید."
            to="/tools"
            action="محتوای جدید"
          />
          {!visibleSaved.length ? (
            <EmptyState
              title="هنوز محتوایی اینجا نیست"
              text="از ابزارهای هوشمند یک نمونه بسازید و به کتابخانه اضافه کنید."
              link
            />
          ) : (
            <div className="content-table">
              <div className="table-head">
                <span>عنوان محتوا</span>
                <span>نوع</span>
                <span>تاریخ</span>
                <span>عملیات</span>
              </div>
              {visibleSaved.map((item) => (
                <div className="table-row" key={item.id}>
                  <button
                    className="table-title"
                    onClick={() => setSelected(item.id)}
                  >
                    <FileText size={18} />
                    {item.title}
                  </button>
                  <span className="badge neutral">{item.type}</span>
                  <small>{item.date}</small>
                  <span className="row-actions">
                    <button
                      className="icon-button"
                      aria-label={`دانلود ${item.title}`}
                      onClick={() => downloadText(item.title, item.body)}
                    >
                      <Download size={17} />
                    </button>
                    <button
                      className="icon-button danger"
                      aria-label={`حذف ${item.title}`}
                      onClick={() => setSelected(deleteKey(item.id))}
                    >
                      <Trash2 size={17} />
                    </button>
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
      <SavedContentDialog
        selected={selected}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
