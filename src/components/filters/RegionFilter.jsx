import { REGIONS } from '../../utils/constants'
import useStore from '../../store/useStore'

const RegionFilter = () => {
  const { filters, updateFilter } = useStore()
  return (
    <select
      value={filters.region}
      onChange={(e) => updateFilter('region', e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md"
    >
      {REGIONS.map((r) => (
        <option key={r} value={r}>{r === 'all' ? 'All Regions' : r}</option>
      ))}
    </select>
  )
}
export default RegionFilter
