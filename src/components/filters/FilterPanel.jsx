import useStore from '../../store/useStore'
import { SECTORS, REGIONS, EDUCATION_LEVELS, EXPERIENCE_LEVELS } from '../../utils/constants'
import { RotateCcw } from 'lucide-react'

const FilterPanel = () => {
  const { filters, updateFilter, resetFilters } = useStore()

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button onClick={resetFilters} className="flex items-center text-sm text-primary-600 hover:text-primary-700">
          <RotateCcw className="h-4 w-4 mr-1" />
          Reset
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sector</label>
          <select
            value={filters.sector}
            onChange={(e) => updateFilter('sector', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {SECTORS.map((sector) => (
              <option key={sector} value={sector}>
                {sector === 'all' ? 'All Sectors' : sector}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Region</label>
          <select
            value={filters.region}
            onChange={(e) => updateFilter('region', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {REGIONS.map((region) => (
              <option key={region} value={region}>
                {region === 'all' ? 'All Regions' : region}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
          <select
            value={filters.education}
            onChange={(e) => updateFilter('education', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {EDUCATION_LEVELS.map((edu) => (
              <option key={edu} value={edu}>
                {edu === 'all' ? 'All Levels' : edu}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
          <select
            value={filters.experienceLevel}
            onChange={(e) => updateFilter('experienceLevel', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {EXPERIENCE_LEVELS.map((exp) => (
              <option key={exp} value={exp}>
                {exp === 'all' ? 'All Levels' : exp}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
