import { useEffect, useId, useRef, type ReactNode } from "react"
import { X } from "lucide-react"

type ModalProps = {
  title: string
  children: ReactNode
  onClose: () => void
}

export default function Modal({ title, children, onClose }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  // Callers pass an inline arrow, so keep the latest handler in a ref and run
  // the dialog setup once instead of on every render.
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    // Some in-app webviews lack the <dialog> modal API; fall back to an
    // inline panel instead of throwing during render.
    const dialog = ref.current as
      | (HTMLDialogElement & { showModal?: () => void })
      | null
    const canUseModal = !!dialog && typeof dialog.showModal === "function"
    const overflow = document.body.style.overflow
    if (dialog && canUseModal) dialog.showModal()
    else dialog?.setAttribute("open", "")
    document.body.style.overflow = "hidden"
    // Without showModal the browser does not handle Escape or focus, so the
    // fallback path has to do it itself.
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current()
    }
    if (!canUseModal) {
      document.addEventListener("keydown", onKey)
      dialog?.focus()
    }
    return () => {
      if (dialog && canUseModal && dialog.open) dialog.close()
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = overflow
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={titleId}
      tabIndex={-1}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-top">
        <h2 id={titleId}>{title}</h2>
        <button autoFocus className="icon-button" onClick={onClose} aria-label="بستن">
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  )
}
