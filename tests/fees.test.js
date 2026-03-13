import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chargeFor, settlement } from '../fees.js'

test('2% of 1000 costs 23.60 with GST', () => {
  assert.deepEqual(settlement(1000, 2, 10), { fee: 20, gst: 3.6, net: 976.4, monthly: 9764 })
})
test('no fee means the whole amount arrives', () => assert.equal(settlement(499.99, 0).net, 499.99))
test('parts always add up to the payment', () => {
  for (const amount of [0.01, 1.07, 333.33, 98765.43]) {
    const { fee, gst, net } = settlement(amount, 1.95)
    assert.equal(Math.round((fee + gst + net) * 100), Math.round(amount * 100))
  }
})

test('charging the suggested amount really leaves the wanted amount', () => {
  for (const rate of [0, 0.5, 2, 3, 10]) {
    for (const wanted of [1, 99.99, 1000, 123456.78]) {
      const charge = chargeFor(wanted, rate)
      assert.ok(settlement(charge, rate).net >= wanted, `${wanted} at ${rate}%`)
      if (charge > wanted) assert.ok(settlement(Math.round(charge * 100 - 1) / 100, rate).net < wanted)
    }
  }
})
