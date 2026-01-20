const Loading = ({ label = 'Loading...' }) => {
  return (
    <div className="card">
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  )
}
export default Loading
