const GST = 0.18

/** Works in paise, so that sums never pick up floating point errors. */
export function settlement(amount, rate, count = 1) {
  const paise = Math.round(amount * 100)
  const fee = Math.round((paise * rate) / 100)
  const gst = Math.round(fee * GST)
  const net = paise - fee - gst
  return { fee: fee / 100, gst: gst / 100, net: net / 100, monthly: (net * count) / 100 }
}
