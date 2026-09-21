/** Equal monthly instalments in paise. The last one is adjusted, so the loan ends at exactly zero. */
export function emiPlan(amount, yearlyRate, months) {
  if (!(amount > 0) || !(yearlyRate >= 0) || !Number.isInteger(months) || months < 1) return null
  const rate = yearlyRate / 1200
  let balance = Math.round(amount * 100)
  const instalment = Math.round(rate === 0 ? balance / months : (balance * rate) / (1 - (1 + rate) ** -months))
  const rows = []
  for (let month = 1; month <= months; month++) {
    const interest = Math.round(balance * rate)
    const payment = month === months ? balance + interest : instalment
    balance -= payment - interest
    rows.push({ month, payment: payment / 100, interest: interest / 100, balance: balance / 100 })
  }
  const paid = rows.reduce((sum, row) => sum + Math.round(row.payment * 100), 0)
  return { instalment: instalment / 100, total: paid / 100, interest: (paid - Math.round(amount * 100)) / 100, rows }
}
