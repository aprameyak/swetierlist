import { group } from './group.js'

const list = document.getElementById('list')
const search = document.getElementById('search')

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function render(data) {
  list.replaceChildren(
    ...group(data, search.value).map(({ tier, companies }) => {
      const row = element('section', '', 'row')
      const items = element('ul')
      items.append(...companies.map((company) => element('li', company.name)))
      row.append(element('h2', tier, `tier-${tier}`), items)
      return row
    }),
  )
}

try {
  const response = await fetch('data.json')
  if (!response.ok) throw new Error(response.status)
  const data = await response.json()
  search.addEventListener('input', () => render(data))
  render(data)
} catch {
  list.textContent = 'Could not load the list. Reload to try again.'
}
