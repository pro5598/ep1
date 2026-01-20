const Tooltip = ({ text }) => {
  if (!text) return null
  return (
    <span className="ml-2 text-xs text-gray-500" title={text}>
      (i)
    </span>
  )
}
export default Tooltip
