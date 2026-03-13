const GST = 0.18

/** Works in paise, so that sums never pick up floating point errors. */
export function settlement(amount, rate, count = 1) {
  const paise = Math.round(amount * 100)
  const fee = Math.round((paise * rate) / 100)
  const gst = Math.round(fee * GST)
  const net = paise - fee - gst
  return { fee: fee / 100, gst: gst / 100, net: net / 100, monthly: (net * count) / 100 }
}

/** The smallest payment that leaves at least this amount after the fee and the GST on it. */
export function chargeFor(wanted, rate) {
  const target = Math.round(wanted * 100)
  let paise = Math.max(target, Math.floor(target / (1 - (rate / 100) * (1 + GST))) - 5)
  while (Math.round(settlement(paise / 100, rate).net * 100) < target) paise++
  return paise / 100
}
