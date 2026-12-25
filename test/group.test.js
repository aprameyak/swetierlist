import assert from 'node:assert/strict'
import test from 'node:test'
import { group } from '../public/group.js'

test('groups companies in tier order', () => {
  const rows = group({
    tiers: ['S', 'A'],
    companies: [{ name: 'b', tier: 'A' }, { name: 'a', tier: 'S' }],
  })
  assert.deepEqual(rows.map((row) => row.companies.map((c) => c.name)), [['a'], ['b']])
})
