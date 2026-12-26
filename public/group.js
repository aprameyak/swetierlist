export function group({ tiers, companies }, category = '') {
  return tiers.map((tier) => ({
    tier,
    companies: companies.filter(
      (company) =>
        company.tier === tier &&
        (!category || company.category === category),
    ),
  }))
}
