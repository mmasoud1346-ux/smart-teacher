import { Search } from "lucide-react"
import { fa } from "../lib/format"

type FilterBarProps = {
  tabs: string[]
  active: string
  onChange: (tab: string) => void
  /** How many items the current filter and query leave visible. */
  count: number
  countLabel: string
  query: string
  onQueryChange: (value: string) => void
}

/**
 * Tabs + live result count + local search. Tools, the library and the blog
 * shared three copies of this markup before; one component keeps their
 * behaviour identical.
 */
export default function FilterBar({
  tabs,
  active,
  onChange,
  count,
  countLabel,
  query,
  onQueryChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="group" aria-label="دسته‌بندی">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={active === tab}
            className={active === tab ? "active" : ""}
            onClick={() => onChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <span className="filter-count" aria-live="polite">
        {fa(count)} {countLabel}
      </span>
      <label className="search-field">
        <Search size={17} />
        <input
          aria-label="جستجو در این صفحه"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="جستجو..."
        />
      </label>
    </div>
  )
}
