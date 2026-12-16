
export function buildSalesRanking(sales, limit = 3) {
  var totals = {}

  sales.forEach(sale => {
    if (!totals[sale.seller]) {
      totals[sale.seller] = 0
    }
    totals[sale.seller] += sale.amount
  });

  var ranking = Object.keys(totals).map(seller => {
    return {seller: seller, total: totals[seller]}
  })

  ranking.sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total
    return a.seller.localeCompare(b.seller)
  })

  return ranking.slice(0, limit)

}
