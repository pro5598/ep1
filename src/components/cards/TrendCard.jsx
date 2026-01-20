const TrendCard = ({ title, subtitle, value }) => {
  return (
    <div className="card">
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      <p className="text-2xl font-bold mt-3">{value}</p>
    </div>
  )
}
export default TrendCard
