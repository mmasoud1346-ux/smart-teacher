import { useEffect } from "react"

/**
 * Per-route document metadata.
 *
 * The site used to ship one static title for every route, so browser tabs,
 * history and shared links all read "Menvio | فضای هوشمند تدریس". Each page
 * now declares its own title and description; workspace pages are marked
 * `noindex` because they are a private preview.
 */
export type PageMeta = {
  title: string
  description?: string
  /** Public pages opt into indexing; the workspace defaults to private. */
  noindex?: boolean
}

export const SITE_TITLE = "Menvio"

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute("content", content)
}

export function applyPageMeta({
  title,
  description,
  noindex = true,
}: PageMeta) {
  if (typeof document === "undefined") return
  const fullTitle = title.includes(SITE_TITLE) ? title : `${title} | ${SITE_TITLE}`
  document.title = fullTitle
  upsertMeta("property", "og:title", fullTitle)
  if (description) {
    upsertMeta("name", "description", description)
    upsertMeta("property", "og:description", description)
  }
  upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow")
}

export function usePageMeta(meta: PageMeta) {
  const { title, description, noindex = true } = meta
  useEffect(() => {
    applyPageMeta({ title, description, noindex })
  }, [title, description, noindex])
}
