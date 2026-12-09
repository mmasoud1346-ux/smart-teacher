/**
 * Optional AI backend.
 *
 * The static site never holds a provider key. When the app is built with
 * `VITE_AI_ENDPOINT` (see server/README.md) tool pages can send a request to
 * the proxy in `server/index.mjs`; otherwise everything stays in local
 * template mode.
 *
 * Requests go through the shared API client, so timeouts, aborts and network
 * failures are handled the same way as every other backend call.
 */
import { ApiError, createApiClient, isAbortError } from "./lib/api"

const ENDPOINT = ((import.meta.env?.VITE_AI_ENDPOINT as string | undefined) ?? "").trim()

export const aiEnabled = ENDPOINT.length > 0

export type AiRequest = {
  task: string
  topic: string
  audience: string
  duration: string
  objective: string
}

export { isAbortError }

const NETWORK_SENTENCE =
  "ارتباط با سرویس هوش مصنوعی برقرار نشد؛ اتصال اینترنت را بررسی و دوباره تلاش کنید."
const NETWORK_FAILURE =
  /failed to fetch|networkerror|load failed|network request failed|fetch failed/i

const aiClient = createApiClient({
  baseUrl: "",
  networkMessage: NETWORK_SENTENCE,
  timeoutMs: 45000,
})

/**
 * Map any failure to one Persian sentence. Raw `fetch` errors are generic and
 * English, so they are replaced; messages that already carry Persian copy
 * from the proxy are passed through unchanged.
 */
export function aiErrorMessage(error: unknown): string {
  if (isAbortError(error)) return ""
  if (error instanceof ApiError) return error.message
  const message = error instanceof Error ? error.message.trim() : ""
  if (!message || NETWORK_FAILURE.test(message)) return NETWORK_SENTENCE
  return message
}

export async function generateWithAi(
  input: AiRequest,
  signal?: AbortSignal,
): Promise<string> {
  if (!ENDPOINT) {
    throw new ApiError("سرویس هوش مصنوعی تنظیم نشده است.", { code: "config" })
  }
  const payload = await aiClient.post<{ text?: unknown }>(ENDPOINT, input, {
    signal,
  })
  if (typeof payload.text !== "string" || !payload.text.trim()) {
    throw new ApiError("پاسخ خالی از سرویس هوش مصنوعی دریافت شد.", {
      code: "parse",
    })
  }
  return payload.text.trim()
}
