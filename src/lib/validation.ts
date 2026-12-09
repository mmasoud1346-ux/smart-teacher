/**
 * Form validation shared by every form in the product.
 *
 * Rules return a Persian sentence or an empty string. Forms render these
 * inline instead of relying on the browser's native `required` bubbles, which
 * appear in the operating system language and cannot be styled.
 */
export type FieldErrors = Record<string, string>

export const MAX_TEXT = 500

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateTopic(value: string): string {
  const text = value.trim()
  if (!text) return "موضوع آموزشی را وارد کنید."
  if (text.length < 3) return "موضوع باید حداقل ۳ نویسه باشد."
  if (value.length > MAX_TEXT) return "موضوع حداکثر ۵۰۰ نویسه می‌تواند باشد."
  return ""
}

export function validateObjective(value: string): string {
  if (value.length > MAX_TEXT) {
    return "هدف یادگیری حداکثر ۵۰۰ نویسه می‌تواند باشد."
  }
  return ""
}

export function validateName(value: string): string {
  const text = value.trim()
  if (!text) return "نام و نام خانوادگی را وارد کنید."
  if (text.length < 2) return "نام باید حداقل ۲ نویسه باشد."
  return ""
}

export function validateEmail(value: string): string {
  const text = value.trim()
  if (!text) return "ایمیل را وارد کنید."
  if (!EMAIL.test(text)) return "ایمیل معتبر نیست؛ نمونه: name@example.com"
  return ""
}

export function validatePassword(value: string): string {
  if (!value) return "رمز عبور را وارد کنید."
  if (value.length < 8) return "رمز عبور باید حداقل ۸ نویسه باشد."
  return ""
}

/** Keep only the fields that actually failed, so `{}` means "valid". */
export function collectErrors(checks: FieldErrors): FieldErrors {
  return Object.fromEntries(
    Object.entries(checks).filter(([, message]) => Boolean(message)),
  )
}

export const hasErrors = (errors: FieldErrors) =>
  Object.values(errors).some(Boolean)
