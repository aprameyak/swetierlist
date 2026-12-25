export function group({ tiers, companies }, query = '') {
  const needle = query.trim().toLowerCase()
  return tiers.map((tier) => ({
    tier,
    companies: companies.filter((company) => company.tier === tier && company.name.toLowerCase().includes(needle)),
  }))
}
