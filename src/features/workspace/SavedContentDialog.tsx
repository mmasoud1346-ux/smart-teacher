import { Download } from "lucide-react"
import Modal from "../../components/Modal"
import { downloadText } from "../../lib/download"
import { useWorkspace } from "./WorkspaceProvider"

const DELETE_PREFIX = "delete:"

type SavedContentDialogProps = {
  /** Content id, or `delete:<id>` for the confirmation step. */
  selected: string | null
  onClose: () => void
}

/**
 * The library and the history both open and delete saved content. Keeping the
 * two dialogs here means the destructive copy exists once.
 */
export default function SavedContentDialog({
  selected,
  onClose,
}: SavedContentDialogProps) {
  const { saved, remove } = useWorkspace()
  if (!selected) return null

  if (selected.startsWith(DELETE_PREFIX)) {
    return (
      <Modal title="این محتوا حذف شود؟" onClose={onClose}>
        <p className="muted">
          این عمل، محتوا را از کتابخانه این نشست حذف می‌کند و قابل بازگشت نیست.
        </p>
        <div className="button-row">
          <button
            className="button danger-button"
            onClick={() => {
              remove(selected.slice(DELETE_PREFIX.length))
              onClose()
            }}
          >
            حذف محتوا
          </button>
          <button className="button secondary" onClick={onClose}>
            انصراف
          </button>
        </div>
      </Modal>
    )
  }

  const item = saved.find((entry) => entry.id === selected)
  if (!item) return null

  return (
    <Modal title={item.title} onClose={onClose}>
      <pre className="content-preview">{item.body}</pre>
      <button
        className="button primary"
        onClick={() => downloadText(item.title, item.body)}
      >
        <Download size={16} />
        دانلود فایل متنی
      </button>
    </Modal>
  )
}

export const deleteKey = (id: string) => `${DELETE_PREFIX}${id}`
