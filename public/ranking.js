import { logo } from './logo.js'
import { rank } from './rank.js'

const list = document.getElementById('list')
const search = document.getElementById('search')
const category = document.getElementById('category')

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function render(data) {
  list.replaceChildren(
    ...rank(data, search.value, category.value).map((company) => {
      const item = element('li')
      item.append(
        element('span', String(company.rank), 'rank'),
        logo(company.name),
        element('span', company.name),
        element('span', company.tier, `badge tier-${company.tier}`),
      )
      return item
    }),
  )
}

try {
  const response = await fetch('data.json')
  if (!response.ok) throw new Error(response.status)
  const data = await response.json()
  const categories = [...new Set(data.companies.map((company) => company.category))].sort()
  category.append(...categories.map((name) => element('option', name)))
  search.addEventListener('input', () => render(data))
  category.addEventListener('change', () => render(data))
  render(data)
} catch {
  list.textContent = 'Could not load the ranking. Reload to try again.'
}
