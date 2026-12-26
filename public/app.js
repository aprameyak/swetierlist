import { group } from './group.js'
import { slug } from './slug.js'

const list = document.getElementById('list')
const search = document.getElementById('search')
const category = document.getElementById('category')

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function logo(name) {
  const image = element('img', '', 'logo')
  image.alt = ''
  image.width = 20
  image.height = 20
  image.loading = 'lazy'
  image.onerror = () => image.replaceWith(element('span', name[0], 'logo'))
  image.src = `logos/${slug(name)}.png`
  return image
}

function company({ name }) {
  const item = element('li')
  item.append(logo(name), element('span', name))
  return item
}

function render(data) {
  list.replaceChildren(
    ...group(data, search.value, category.value).map(({ tier, companies }) => {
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
  search.addEventListener('input', () => render(data))
  category.addEventListener('change', () => render(data))
  render(data)
} catch {
  list.textContent = 'Could not load the list. Reload to try again.'
}
