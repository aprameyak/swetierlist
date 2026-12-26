import { slug } from './slug.js'

export function logo(name, alt = '') {
  const image = document.createElement('img')
  image.className = 'logo'
  image.alt = alt
  image.width = 20
  image.height = 20
  image.loading = 'lazy'
  image.onerror = () => {
    const initial = document.createElement('span')
    initial.className = alt ? 'logo logo-name' : 'logo'
    initial.textContent = alt || name[0]
    image.replaceWith(initial)
  }
  image.src = `logos/${slug(name)}.png`
  return image
}
