/**
 * Resolve a public asset against the Vite base path so the same build works on
 * a root domain and on a GitHub Pages subpath such as /smart-teacher/.
 *
 * `import.meta.env` only exists inside the Vite build; the prerender step runs
 * in plain Node, where the base is passed through BASE_PATH. Without that
 * fallback the static HTML would point at `/images/...` and break every image
 * on the subpath until the client bundle re-rendered.
 */
export function assetUrl(
  path: string,
  base: string = import.meta.env?.BASE_URL ?? process.env.BASE_PATH ?? '/',
): string {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
