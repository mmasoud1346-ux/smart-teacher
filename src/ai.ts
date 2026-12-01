/**
 * Optional AI backend.
 *
 * The static site never holds a provider key. When the app is built with
 * `VITE_AI_ENDPOINT` (see server/README.md) tool pages can send a request to
 * the proxy in `server/index.mjs`; otherwise everything stays in local
 * template mode.
 */
const ENDPOINT = ((import.meta.env?.VITE_AI_ENDPOINT as string | undefined) ?? "").trim()

export const aiEnabled = ENDPOINT.length > 0

export type AiRequest = {
  task: string
  topic: string
  audience: string
  duration: string
  objective: string
}

export async function generateWithAi(input: AiRequest, signal?: AbortSignal): Promise<string> {
  if (!ENDPOINT) throw new Error("سرویس هوش مصنوعی تنظیم نشده است.")
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal,
  })
  let payload: { text?: unknown; message?: unknown } = {}
  try {
    payload = await response.json()
  } catch {
    /* non-JSON response from a proxy or gateway */
  }
  if (!response.ok) {
    throw new Error(
      typeof payload.message === "string"
        ? payload.message
        : "ارتباط با سرویس هوش مصنوعی برقرار نشد؛ دوباره تلاش کنید.",
    )
  }
  if (typeof payload.text !== "string" || !payload.text.trim()) {
    throw new Error("پاسخ خالی از سرویس هوش مصنوعی دریافت شد.")
  }
  return payload.text.trim()
}
