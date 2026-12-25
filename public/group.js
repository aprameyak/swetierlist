export function group({ tiers, companies }) {
  return tiers.map((tier) => ({
    tier,
    companies: companies.filter((company) => company.tier === tier),
  }))
}
