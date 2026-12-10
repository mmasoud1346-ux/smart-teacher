import { FileText } from "lucide-react"
import { libraryTemplates } from "../data/templates"
import { buildSample } from "../features/tools/samples"

/** A real excerpt of the local engine's output, not a designed mockup. */
const sampleExcerpt = buildSample(
  "lesson",
  "چرخه آب و نقش آن در طبیعت",
  "متوسطه اول",
  "۴۵",
  "",
)
  .split("\n")
  .slice(0, 11)
  .join("\n")

type ProductWindowProps = {
  /** `tool` shows the lesson planner; `library` shows the ready templates. */
  variant: "tool" | "library"
}

/**
 * A still frame of the real interface. Both variants render the same markup
 * the workspace uses (real labels, real template titles, real engine output),
 * so the landing page never advertises a capability the product lacks.
 */
export default function ProductWindow({ variant }: ProductWindowProps) {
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
            ? "menvio / tools / lesson"
            : "menvio / resources / templates"}
        </span>
      </div>
      {variant === "tool" ? (
        <div className="product-window-body">
          <div className="pw-form">
            <span className="pw-step">
              <span className="step-number">۱</span>
              موضوع و تنظیمات
            </span>
            <label>
              موضوع آموزشی
              <span className="pw-input">چرخه آب و نقش آن در طبیعت</span>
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
            <pre className="pw-output">{sampleExcerpt}</pre>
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
                <small>
                  {template.type} · TXT
                </small>
              </div>
            </div>
          ))}
          <p className="pw-library-note">
            قالب‌ها فایل متنی واقعی‌اند؛ می‌توانی دانلودشان کنی و در هر ویرایشگر
            باز کنی.
          </p>
        </div>
      )}
    </div>
  )
}
