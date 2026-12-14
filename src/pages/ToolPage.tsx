import { useEffect, useRef, useState } from "react"
import { Link, useParams, useSearchParams } from "react-router"
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Copy,
  Download,
  FolderOpen,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react"
import PageHeading from "../components/PageHeading"
import { usePageMeta } from "../app/meta"
import { tools } from "../data/catalog"
import { topicExamples } from "../data/tool-examples"
import { aiEnabled, aiErrorMessage, generateWithAi, isAbortError } from "../ai"
import { downloadText } from "../lib/download"
import { fa, todayFa } from "../lib/format"
import {
  collectErrors,
  hasErrors,
  validateObjective,
  validateTopic,
  type FieldErrors,
} from "../lib/validation"
import { uid } from "../utils"
import { useWorkspace } from "../features/workspace/WorkspaceProvider"
import { buildSample } from "../features/tools/samples"
import NotFoundPage from "./NotFoundPage"

export default function ToolPage() {
  const { toolId } = useParams()
  const [searchParams] = useSearchParams()
  // The landing hero carries the typed topic in the URL, so arriving here
  // should not mean retyping it into an empty form.
  const presetTopic = searchParams.get("topic") ?? ""
  const tool = tools.find((entry) => entry.id === toolId)
  usePageMeta({
    title: tool ? tool.title : "ابزار پیدا نشد",
    description: tool?.desc,
  })
  const { save, notify } = useWorkspace()
  const [topic, setTopic] = useState(presetTopic)
  const [level, setLevel] = useState("متوسطه اول")
  const [duration, setDuration] = useState("۴۵")
  const [objective, setObjective] = useState("")
  const [result, setResult] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [requestError, setRequestError] = useState("")
  const [contentId, setContentId] = useState("")
  const [generatedTitle, setGeneratedTitle] = useState("")
  // AI is opt-in: teaching material can contain student details, so the local
  // template stays the default even when a proxy is configured.
  const [useAi, setUseAi] = useState(false)
  const generationTimer = useRef<number | undefined>(undefined)
  const abortRef = useRef<AbortController | null>(null)
  const resultRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setTopic(presetTopic)
    setObjective("")
    setResult("")
    setStatus("idle")
    setErrors({})
    setRequestError("")
    return () => {
      window.clearTimeout(generationTimer.current)
      // Leaving the tool must not let a late answer land in the next tool's
      // editor, so the in-flight request is cancelled.
      abortRef.current?.abort()
    }
  }, [toolId, presetTopic])

  // On a phone the editor sits below the form, so a finished result would
  // otherwise appear off-screen with no sign that anything happened.
  useEffect(() => {
    if (status === "ready") {
      resultRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" })
    }
  }, [status])

  if (!tool) return <NotFoundPage />

  const resetForm = () => {
    setTopic("")
    setObjective("")
    setResult("")
    setStatus("idle")
    setErrors({})
    setRequestError("")
  }

  const start = async () => {
    const nextErrors = collectErrors({
      topic: validateTopic(topic),
      objective: validateObjective(objective),
    })
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setRequestError("")
    setStatus("loading")
    window.clearTimeout(generationTimer.current)
    abortRef.current?.abort()

    if (!useAi) {
      generationTimer.current = window.setTimeout(() => {
        setResult(buildSample(tool.id, topic, level, duration, objective))
        setGeneratedTitle(topic.trim())
        setContentId(uid())
        setStatus("ready")
      }, 650)
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    try {
      const text = await generateWithAi(
        {
          task: tool.id,
          topic,
          audience: level,
          duration,
          objective,
        },
        controller.signal,
      )
      if (controller.signal.aborted) return
      setResult(text)
      setGeneratedTitle(topic.trim())
      setContentId(uid())
      setStatus("ready")
    } catch (err) {
      if (isAbortError(err)) return
      setStatus("idle")
      setRequestError(aiErrorMessage(err))
    }
  }

  const Icon = tool.icon
  const loading = status === "loading"
  // The next step in the same part of the workflow comes first; the rest of
  // the catalog fills the second slot.
  const related = [
    ...tools.filter((entry) => entry.id !== tool.id && entry.category === tool.category),
    ...tools.filter((entry) => entry.id !== tool.id && entry.category !== tool.category),
  ].slice(0, 2)

  return (
    <>
      <Link className="back-link" to="/tools">
        <ArrowRight size={16} />
        همه ابزارها
      </Link>
      <PageHeading
        title={tool.title}
        description={tool.desc}
        icon={
          <span className={`icon-tile ${tool.color}`}>
            <Icon />
          </span>
        }
      />
      <div className="info-banner">
        <ShieldCheck size={20} />
        {useAi
          ? "متن درخواست برای ساخت پیش‌نویس به سرویس هوش مصنوعی منویو ارسال می‌شود. اطلاعات شناسایی‌کنندهٔ دانش‌آموزان را وارد نکنید و خروجی را پیش از استفاده بررسی کنید."
          : "این ابزار به مدل AI متصل نیست. یک الگوی محلی با اطلاعات شما ساخته می‌شود؛ هیچ داده‌ای به سرویس خارجی ارسال نمی‌شود."}
      </div>
      <section className="tool-guide" aria-labelledby="tool-guide-title">
        <div className="tool-guide-copy">
          <h2 id="tool-guide-title">این ابزار چه می‌سازد</h2>
          <p className="tool-guide-when">
            <Clock3 size={15} />
            {tool.when}
          </p>
          <ul>
            {tool.outputs.map((item) => (
              <li key={item}>
                <Check size={14} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="tool-guide-next">
          <span className="eyebrow">گام بعدی</span>
          {related.map((entry) => {
            const RelatedIcon = entry.icon
            return (
              <Link key={entry.id} to={`/tools/${entry.id}`} className="tool-guide-link">
                <span className={`icon-tile ${entry.color}`}>
                  <RelatedIcon size={17} />
                </span>
                <span>
                  <strong>{entry.title}</strong>
                  <small>{entry.desc}</small>
                </span>
                <ChevronLeft size={15} />
              </Link>
            )
          })}
        </div>
      </section>
      <div className="tool-workspace">
        <form
          className="panel tool-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            void start()
          }}
        >
          <h2>
            <span className="step-number">۱</span>موضوع و تنظیمات
          </h2>
          {aiEnabled && (
            <label className="ai-toggle">
              <input
                type="checkbox"
                checked={useAi}
                disabled={loading}
                onChange={(e) => setUseAi(e.target.checked)}
              />
              <span>
                <strong>استفاده از هوش مصنوعی برای تولید متن</strong>
                <small>
                  پیش‌فرض خاموش است؛ با روشن کردن، متن درخواست به سرویس بیرونی
                  ارسال می‌شود.
                </small>
              </span>
            </label>
          )}
          <label>
            موضوع آموزشی <span className="required">*</span>
            <textarea
              required
              minLength={3}
              maxLength={500}
              value={topic}
              disabled={loading}
              aria-invalid={errors.topic ? true : undefined}
              aria-describedby={errors.topic ? "topic-error" : undefined}
              onChange={(e) => {
                setTopic(e.target.value)
                if (errors.topic) setErrors((prev) => ({ ...prev, topic: "" }))
              }}
              placeholder="مثلاً: چرخه آب و نقش آن در طبیعت"
              rows={3}
            />
            <span className="field-counter">{fa(topic.length)} از ۵۰۰ نویسه</span>
          </label>
          {errors.topic && (
            <p className="field-error" id="topic-error" role="alert">
              {errors.topic}
            </p>
          )}
          <div className="example-chips" role="group" aria-label="نمونه موضوع">
            <span>شروع سریع:</span>
            {(topicExamples[tool.id] ?? []).map((example) => (
              <button
                type="button"
                key={example}
                disabled={loading}
                onClick={() => {
                  setTopic(example)
                  if (errors.topic) setErrors((prev) => ({ ...prev, topic: "" }))
                }}
              >
                {example}
              </button>
            ))}
          </div>
          <div className="form-grid">
            <label>
              گروه مخاطب
              <select
                value={level}
                disabled={loading}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option>دبستان</option>
                <option>متوسطه اول</option>
                <option>متوسطه دوم</option>
                <option>دانشگاه</option>
                <option>آموزش بزرگسالان</option>
              </select>
            </label>
            <label>
              زمان در دسترس
              <select
                value={duration}
                disabled={loading}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="۳۰">۳۰ دقیقه</option>
                <option value="۴۵">۴۵ دقیقه</option>
                <option value="۶۰">۶۰ دقیقه</option>
                <option value="۹۰">۹۰ دقیقه</option>
              </select>
            </label>
          </div>
          <label>
            هدف یادگیری <small>اختیاری</small>
            <textarea
              value={objective}
              maxLength={500}
              disabled={loading}
              aria-invalid={errors.objective ? true : undefined}
              aria-describedby={errors.objective ? "objective-error" : undefined}
              onChange={(e) => {
                setObjective(e.target.value)
                if (errors.objective) {
                  setErrors((prev) => ({ ...prev, objective: "" }))
                }
              }}
              placeholder="یادگیرنده در پایان چه کاری می‌تواند انجام دهد؟"
              rows={3}
            />
          </label>
          {errors.objective && (
            <p className="field-error" id="objective-error" role="alert">
              {errors.objective}
            </p>
          )}
          <p className="form-note">
            اطلاعات شخصی یا محرمانه دانش‌آموزان را وارد نکنید.
          </p>
          {requestError && (
            <p className="field-error" role="alert">
              {requestError}
            </p>
          )}
          <div className="form-actions">
            <button className="button primary" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle size={17} className="spinner" />
                  آماده‌سازی الگو...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  {result ? "ساخت نمونه تازه" : "ساخت نمونه قابل ویرایش"}
                </>
              )}
            </button>
            {(topic || objective || result) && (
              <button
                type="button"
                className="button secondary"
                onClick={resetForm}
              >
                پاک کردن
              </button>
            )}
          </div>
        </form>
        <section
          ref={resultRef}
          className="panel result-panel"
          aria-live="polite"
          aria-busy={loading}
        >
          <h2>
            <span className="step-number">۲</span>بررسی، ویرایش و دریافت
          </h2>
          {loading ? (
            <div className="empty-state">
              <LoaderCircle className="spinner" size={32} />
              <h3>{useAi ? "در حال تولید با هوش مصنوعی" : "در حال آماده‌سازی الگوی شما"}</h3>
              <p>
                {useAi
                  ? "پاسخ سرویس معمولاً چند ثانیه طول می‌کشد."
                  : "موضوع و تنظیمات در ساختار آموزشی قرار می‌گیرند."}
              </p>
            </div>
          ) : result ? (
            <>
              <div className="result-status">
                <CheckCircle2 size={16} />
                {useAi
                  ? "پاسخ هوش مصنوعی آماده است؛ صحت علمی آن را بررسی و ویرایش کنید."
                  : "نمونه آماده است؛ با نگاه تخصصی خود کاملش کنید."}
              </div>
              <div className="result-meta">
                <span>{level}</span>
                <span>{duration} دقیقه</span>
                {objective.trim() && <span>هدف یادگیری ثبت شد</span>}
              </div>
              <label className="sr-only" htmlFor="editable-result">
                ویرایش خروجی
              </label>
              <textarea
                id="editable-result"
                className="result-editor"
                value={result}
                onChange={(e) => setResult(e.target.value)}
              />
              <div className="button-row">
                <button
                  className="button primary"
                  disabled={!result.trim()}
                  onClick={() =>
                    save({
                      id: contentId,
                      title: generatedTitle,
                      body: result,
                      type: tool.title,
                      date: todayFa(),
                    })
                  }
                >
                  <FolderOpen size={16} />
                  نگه‌داری در این نشست
                </button>
                <button
                  className="button secondary"
                  onClick={() => downloadText(generatedTitle, result)}
                >
                  <Download size={16} />
                  دانلود
                </button>
                <button
                  className="icon-button"
                  aria-label="کپی خروجی"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(result)
                      notify("متن کپی شد.")
                    } catch {
                      notify(
                        "کپی خودکار ممکن نشد؛ متن خروجی را انتخاب و کپی کنید.",
                      )
                    }
                  }}
                >
                  <Copy size={18} />
                </button>
              </div>
              <p className="form-note">
                نگه‌داری نشست دائمی نیست. برای حفظ نتیجه، فایل را دانلود کنید.
              </p>
            </>
          ) : (
            <div className="empty-state tool-empty">
              <span className="result-illustration">
                <WandSparkles size={42} />
              </span>
              <h3>ایده از شما، ساختار از منویو</h3>
              <p>
                اطلاعات سمت راست را تکمیل کنید.
                <br />
                نمونه اینجا آماده ویرایش می‌شود.
              </p>
              <div className="mini-steps">
                <span>اطلاعات</span>
                <ChevronLeft size={13} />
                <span>نمونه</span>
                <ChevronLeft size={13} />
                <span>ویرایش</span>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
