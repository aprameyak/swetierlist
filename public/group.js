export function group({ tiers, companies }, query = '', category = '') {
  const needle = query.trim().toLowerCase()
  return tiers.map((tier) => ({
    tier,
    companies: companies.filter(
      (company) =>
        company.tier === tier &&
        (!category || company.category === category) &&
        company.name.toLowerCase().includes(needle),
    ),
  }))
}
