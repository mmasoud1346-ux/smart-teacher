import { FileText } from "lucide-react"
import { libraryTemplates } from "../data/templates"
import { tools } from "../data/catalog"
import { buildSample } from "../features/tools/samples"

const DEFAULT_TOPIC = "چرخه آب و نقش آن در طبیعت"

type ProductWindowProps = {
  /** `tool` shows the live planner; `library` shows the ready templates. */
  variant: "tool" | "library"
  /** Which tool's real output to show. Defaults to the lesson planner. */
  toolId?: string
  /** Topic typed in the hero. Empty means the built-in example. */
  topic?: string
}

/**
 * A real frame of the interface. Both variants render the same markup the
 * workspace uses — real labels, real template titles, real engine output —
 * and the tool variant is live: it re-runs the local engine for whatever
 * topic and tool the visitor picks, so the landing page never advertises a
 * capability the product lacks.
 */
export default function ProductWindow({
  variant,
  toolId = "lesson",
  topic,
}: ProductWindowProps) {
  const activeTopic = topic?.trim() || DEFAULT_TOPIC
  const tool = tools.find((entry) => entry.id === toolId) ?? tools[0]
  const excerpt = buildSample(tool.id, activeTopic, "متوسطه اول", "۴۵", "")
    .split("\n")
    .slice(0, 11)
    .join("\n")

  return (
    <div className="product-window">
      <div className="product-window-bar">
        <span className="pw-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="pw-address" dir="ltr">
          {variant === "tool"
            ? `menvio / tools / ${tool.id}`
            : "menvio / resources / templates"}
        </span>
      </div>
      {variant === "tool" ? (
        <div className="product-window-body">
          <div className="pw-form">
            <span className="pw-step">
              <span className="step-number">۱</span>
              {tool.title}
            </span>
            <label>
              موضوع آموزشی
              <span className="pw-input">{activeTopic}</span>
            </label>
            <div className="pw-row">
              <label>
                گروه مخاطب
                <span className="pw-input">متوسطه اول</span>
              </label>
              <label>
                زمان در دسترس
                <span className="pw-input">۴۵ دقیقه</span>
              </label>
            </div>
            <span className="pw-button">ساخت نمونه قابل ویرایش</span>
          </div>
          <div className="pw-result">
            <span className="pw-step">
              <span className="step-number">۲</span>
              خروجی قابل ویرایش
            </span>
            <pre className="pw-output">{excerpt}</pre>
          </div>
        </div>
      ) : (
        <div className="pw-library">
          {libraryTemplates.map((template) => (
            <div className="pw-template" key={template.title}>
              <span className="icon-tile brand">
                <FileText size={18} />
              </span>
              <div>
                <strong>{template.title}</strong>
                <small>{template.type} · TXT</small>
              </div>
            </div>
          ))}
          <p className="pw-library-note">
            قالب‌ها فایل متنی واقعی‌اند؛ می‌توانید دانلود کنید و در هر ویرایشگر
            باز کنید.
          </p>
        </div>
      )}
    </div>
  )
}
