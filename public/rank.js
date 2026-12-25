export function rank({ companies }, query = '', category = '') {
  const needle = query.trim().toLowerCase()
  return companies
    .map((company, index) => ({ ...company, rank: index + 1 }))
    .filter(
      (company) =>
        (!category || company.category === category) && company.name.toLowerCase().includes(needle),
    )
}
