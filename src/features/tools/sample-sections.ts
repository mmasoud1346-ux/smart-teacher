/**
 * Turn the plain-text output of `buildSample` into blocks a component can
 * render with hierarchy.
 *
 * The engine stays the same: its output is the single source, and this parser
 * only reads the shape the six templates already use — a four-line header,
 * blank-line separated blocks whose first line is a heading, numbered or
 * bulleted lines, and closing notes. Nothing is invented here.
 */
export type SampleLineKind = "text" | "bullet" | "step" | "note"

export type SampleLine = {
  kind: SampleLineKind
  /** For notes: the word before the colon («ملاک تصحیح»). */
  label?: string
  text: string
}

export type SampleBlock = {
  /** Empty for a block that is only a callout or a paragraph. */
  title: string
  /** Persian numeral of a numbered heading, when present. */
  number?: string
  lines: SampleLine[]
}

export type ParsedSample = {
  meta: { label: string; value: string }[]
  /** One-line heading before the first block (e.g. «عنوان درس: …»). */
  lead: string | null
  blocks: SampleBlock[]
  /** Closing honesty note that the engine appends to every output. */
  note: string | null
}

const NUMBERED = /^([۰-۹]+)\.\s+(.+)$/
const BULLET = /^•\s+(.+)$/
const NOTE_LABEL =
  /^(ملاک(?:\s+تصحیح)?|معیار(?:\s+موفقیت)?|ملاحظه|توجه|یادداشت\s+مدرس|روبریک|بازخورد)\s*[:：]\s*(.+)$/

function classifyLine(raw: string): SampleLine {
  const line = raw.trim()
  const bullet = line.match(BULLET)
  if (bullet) return { kind: "bullet", text: bullet[1].trim() }

  const step = line.match(NUMBERED)
  if (step) return { kind: "step", text: step[2].trim() }

  const note = line.match(NOTE_LABEL)
  if (note) return { kind: "note", label: note[1].trim(), text: note[2].trim() }

  return { kind: "text", text: line }
}

/** A first line is a heading when it is short and does not end a sentence. */
function looksLikeHeading(line: string) {
  const trimmed = line.trim()
  if (trimmed.length === 0 || trimmed.length > 70) return false
  if (/[.!؟?،؛:]$/.test(trimmed)) return false
  if (BULLET.test(trimmed) || NOTE_LABEL.test(trimmed)) return false
  return true
}

export function parseSample(output: string): ParsedSample {
  const lines = output.replace(/\r\n/g, "\n").split("\n")
  let note: string | null = null

  // The engine closes every output with «— … —». Take it out of the body.
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    const line = lines[index].trim()
    if (!line) continue
    if (line.startsWith("—")) note = line.replace(/^—\s*|\s*—$/g, "").trim()
    break
  }
  if (note) {
    const noteIndex = lines.findIndex((line) => line.trim().startsWith("—"))
    if (noteIndex >= 0) lines.splice(noteIndex)
  }

  const firstBlank = lines.findIndex((line) => line.trim() === "")
  const headerLines = (firstBlank === -1 ? lines : lines.slice(0, firstBlank))
    .map((line) => line.trim())
    .filter(Boolean)

  const meta = headerLines
    .map((line) => {
      const at = line.indexOf(":")
      if (at <= 0) return null
      return { label: line.slice(0, at).trim(), value: line.slice(at + 1).trim() }
    })
    .filter((entry): entry is { label: string; value: string } => entry !== null)

  const bodyText = (firstBlank === -1 ? [] : lines.slice(firstBlank + 1)).join("\n").trim()
  const rawBlocks = bodyText
    .split(/\n\s*\n/)
    .map((block) => block.split("\n").map((line) => line.trim()).filter(Boolean))
    .filter((block) => block.length > 0)

  let lead: string | null = null
  let blockStart = 0
  if (rawBlocks.length > 0 && rawBlocks[0].length === 1 && !NUMBERED.test(rawBlocks[0][0])) {
    lead = rawBlocks[0][0]
    blockStart = 1
  }

  const blocks: SampleBlock[] = rawBlocks.slice(blockStart).map((blockLines) => {
    const first = blockLines[0]
    const numbered = first.match(NUMBERED)
    if (numbered) {
      return {
        number: numbered[1],
        title: numbered[2].trim(),
        lines: blockLines.slice(1).map(classifyLine),
      }
    }
    if (blockLines.length > 1 && looksLikeHeading(first)) {
      return {
        title: first,
        lines: blockLines.slice(1).map(classifyLine),
      }
    }
    return {
      title: "",
      lines: blockLines.map(classifyLine),
    }
  })

  return { meta, lead, blocks, note }
}
