const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const decimal = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 })
const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long', timeZone: 'UTC' })

export function formatCurrency(cents: number) {
  return currency.format(cents / 100)
}

/** 123456 → "1.234,56" */
export function formatAmount(cents: number) {
  return decimal.format(cents / 100)
}

/** Reads the digits as cents, so typing "1234" means 12,34. */
export function parseAmount(text: string) {
  return Number(text.replace(/\D/g, ''))
}

/** "2025-11-30" → "30/11/25" */
export function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year.slice(2)}`
}

/** "2025-11" → "Novembro / 2025" */
export function formatMonth(month: string) {
  const name = monthName.format(new Date(`${month}-01`))
  return `${name[0].toUpperCase()}${name.slice(1)} / ${month.slice(0, 4)}`
}

/** Month of the user's clock as YYYY-MM. */
export function getCurrentMonth(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function formatItemCount(count: number) {
  return `${count} ${count === 1 ? 'item' : 'itens'}`
}

/** Up to five page numbers around the current one. */
export function getVisiblePages(page: number, pageCount: number) {
  const length = Math.min(5, pageCount)
  const first = Math.max(1, Math.min(page - 2, pageCount - length + 1))
  return Array.from({ length }, (_, index) => first + index)
}
