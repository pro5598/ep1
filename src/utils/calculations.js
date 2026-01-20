export const average = (arr) => {
  if (!arr?.length) return 0
  return arr.reduce((a, b) => a + b, 0) / arr.length
}

export const median = (arr) => {
  if (!arr?.length) return 0
  const s = [...arr].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

export const groupBy = (items, key) => {
  return items.reduce((acc, item) => {
    const k = item[key] ?? 'unknown'
    acc[k] = acc[k] || []
    acc[k].push(item)
    return acc
  }, {})
}

export const sumBy = (items, key) => items.reduce((sum, x) => sum + (Number(x[key]) || 0), 0)
