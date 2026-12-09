/**
 * Client session store.
 *
 * There is no live auth server in this preview, so nothing writes a session
 * yet. The store is the single seam a real backend plugs into: the API client
 * reads the bearer token from here, and an auth flow only has to call
 * `writeSession` after a successful response.
 *
 * `localStorage` is wrapped because it throws in private mode and is absent
 * during server-side rendering.
 */
export type SessionUser = {
  name: string
  email: string
}

export type Session = {
  token: string
  user: SessionUser
}

const STORAGE_KEY = "menvio.session"
let cached: Session | null = null

function storage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage
  } catch {
    return null
  }
}

function parseSession(raw: string | null): Session | null {
  if (!raw) return null
  try {
    const value = JSON.parse(raw) as Partial<Session> | null
    if (!value || typeof value.token !== "string" || !value.token) return null
    const user = value.user
    if (
      !user ||
      typeof user.name !== "string" ||
      typeof user.email !== "string"
    ) {
      return null
    }
    return { token: value.token, user: { name: user.name, email: user.email } }
  } catch {
    return null
  }
}

export function readSession(): Session | null {
  if (cached) return cached
  cached = parseSession(storage()?.getItem(STORAGE_KEY) ?? null)
  return cached
}

export function writeSession(session: Session): void {
  cached = session
  const store = storage()
  if (!store) return
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    /* quota exceeded or storage disabled: the in-memory copy still works */
  }
}

export function clearSession(): void {
  cached = null
  const store = storage()
  if (!store || typeof store.removeItem !== "function") return
  try {
    store.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

export const getSessionToken = (): string | null => readSession()?.token ?? null
