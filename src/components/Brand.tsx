import { Link } from "react-router"
import { Sparkles } from "lucide-react"

export default function Brand({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="brand" aria-label="Menvio، داشبورد">
      <span className="brand-mark">
        <Sparkles size={23} />
      </span>
      <span dir="ltr">
        Men<span>vio</span>
        <small>همراه هوشمندِ تدریس شما</small>
      </span>
    </Link>
  )
}
