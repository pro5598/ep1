import FilterPanel from '../components/filters/FilterPanel'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { jobsData, sectorStats, salaryTrends } from '../data/jobsData'
import { COLORS } from '../utils/constants'
import useStore from '../store/useStore'
import { formatSalary } from '../utils/formatters'

const DescriptiveAnalysis = () => {
  const { filters } = useStore()

  const filteredJobs = jobsData.filter(job => {
    if (filters.sector !== 'all' && job.sector !== filters.sector) return false
    if (filters.region !== 'all' && job.region !== filters.region) return false
    if (filters.education !== 'all' && job.education !== filters.education) return false
    if (filters.experienceLevel !== 'all' && job.experience !== filters.experienceLevel) return false
    return true
  })

  const demandDistribution = sectorStats.map(s => ({
    sector: s.sector,
    demand: s.demandLevel,
    jobs: s.jobCount
  }))

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Descriptive Analysis</h1>
      <p className="text-gray-600 mb-6">
        Comprehensive overview of current job market statistics in Nepal across sectors, regions, and salary ranges.
      </p>

      <FilterPanel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500">Filtered Jobs</h3>
          <p className="text-3xl font-bold mt-2">{filteredJobs.length}</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500">Avg Salary</h3>
          <p className="text-3xl font-bold mt-2">
            {formatSalary(Math.round(filteredJobs.reduce((sum, job) => sum + job.salary, 0) / filteredJobs.length || 0))}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-500">Avg Growth Rate</h3>
          <p className="text-3xl font-bold mt-2">
            {(filteredJobs.reduce((sum, job) => sum + job.growth, 0) / filteredJobs.length || 0).toFixed(1)}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Salary Distribution by Sector</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sectorStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sector" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip formatter={(value) => formatSalary(value)} />
              <Legend />
              <Bar dataKey="avgSalary" fill={COLORS.IT} name="Average Salary" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Salary Trends (2020-2025)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salaryTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip formatter={(value) => formatSalary(value)} />
              <Legend />
              <Line type="monotone" dataKey="IT" stroke={COLORS.IT} strokeWidth={2} />
              <Line type="monotone" dataKey="Engineering" stroke={COLORS.Engineering} strokeWidth={2} />
              <Line type="monotone" dataKey="Healthcare" stroke={COLORS.Healthcare} strokeWidth={2} />
              <Line type="monotone" dataKey="Banking" stroke={COLORS.Banking} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Sector Demand & Job Availability</h2>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={demandDistribution}>
            <PolarGrid />
            <PolarAngleAxis dataKey="sector" />
            <PolarRadiusAxis />
            <Radar name="Demand Level" dataKey="demand" stroke={COLORS.primary} fill={COLORS.primary} fillOpacity={0.6} />
            <Tooltip />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default DescriptiveAnalysis
