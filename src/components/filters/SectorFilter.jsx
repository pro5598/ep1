import { SECTORS } from '../../utils/constants'
import useStore from '../../store/useStore'

const SectorFilter = () => {
  const { filters, updateFilter } = useStore()
  return (
    <select
      value={filters.sector}
      onChange={(e) => updateFilter('sector', e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md"
    >
      {SECTORS.map((s) => (
        <option key={s} value={s}>{s === 'all' ? 'All Sectors' : s}</option>
      ))}
    </select>
  )
}
export default SectorFilter
