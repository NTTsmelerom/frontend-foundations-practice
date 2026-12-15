
export function paginate(items, page, pageSize) {
  var safePage = page > 0 ? page : 1
  var safePageSize = pageSize > 0 ? pageSize : items.length

  var totalItems = items.length
  var totalPages = Math.ceil(totalItems / safePageSize)

  var start = (safePage - 1) * safePageSize
  var data = items.slice(start, start + safePageSize)

  var hasPrevious = safePage > 1
  var hasNext = safePage < totalPages

  return {data: data, totalPages: totalPages, hasPrevious: hasPrevious, hasNext: hasNext}

}
