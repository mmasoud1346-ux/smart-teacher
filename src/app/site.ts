/**
 * Where the site lives when an absolute URL has to be written: canonical
 * tags, structured data, breadcrumbs and the sitemap.
 *
 * The prerenderer sets `BASE_PATH` (and optionally `SITE_ORIGIN`) in the
 * environment before it imports the route table, so a build published under a
 * preview sub-path points at itself instead of the root site. Runtime pages
 * set relative metadata through `usePageMeta` and never need this module.
 */
const nodeBase = typeof process !== "undefined" ? process.env?.BASE_PATH : undefined
const nodeOrigin = typeof process !== "undefined" ? process.env?.SITE_ORIGIN : undefined

/** Always ends with a slash so `${siteUrl}${path}` is a valid URL. */
export const BASE_PATH = (nodeBase ?? "/smart-teacher/").replace(/\/?$/, "/")
export const SITE_ORIGIN = (nodeOrigin ?? "https://mmasoud1346-ux.github.io").replace(/\/$/, "")
export const siteUrl = `${SITE_ORIGIN}${BASE_PATH}`
