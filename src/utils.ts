/**
 * Shared client helpers.
 *
 * `uid` exists because `crypto.randomUUID` is only available in secure
 * contexts; inside an http preview or an in-app webview it is `undefined`.
 */
export function uid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * Normalize Persian/Arabic text for search: unify Arabic yeh/kaf with their
 * Persian forms, drop zero-width joiners and diacritics, collapse whitespace
 * and lower-case Latin characters.
 */
export function normalizeFa(value: string): string {
  return value
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ً-ْ]/g, "")
    .replace(/[‌‍﻿]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("fa")
}

export function matchesQuery(haystack: string, query: string): boolean {
  return normalizeFa(haystack).includes(normalizeFa(query))
}

/**
 * Build a filename that is valid on Windows, macOS and Linux: reserved
 * characters and control codes are removed, length is capped and an empty
 * title falls back to a stable default.
 */
export function safeFilename(title: string, fallback = "menvio"): string {
  const cleaned = title
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\.+/, "")
    .slice(0, 80)
    .trim()
  return cleaned || fallback
}

/**
 * Scroll to an element without touching `location.hash`. With hash-based
 * routing a plain `#anchor` link would replace `#/route` and the next reload
 * would land on the 404 page.
 */
export function scrollToId(id: string): boolean {
  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior: "smooth", block: "start" })
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
  target.focus({ preventScroll: true })
  return true
}
