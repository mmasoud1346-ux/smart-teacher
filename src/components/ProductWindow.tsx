import type { ReactNode } from "react"
import { Link } from "react-router"
import { ArrowLeft, FileText, Info } from "lucide-react"
import { libraryTemplates } from "../data/templates"
import { tools } from "../data/catalog"
import { buildSample } from "../features/tools/samples"
import {
  parseSample,
  type SampleLine,
} from "../features/tools/sample-sections"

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
 * Render the engine's numbered steps, bullets and callouts as real lists.
 * Consecutive bullets or steps are grouped so the reading order matches the
 * text output without showing the raw punctuation.
 */
function SampleLines({ lines }: { lines: SampleLine[] }) {
  const nodes: ReactNode[] = []
  let index = 0
  while (index < lines.length) {
    const line = lines[index]
    if (line.kind === "bullet" || line.kind === "step") {
      const kind = line.kind
      const items: string[] = []
      while (index < lines.length && lines[index].kind === kind) {
        items.push(lines[index].text)
        index += 1
      }
      nodes.push(
        kind === "bullet" ? (
          <ul className="pw-list" key={`list-${index}`}>
            {items.map((item, position) => (
              <li key={position}>{item}</li>
            ))}
          </ul>
        ) : (
          <ol className="pw-steps" key={`steps-${index}`}>
            {items.map((item, position) => (
              <li key={position}>{item}</li>
            ))}
          </ol>
        ),
      )
      continue
    }
    if (line.kind === "note") {
      nodes.push(
        <p className="pw-callout" key={`note-${index}`}>
          {line.label && <strong>{line.label}: </strong>}
          {line.text}
        </p>,
      )
    } else {
      nodes.push(
        <p className="pw-text" key={`text-${index}`}>
          {line.text}
        </p>,
      )
    }
    index += 1
  }
  return <>{nodes}</>
}

/**
 * A real frame of the interface. Both variants render the same markup the
 * workspace uses — real labels, real template titles, real engine output —
 * and the tool variant is live: it re-runs the local engine for whatever
 * topic and tool the visitor picks, so the landing page never advertises a
 * capability the product lacks. The output is parsed into headings, lists and
 * callouts so it reads like the editable document it becomes in the tool.
 */
export default function ProductWindow({
  variant,
  toolId = "lesson",
  topic,
}: ProductWindowProps) {
  const trimmedTopic = topic?.trim() ?? ""
  const activeTopic = trimmedTopic || DEFAULT_TOPIC
  const tool = tools.find((entry) => entry.id === toolId) ?? tools[0]
  const parsed = parseSample(buildSample(tool.id, activeTopic, "متوسطه اول", "۴۵", ""))
  const meta = parsed.meta.filter((entry) => entry.label !== "موضوع")
  const toolHref = trimmedTopic
    ? `/tools/${tool.id}?topic=${encodeURIComponent(trimmedTopic)}`
    : `/tools/${tool.id}`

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
        {variant === "tool" && <span className="pw-live">پیش‌نمایش زنده</span>}
      </div>
      {variant === "tool" ? (
        <div className="product-window-body">
          <div className="pw-form">
            <span className="pw-step">
              <span className="step-number">۱</span>
              {tool.title}
              <span className="pw-sample-tag">مقادیر نمونه</span>
            </span>
            {/* Read-only values, not fake inputs: the editable fields live in
                the tool itself and the hero form above the preview. */}
            <dl className="pw-fields">
              <div>
                <dt>موضوع آموزشی</dt>
                <dd>{activeTopic}</dd>
              </div>
              <div className="pw-fields-row">
                <div>
                  <dt>گروه مخاطب</dt>
                  <dd>متوسطه اول</dd>
                </div>
                <div>
                  <dt>زمان در دسترس</dt>
                  <dd>۴۵ دقیقه</dd>
                </div>
              </div>
            </dl>
            <Link className="pw-button" to={toolHref}>
              بازکردن در ابزار برای ویرایش
              <ArrowLeft size={15} />
            </Link>
          </div>
          <div className="pw-result">
            <span className="pw-step">
              <span className="step-number">۲</span>
              خروجی قابل ویرایش
            </span>
            <div className="pw-output">
              {meta.length > 0 && (
                <dl className="pw-meta">
                  {meta.map((entry) => (
                    <div key={entry.label}>
                      <dt>{entry.label}</dt>
                      <dd>{entry.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {parsed.lead && <p className="pw-lead">{parsed.lead}</p>}
              {parsed.blocks.map((block, index) => (
                <section className="pw-section" key={index}>
                  {(block.title || block.number) && (
                    <h4 className="pw-section-title">
                      {block.number && (
                        <span className="pw-section-num" aria-hidden="true">
                          {block.number}
                        </span>
                      )}
                      {block.title}
                    </h4>
                  )}
                  <SampleLines lines={block.lines} />
                </section>
              ))}
              {parsed.note && (
                <p className="pw-note">
                  <Info size={13} aria-hidden="true" />
                  <span>{parsed.note}</span>
                </p>
              )}
            </div>
            <span className="pw-result-foot">
              این خروجی از موتور محلی محصول ساخته شده؛ با تغییر موضوع یا ابزار
              دوباره ساخته می‌شود.
            </span>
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
                  {template.type} · فایل متنی TXT
                </small>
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
