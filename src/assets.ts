/**
 * Resolve a public asset against the Vite base path so the same build works on
 * a root domain and on a GitHub Pages subpath such as /smart-teacher/.
 */
export function assetUrl(path: string, base: string = import.meta.env?.BASE_URL ?? '/'): string {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
