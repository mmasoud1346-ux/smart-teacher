import { safeFilename } from "../utils"

/**
 * Save a UTF-8 text file from a Blob URL.
 *
 * The BOM keeps Persian text readable in editors that still default to a
 * legacy codepage. The object URL is revoked after the download starts so a
 * long session does not leak blobs.
 */
export function downloadText(title: string, text: string) {
  const url = URL.createObjectURL(
    new Blob(["﻿" + text], { type: "text/plain;charset=utf-8" }),
  )
  const a = document.createElement("a")
  a.href = url
  a.download = `${safeFilename(title)}.txt`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
