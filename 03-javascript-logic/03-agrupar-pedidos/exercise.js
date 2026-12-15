
export function groupOrdersByStatus(orders) {
  var groups = {}

  orders.forEach(order => {
    if (!groups[order.status]) {
      groups[order.status] = {count: 0, total: 0}
    }

    groups[order.status].count += 1
    groups[order.status].total += order.total
  });

  return groups

}
