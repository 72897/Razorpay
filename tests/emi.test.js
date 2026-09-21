import assert from 'node:assert/strict'
import { test } from 'node:test'
import { emiPlan } from '../emi.js'

test('matches the usual EMI formula', () => {
  const plan = emiPlan(100000, 12, 12)
  assert.equal(plan.instalment, 8884.88)
  assert.equal(plan.rows.length, 12)
  assert.ok(Math.abs(plan.interest - 6618.55) < 0.1)
})

test('the plan always ends at zero', () => {
  for (const [amount, rate, months] of [[999.99, 15, 3], [50000, 13.5, 24], [1000, 0, 3]]) {
    const { rows, total, interest } = emiPlan(amount, rate, months)
    assert.equal(rows.at(-1).balance, 0)
    assert.ok(Math.abs(total - interest - amount) < 0.001)
  }
})

test('no interest means equal parts', () => {
  assert.deepEqual(emiPlan(1000, 0, 3).rows.map((row) => row.payment), [333.33, 333.33, 333.34])
})

test('refuses impossible input', () => {
  assert.equal(emiPlan(0, 12, 12), null)
  assert.equal(emiPlan(1000, 12, 0), null)
  assert.equal(emiPlan(1000, -1, 12), null)
})
