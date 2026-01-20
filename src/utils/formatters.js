export const formatSalary = (salary) => {
  return `NPR ${salary.toLocaleString('en-NP')}`
}

export const formatPercentage = (value) => {
  return `${value.toFixed(1)}%`
}

export const formatNumber = (num) => {
  return num.toLocaleString('en-NP')
}

export const getDemandLabel = (level) => {
  if (level >= 9) return 'Very High'
  if (level >= 7) return 'High'
  if (level >= 5) return 'Medium'
  return 'Low'
}
