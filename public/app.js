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
  item.tabIndex = 0
  item.dataset.name = name
  item.append(logo(name, name))
  return item
}

const tip = element('div', '', 'tip')
tip.hidden = true
document.body.append(tip)

function showTip(event) {
  const item = event.target.closest('li[data-name]')
  tip.hidden = !item
  if (!item) return
  tip.textContent = item.dataset.name
  const box = item.getBoundingClientRect()
  const left = box.left + box.width / 2 - tip.offsetWidth / 2
  const max = document.documentElement.clientWidth - tip.offsetWidth - 8
  tip.style.left = `${Math.max(8, Math.min(left, max)) + window.scrollX}px`
  tip.style.top = `${box.top - tip.offsetHeight - 6 + window.scrollY}px`
}

list.addEventListener('pointerover', showTip)
list.addEventListener('focusin', showTip)
list.addEventListener('pointerleave', () => (tip.hidden = true))
list.addEventListener('focusout', () => (tip.hidden = true))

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
