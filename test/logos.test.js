import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { slug } from '../public/slug.js'

const { companies } = JSON.parse(readFileSync(new URL('../public/data.json', import.meta.url)))

test('slug drops accents and punctuation', () => {
  assert.equal(slug('Société Générale'), 'societe-generale')
  assert.equal(slug('RTX (Raytheon)'), 'rtx-raytheon')
})

test('every logo file belongs to a company', () => {
  const names = new Set(companies.map((company) => `${slug(company.name)}.png`))
  for (const file of readdirSync(new URL('../public/logos', import.meta.url))) {
    assert.ok(names.has(file), file)
  }
})
