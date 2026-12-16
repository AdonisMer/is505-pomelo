import assert from 'node:assert/strict'
import { test } from 'node:test'
import { budgetPercent } from './budget.js'

test('Las sesiones actualizan el porcentaje de horas usadas, incluso por encima del presupuesto', () => {
  assert.equal(budgetPercent(0, 10), 0)
  assert.equal(budgetPercent(120, 10), 20)
  assert.equal(budgetPercent(15, 0.5), 50)
  assert.equal(budgetPercent(600, 10), 100)
  assert.equal(budgetPercent(660, 10), 110)
})
