const currencyFmt = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
})

const currencyFmtCents = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})

const numberFmt = new Intl.NumberFormat('en-AU', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
})

export function currency (value) {
  return currencyFmt.format(value)
}

export function currencyWithCents (value) {
  return currencyFmtCents.format(value)
}

export function number (value) {
  return numberFmt.format(value)
}

export function percent (value, decimals = 1) {
  return value.toFixed(decimals) + '%'
}

// Chart.js datalabel formatter for currency
export function chartCurrency (value) {
  if (value === 0 || value == null) return ''
  return currencyFmt.format(value)
}
