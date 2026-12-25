import { group } from './group.js'

const list = document.getElementById('list')

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function render(data) {
  list.replaceChildren(
    ...group(data).map(({ tier, companies }) => {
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
  render(await response.json())
} catch {
  list.textContent = 'Could not load the list. Reload to try again.'
}
