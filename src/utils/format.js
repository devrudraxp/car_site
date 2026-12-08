/**
 * Prices in the catalogue are stored in Lakh. Show Crore for very expensive
 * cars so a Rolls-Royce does not read as "₹ 320.00 Lakh".
 */
export function formatPrice(lakh) {
  const value = Number(lakh)
  if (!Number.isFinite(value)) return '—'
  if (value >= 100) {
    return `₹ ${(value / 100).toFixed(2)} Crore`
  }
  return `₹ ${value.toFixed(2)} Lakh`
}

export function formatNumber(value) {
  return Number(value || 0).toLocaleString('en-IN')
}

export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value.replace(' ', 'T'))
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
