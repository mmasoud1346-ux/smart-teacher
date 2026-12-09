import type { ReactNode } from "react"
import { Navigate, useLocation } from "react-router"
import { readSession } from "../lib/session"

/**
 * Route guard for the private workspace.
 *
 * The preview has no auth server, so every workspace route stays reachable
 * on purpose. A deployment that connects a backend sets `VITE_REQUIRE_AUTH=true`
 * and the guard sends visitors without a session to `/login` with the path
 * they wanted, so the login flow can return them there.
 */
export const authRequired =
  ((import.meta.env?.VITE_REQUIRE_AUTH as string | undefined) ?? "").toLowerCase() ===
  "true"

export function RequireSession({ children }: { children: ReactNode }) {
  const location = useLocation()
  if (!authRequired) return <>{children}</>
  if (readSession()) return <>{children}</>
  const next = encodeURIComponent(location.pathname + location.search)
  return <Navigate to={`/login?next=${next}`} replace />
}
