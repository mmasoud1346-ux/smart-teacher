import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"
import type { Tool } from "../data/catalog"

export default function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon
  return (
    <Link to={`/tools/${tool.id}`} className="tool-card">
      <div className="card-top">
        <span className={`icon-tile ${tool.color}`}>
          <Icon size={23} />
        </span>
        {tool.label && (
          <span className={`badge ${tool.label === "جدید" ? "success" : ""}`}>
            {tool.label}
          </span>
        )}
      </div>
      <h3>{tool.title}</h3>
      <p>{tool.desc}</p>
      <span className="tool-card-action">
        شروع ساختن
        <ArrowLeft size={16} />
      </span>
    </Link>
  )
}
