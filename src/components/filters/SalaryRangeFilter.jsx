import useStore from '../../store/useStore'
import { formatSalary } from '../../utils/formatters'

const SalaryRangeFilter = ({ min = 0, max = 200000, step = 5000 }) => {
  const { filters, updateFilter } = useStore()
  const [a, b] = filters.salaryRange || [min, max]

  return (
    <div className="space-y-2">
      <div className="text-sm text-gray-700">
        {formatSalary(a)} - {formatSalary(b)}
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={a}
        onChange={(e) => updateFilter('salaryRange', [Number(e.target.value), b])}
        className="w-full"
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={b}
        onChange={(e) => updateFilter('salaryRange', [a, Number(e.target.value)])}
        className="w-full"
      />
    </div>
  )
}
export default SalaryRangeFilter
