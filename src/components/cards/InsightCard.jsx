const InsightCard = ({ title, body }) => {
  return (
    <div className="card border-l-4 border-primary-600">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">{body}</p>
    </div>
  )
}
export default InsightCard
