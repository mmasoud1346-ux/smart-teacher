import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { ArrowLeft, Search } from "lucide-react"
import Modal from "../../components/Modal"
import { fa } from "../../lib/format"
import { buildSearchIndex, searchIndex } from "../../search"
import { useWorkspace } from "../workspace/WorkspaceProvider"

/**
 * Global search. The index is built inside the dialog, so a closed dialog
 * costs nothing and a freshly saved draft is searchable as soon as it opens.
 */
export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const { saved } = useWorkspace()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [activeResult, setActiveResult] = useState(0)
  const results = searchIndex(buildSearchIndex(saved), query)
  // The dialog shows the strongest matches; the rest stay one query away.
  const visibleResults = results.slice(0, 8)

  useEffect(() => {
    setActiveResult(0)
  }, [query])

  const go = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <Modal title="چه چیزی نیاز دارید؟" onClose={onClose}>
      <label className="search-field">
        <Search size={19} />
        <input
          autoFocus
          placeholder="ابزار، مسیر یادگیری، مقاله یا محتوای من..."
          value={query}
          aria-controls="search-result-list"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (!visibleResults.length) return
            if (e.key === "ArrowDown") {
              e.preventDefault()
              setActiveResult((i) => (i + 1) % visibleResults.length)
            }
            if (e.key === "ArrowUp") {
              e.preventDefault()
              setActiveResult(
                (i) => (i - 1 + visibleResults.length) % visibleResults.length,
              )
            }
            if (e.key === "Enter") {
              e.preventDefault()
              go(visibleResults[activeResult].path)
            }
          }}
        />
      </label>
      <div className="search-meta">
        <span>{fa(results.length)} نتیجه</span>
        {visibleResults.length > 1 && (
          <span className="search-hint">↑ ↓ برای جابه‌جایی، Enter برای انتخاب</span>
        )}
      </div>
      <div className="search-results" id="search-result-list">
        {visibleResults.map((item, index) => (
          <button
            key={item.path + item.title}
            className={index === activeResult ? "active" : ""}
            aria-current={index === activeResult ? "true" : undefined}
            onMouseEnter={() => setActiveResult(index)}
            onClick={() => go(item.path)}
          >
            <span>
              {item.title}
              <small>{item.hint}</small>
            </span>
            <ArrowLeft size={16} />
          </button>
        ))}
        {query.trim() && !results.length && (
          <div className="empty-state">
            نتیجه‌ای پیدا نشد. عبارت کوتاه‌تری را امتحان کنید.
          </div>
        )}
      </div>
    </Modal>
  )
}
