import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"

type SectionHeadingProps = {
  title: string
  subtitle?: string
  to?: string
  action?: string
}

export default function SectionHeading({
  title,
  subtitle,
  to,
  action = "مشاهده همه",
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {to && (
        <Link className="text-link" to={to}>
          {action}
          <ArrowLeft size={15} />
        </Link>
      )}
    </div>
  )
}
