import type { SampleBlock } from "./sample-sections"

/**
 * Read the teaching roles the lesson template already encodes.
 *
 * The lesson output names its four phases as «… (۱۰٪ زمان)», so the phase
 * name, role and share of the session can be read straight from the engine
 * text. Nothing is invented here: the time band, the phase spine and the
 * adaptation/review notes are the same words the editor receives.
 */
export const LESSON_PHASE_ROLES = [
  "activate",
  "explain",
  "practice",
  "assess",
] as const

export type LessonPhaseRole = (typeof LESSON_PHASE_ROLES)[number]

const TIME_IN_TITLE = /^(.*?)\s*\(([۰-۹]+)٪ زمان\)$/

export function persianNumber(value: string): number {
  const digits = "۰۱۲۳۴۵۶۷۸۹"
  return Number(
    value.replace(/[۰-۹]/g, (digit) => String(digits.indexOf(digit))),
  )
}

export type LessonPhaseMeta = {
  role: LessonPhaseRole
  /** The phase name without the percent suffix. */
  name: string
  /** The share as written by the engine, e.g. «۱۰». */
  shareLabel: string
}

export function lessonPhase(block: SampleBlock): LessonPhaseMeta | null {
  if (!block.number) return null
  const match = block.title.match(TIME_IN_TITLE)
  if (!match) return null
  const role = LESSON_PHASE_ROLES[persianNumber(block.number) - 1]
  if (!role) return null
  return { role, name: match[1].trim(), shareLabel: match[2] }
}

/** The lesson template's closing adaptation line, when present. */
export function isAdaptationBlock(block: SampleBlock): boolean {
  return block.lines.some(
    (line) => line.kind === "text" && line.text.startsWith("تطبیق:"),
  )
}

export function adaptationText(block: SampleBlock): string | null {
  const line = block.lines.find(
    (entry) => entry.kind === "text" && entry.text.startsWith("تطبیق:"),
  )
  return line ? line.text.replace(/^تطبیق:\s*/, "") : null
}
