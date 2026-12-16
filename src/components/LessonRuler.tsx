import { buildSample } from "../features/tools/samples"
import { parseSample } from "../features/tools/sample-sections"
import {
  adaptationText,
  isAdaptationBlock,
  lessonPhase,
  persianNumber,
  type LessonPhaseRole,
} from "../features/tools/lesson-plan"

/** Same example the live product window shows before a topic is typed. */
const EXAMPLE_TOPIC = "چرخه آب و نقش آن در طبیعت"
const EXAMPLE_LEVEL = "متوسطه اول"
const EXAMPLE_DURATION = "۴۵"

type RulerPhase = {
  role: LessonPhaseRole
  name: string
  share: number
  shareLabel: string
}

type RulerData = {
  phases: RulerPhase[]
  adapt: string | null
  note: string | null
  timeLabel: string
}

/**
 * The lesson ruler is the landing page's signature visual: it reads the same
 * local engine output the product window shows and turns the four phases into
 * a time band with the adaptation and teacher-review lines from the document.
 * No copy is added to the output; only its existing structure is drawn.
 */
export function readLessonRuler(topic: string): RulerData {
  const parsed = parseSample(
    buildSample("lesson", topic, EXAMPLE_LEVEL, EXAMPLE_DURATION, ""),
  )
  const phases: RulerPhase[] = []
  let adapt: string | null = null

  for (const block of parsed.blocks) {
    const phase = lessonPhase(block)
    if (phase) {
      phases.push({
        ...phase,
        share: persianNumber(phase.shareLabel),
      })
      continue
    }
    if (!adapt && isAdaptationBlock(block)) adapt = adaptationText(block)
  }

  return {
    phases,
    adapt,
    note: parsed.note,
    timeLabel:
      parsed.meta.find((entry) => entry.label === "زمان")?.value ?? "",
  }
}

export default function LessonRuler({
  topic,
  toolId = "lesson",
}: {
  topic: string
  /** The ruler reads the lesson template; other tools have no time phases. */
  toolId?: string
}) {
  // Only the lesson planner splits a session into timed phases, so the band
  // belongs to that document alone instead of mislabelling another output.
  if (toolId !== "lesson") return null
  const ruler = readLessonRuler(topic.trim() || EXAMPLE_TOPIC)
  if (ruler.phases.length === 0) return null

  return (
    <aside
      className="lesson-ruler"
      aria-label="تقسیم زمان جلسه و یادداشت‌های طرح درس"
    >
      <div className="ruler-head">
        <span className="ruler-kicker">تقسیم زمان جلسه</span>
        <span className="ruler-total">{ruler.timeLabel}</span>
      </div>
      <div className="ruler-band" aria-hidden="true">
        {ruler.phases.map((phase) => (
          <span
            key={phase.role}
            className={`ruler-seg is-${phase.role}`}
            style={{ flexGrow: phase.share }}
          />
        ))}
      </div>
      <ol className="ruler-legend">
        {ruler.phases.map((phase) => (
          <li key={phase.role}>
            <i className={`ruler-dot is-${phase.role}`} aria-hidden="true" />
            <span>{phase.name}</span>
            <b>{phase.shareLabel}٪</b>
          </li>
        ))}
      </ol>
      <div className="ruler-notes">
        {ruler.adapt && (
          <p className="ruler-adapt">
            <span className="ruler-note-tag">تطبیق</span>
            {ruler.adapt}
          </p>
        )}
        {ruler.note && (
          <p className="ruler-review">
            <span className="ruler-note-tag">بازبینی مدرس</span>
            {ruler.note}
          </p>
        )}
      </div>
    </aside>
  )
}
