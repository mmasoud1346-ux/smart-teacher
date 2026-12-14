import { useState } from "react"
import { ShieldCheck } from "lucide-react"
import EmptyState from "../components/EmptyState"
import FilterBar from "../components/FilterBar"
import PageHeading from "../components/PageHeading"
import ToolCard from "../components/ToolCard"
import { toolCategories, tools } from "../data/catalog"
import { usePageMeta } from "../app/meta"
import { matchesQuery } from "../utils"

const ALL = "همه"

export default function ToolsPage() {
  usePageMeta({
    title: "ابزارهای هوشمند",
    description: "شش دستیار آموزشی برای طرح درس، محتوا، آزمون، تمرین، پروژه و بازبینی.",
  })
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState(ALL)

  const visibleTools = tools.filter(
    (tool) =>
      matchesQuery(`${tool.title} ${tool.desc}`, query) &&
      (filter === ALL || tool.category === filter),
  )

  return (
    <>
      <PageHeading
        eyebrow="جعبه‌ابزار شما"
        title="یک ایده از شما، هزار امکان برای آموزش"
        description="دستیار تخصصی‌ات را انتخاب کن و ساختن را شروع کن."
      />
      <FilterBar
        tabs={[ALL, ...toolCategories]}
        active={filter}
        onChange={setFilter}
        count={visibleTools.length}
        countLabel="ابزار"
        query={query}
        onQueryChange={setQuery}
      />
      <div className="info-banner">
        <ShieldCheck size={20} />
        <span>
          محیط آزمایشی طراحی: خروجی‌ها الگوهای محلی هستند، نه پاسخ یک مدل هوش
          مصنوعی متصل.
        </span>
      </div>
      <div className="tools-grid full-tools">
        {visibleTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
      {!visibleTools.length && <EmptyState />}
    </>
  )
}
