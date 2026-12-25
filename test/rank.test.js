import assert from 'node:assert/strict'
import test from 'node:test'
import { rank } from '../public/rank.js'

const companies = [{ name: 'Alpha', category: 'AI' }, { name: 'Beta', category: 'Trading' }]

test('numbers companies in list order', () => {
  assert.deepEqual(rank({ companies }).map((c) => [c.rank, c.name]), [[1, 'Alpha'], [2, 'Beta']])
})

test('keeps the overall rank when filtered', () => {
  assert.equal(rank({ companies }, 'bet')[0].rank, 2)
  assert.equal(rank({ companies }, '', 'Trading')[0].rank, 2)
})
