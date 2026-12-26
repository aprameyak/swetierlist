import { group } from './group.js'
import { logo } from './logo.js'

const list = document.getElementById('list')
const category = document.getElementById('category')

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function company({ name }) {
  const item = element('li')
  item.title = name
  item.append(logo(name, name))
  return item
}

function render(data) {
  list.replaceChildren(
    ...group(data, category.value).map(({ tier, companies }) => {
      const row = element('section', '', 'row')
      const items = element('ul')
      items.append(...companies.map(company))
      row.append(element('h2', tier, `tier-${tier}`), items)
      return row
    }),
  )
}

try {
  const response = await fetch('data.json')
  if (!response.ok) throw new Error(response.status)
  const data = await response.json()
  const categories = [...new Set(data.companies.map((company) => company.category))].sort()
  category.append(...categories.map((name) => element('option', name)))
  category.addEventListener('change', () => render(data))
  render(data)
} catch {
  list.textContent = 'Could not load the list. Reload to try again.'
}
