/**
 * Persian-facing formatting helpers.
 *
 * `Intl.NumberFormat` is created once: building it per call was repeated work
 * on every render of every list.
 */
const persianNumbers = new Intl.NumberFormat("fa-IR")

export const fa = (value: number) => persianNumbers.format(value)

export const todayFa = () => new Date().toLocaleDateString("fa-IR")
