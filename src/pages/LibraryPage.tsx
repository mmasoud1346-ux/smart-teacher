import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Download, FileText, Trash2 } from "lucide-react"
import EmptyState from "../components/EmptyState"
import FilterBar from "../components/FilterBar"
import PageHeading from "../components/PageHeading"
import SectionHeading from "../components/SectionHeading"
import { usePageMeta } from "../app/meta"
import { libraryTemplates } from "../data/templates"
import { downloadText } from "../lib/download"
import { matchesQuery } from "../utils"
import SavedContentDialog, {
  deleteKey,
} from "../features/workspace/SavedContentDialog"
import { useWorkspace } from "../features/workspace/WorkspaceProvider"
import NotFoundPage from "./NotFoundPage"

const ALL = "همه"
const TEMPLATES = "قالب‌های آماده"
const MINE = "محتوای من"

/**
 * Each library collection has its own address, so a filter survives a refresh
 * and Back/Forward, and a shared link opens the same view.
 */
const collectionPath: Record<string, string> = {
  [ALL]: "/resources",
  [TEMPLATES]: "/resources/templates",
  [MINE]: "/resources/mine",
}
const collectionLabel: Record<string, string> = {
  templates: TEMPLATES,
  mine: MINE,
}

export default function LibraryPage() {
  const { collection } = useParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<string | null>(null)
  const { saved } = useWorkspace()

  const filter = collection ? collectionLabel[collection] : ALL
  const title =
    filter === TEMPLATES
      ? "قالب‌های آماده"
      : filter === MINE
        ? "محتوای من"
        : "کتابخانه محتوای شما"
  usePageMeta({
    title,
    description:
      "قالب‌های متنی آماده و محتوایی که در همین نشست ساخته‌اید؛ قابل دانلود و ویرایش.",
  })

  if (!filter) return <NotFoundPage />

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
        onChange={(tab) => navigate(collectionPath[tab] ?? "/resources")}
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
