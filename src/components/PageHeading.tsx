import type { ReactNode } from "react"

type PageHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  icon?: ReactNode
}

/** The one heading block every page uses, so title spacing never drifts. */
export default function PageHeading({
  eyebrow,
  title,
  description,
  icon,
}: PageHeadingProps) {
  return (
    <div className="page-heading">
      {icon}
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  )
}
