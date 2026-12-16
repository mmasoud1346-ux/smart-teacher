import { Check, X } from "lucide-react"
import { Outlet } from "react-router"
import PublicShell from "../components/PublicShell"
import {
  WorkspaceProvider,
  useWorkspace,
} from "../features/workspace/WorkspaceProvider"

/**
 * Public chrome for the product's index pages: tools, courses, pricing, help
 * and the library.
 *
 * These URLs are public and indexable, so they must not render inside the
 * signed-in workspace: a visitor arriving from search or the landing page
 * used to see a dashboard sidebar, a plan badge and a guest profile. They now
 * share the public header and footer. The provider stays here so a tool can
 * still save to the library during the same visit.
 */
function NoticeToast() {
  const { notice, dismissNotice } = useWorkspace()
  if (!notice) return null
  return (
    <div className="toast" role="status">
      <Check size={18} />
      {notice}
      <button aria-label="بستن پیام" onClick={dismissNotice}>
        <X size={15} />
      </button>
    </div>
  )
}

export default function ProductLayout() {
  return (
    <WorkspaceProvider>
      <PublicShell className="public-product">
        <Outlet />
      </PublicShell>
      <NoticeToast />
    </WorkspaceProvider>
  )
}
