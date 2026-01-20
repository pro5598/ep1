import { useState } from 'react'
import FilterPanel from '../components/filters/FilterPanel'
import { jobsData } from '../data/jobsData'
import useStore from '../store/useStore'
import { formatSalary } from '../utils/formatters'
import { Search, Download } from 'lucide-react'

const DataExplorer = () => {
  const { filters } = useStore()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredJobs = jobsData.filter(job => {
    if (filters.sector !== 'all' && job.sector !== filters.sector) return false
    if (filters.region !== 'all' && job.region !== filters.region) return false
    if (filters.education !== 'all' && job.education !== filters.education) return false
    if (filters.experienceLevel !== 'all' && job.experience !== filters.experienceLevel) return false
    if (searchTerm && !job.title.toLowerCase().includes(searchTerm.toLowerCase())) return false
    return true
  })

  const exportToCSV = () => {
    const headers = ['Title', 'Sector', 'Region', 'Salary (NPR)', 'Demand', 'Growth %', 'Education', 'Experience']
    const rows = filteredJobs.map(job => [
      job.title,
      job.sector,
      job.region,
      job.salary,
      job.demand,
      job.growth,
      job.education,
      job.experience
    ])
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'nepal-jobs-data.csv'
    a.click()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Data Explorer</h1>
      <p className="text-gray-600 mb-6">
        Interactive exploration of all job data in Nepal - filter, search, and export data according to your needs.
      </p>

      <FilterPanel />

      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by job title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <button onClick={exportToCSV} className="btn-primary flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-4">
          Showing {filteredJobs.length} of {jobsData.length} jobs
        </p>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Job Title</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sector</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Region</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Salary</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Demand</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Growth</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Education</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Experience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredJobs.map(job => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{job.title}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{job.sector}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{job.region}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{formatSalary(job.salary)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      job.demand === 'Very High' ? 'bg-green-100 text-green-800' :
                      job.demand === 'High' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {job.demand}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{job.growth}%</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{job.education}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{job.experience}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DataExplorer
