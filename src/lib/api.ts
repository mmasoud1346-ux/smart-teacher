import { getSessionToken } from "./session"

/**
 * One request pipeline for every backend call.
 *
 * The UI must never show a raw `TypeError: Failed to fetch`, a status code or
 * an English gateway message. This module turns every failure into an
 * `ApiError` with a Persian sentence and a machine-readable `code`, so pages
 * only decide where to show the message.
 */
export type ApiErrorCode = "network" | "timeout" | "http" | "parse" | "config"

export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly status?: number

  constructor(
    message: string,
    options: { code: ApiErrorCode; status?: number },
  ) {
    super(message)
    this.name = "ApiError"
    this.code = options.code
    this.status = options.status
  }
}

export function isAbortError(error: unknown): boolean {
  return (
    (typeof DOMException !== "undefined" &&
      error instanceof DOMException &&
      error.name === "AbortError") ||
    (typeof error === "object" &&
      error !== null &&
      (error as { name?: string }).name === "AbortError")
  )
}

export type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: unknown
  signal?: AbortSignal
  headers?: Record<string, string>
  timeoutMs?: number
}

export type ApiClient = {
  request<T>(path: string, options?: RequestOptions): Promise<T>
  get<T>(path: string, options?: Omit<RequestOptions, "method" | "body">): Promise<T>
  post<T>(
    path: string,
    body: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ): Promise<T>
}

export type ApiClientOptions = {
  /** Empty string means absolute URLs are passed to `request` instead. */
  baseUrl: string
  getToken?: () => string | null
  timeoutMs?: number
  networkMessage?: string
}

const DEFAULT_NETWORK_MESSAGE =
  "ارتباط با سرور برقرار نشد؛ اتصال اینترنت را بررسی و دوباره تلاش کنید."
const TIMEOUT_MESSAGE = "پاسخ سرور دیر رسید؛ دوباره تلاش کنید."
const PARSE_MESSAGE = "پاسخ سرور قابل خواندن نبود؛ دوباره تلاش کنید."

function statusMessage(status: number): string {
  if (status === 401) return "نشست شما منقضی شده است؛ دوباره وارد شوید."
  if (status === 403) return "دسترسی به این بخش برای حساب شما مجاز نیست."
  if (status === 404) return "مورد درخواستی پیدا نشد."
  if (status === 409) return "این مورد از قبل وجود دارد؛ صفحه را تازه کنید."
  if (status === 429) return "درخواست‌ها بیش از حد مجاز است؛ کمی بعد دوباره تلاش کنید."
  if (status >= 500) return "سرور موقتاً پاسخ نمی‌دهد؛ کمی بعد دوباره تلاش کنید."
  return "درخواست انجام نشد؛ دوباره تلاش کنید."
}

async function readJson(response: Response): Promise<Record<string, unknown> | null> {
  try {
    const value: unknown = await response.json()
    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null
  } catch {
    return null
  }
}

export function createApiClient({
  baseUrl,
  getToken = getSessionToken,
  timeoutMs = 20000,
  networkMessage = DEFAULT_NETWORK_MESSAGE,
}: ApiClientOptions): ApiClient {
  const root = baseUrl.replace(/\/+$/, "")

  async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const absolute = /^https?:\/\//i.test(path)
    if (!absolute && !root) {
      throw new ApiError("آدرس سرور تنظیم نشده است.", { code: "config" })
    }
    const url = absolute ? path : `${root}${path.startsWith("/") ? path : `/${path}`}`

    // A single controller combines the caller's signal with our timeout so a
    // stuck gateway cannot leave the form spinning forever.
    const controller = new AbortController()
    let timedOut = false
    const limit = options.timeoutMs ?? timeoutMs
    const timer =
      limit > 0
        ? setTimeout(() => {
            timedOut = true
            controller.abort()
          }, limit)
        : undefined
    const external = options.signal
    const forwardAbort = () => controller.abort()
    if (external) {
      if (external.aborted) controller.abort()
      else external.addEventListener("abort", forwardAbort, { once: true })
    }

    const headers: Record<string, string> = {
      Accept: "application/json",
      ...options.headers,
    }
    if (options.body !== undefined) headers["Content-Type"] = "application/json"
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`

    try {
      let response: Response
      try {
        response = await fetch(url, {
          method: options.method ?? "GET",
          headers,
          body: options.body === undefined ? undefined : JSON.stringify(options.body),
          signal: controller.signal,
        })
      } catch (error) {
        if (timedOut) throw new ApiError(TIMEOUT_MESSAGE, { code: "timeout" })
        if (isAbortError(error)) throw error
        throw new ApiError(networkMessage, { code: "network" })
      }

      if (!response.ok) {
        const payload = await readJson(response)
        const serverMessage =
          typeof payload?.message === "string" && payload.message.trim()
            ? payload.message.trim()
            : ""
        throw new ApiError(serverMessage || statusMessage(response.status), {
          code: "http",
          status: response.status,
        })
      }

      if (response.status === 204) return undefined as T
      const payload = await readJson(response)
      if (!payload) throw new ApiError(PARSE_MESSAGE, { code: "parse", status: response.status })
      return payload as T
    } finally {
      if (timer !== undefined) clearTimeout(timer)
      external?.removeEventListener("abort", forwardAbort)
    }
  }

  return {
    request,
    get: (path, options) => request(path, { ...options, method: "GET" }),
    post: (path, body, options) =>
      request(path, { ...options, method: "POST", body }),
  }
}

/**
 * Create the client where the backend lives, e.g.
 *
 *   export const api = createApiClient({
 *     baseUrl: import.meta.env.VITE_API_BASE_URL ?? "",
 *   })
 *
 * It is not instantiated here so the module stays usable from tests and from
 * the AI proxy (which passes an absolute endpoint instead of a base URL).
 */
