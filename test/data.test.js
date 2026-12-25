import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const { tiers, companies } = JSON.parse(readFileSync(new URL('../public/data.json', import.meta.url)))

test('every company has a name, category and known tier', () => {
  for (const company of companies) {
    assert.ok(company.name)
    assert.ok(company.category)
    assert.ok(tiers.includes(company.tier), company.name)
  }
})

test('company names are unique', () => {
  const names = companies.map((company) => company.name.toLowerCase())
  assert.equal(new Set(names).size, names.length)
})
