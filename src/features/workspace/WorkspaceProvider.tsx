import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

export type SavedContent = {
  id: string
  title: string
  body: string
  type: string
  date: string
}

export type WorkspaceValue = {
  saved: SavedContent[]
  save: (item: SavedContent) => void
  remove: (id: string) => void
  notify: (message: string) => void
  /** Current toast text; empty when nothing is shown. */
  notice: string
  dismissNotice: () => void
}

export const WorkspaceContext = createContext<WorkspaceValue | null>(null)

export function useWorkspace(): WorkspaceValue {
  const value = useContext(WorkspaceContext)
  if (!value) {
    throw new Error("useWorkspace must be used inside <WorkspaceProvider>")
  }
  return value
}

type WorkspaceProviderProps = {
  children: ReactNode
  /** Seed content for tests and future hydration from a backend. */
  initialSaved?: SavedContent[]
}

export function WorkspaceProvider({
  children,
  initialSaved = [],
}: WorkspaceProviderProps) {
  const [saved, setSaved] = useState<SavedContent[]>(initialSaved)
  const [notice, setNotice] = useState("")

  const save = useCallback((item: SavedContent) => {
    setSaved((items) => [item, ...items.filter((i) => i.id !== item.id)])
    setNotice("در کتابخانهٔ این نشست نگه‌داری شد؛ با بارگذاری مجدد پاک می‌شود.")
  }, [])

  const remove = useCallback((id: string) => {
    setSaved((items) => items.filter((i) => i.id !== id))
  }, [])

  const notify = useCallback((message: string) => setNotice(message), [])
  const dismissNotice = useCallback(() => setNotice(""), [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(""), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const value = useMemo(
    () => ({ saved, save, remove, notify, notice, dismissNotice }),
    [saved, save, remove, notify, notice, dismissNotice],
  )

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  )
}
