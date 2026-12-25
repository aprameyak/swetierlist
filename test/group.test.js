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

test('filters by name, ignoring case and spaces', () => {
  const rows = group({ tiers: ['S'], companies: [{ name: 'Jane Street', tier: 'S' }, { name: 'IBM', tier: 'S' }] }, ' jane ')
  assert.deepEqual(rows[0].companies.map((c) => c.name), ['Jane Street'])
})

test('filters by category', () => {
  const companies = [{ name: 'a', tier: 'S', category: 'AI' }, { name: 'b', tier: 'S', category: 'Trading' }]
  assert.deepEqual(group({ tiers: ['S'], companies }, '', 'AI')[0].companies.map((c) => c.name), ['a'])
})
