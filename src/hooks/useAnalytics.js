import { useMemo } from 'react'
import { jobsData } from '../data/jobsData'
import useStore from '../store/useStore'
import { average } from '../utils/calculations'

export const useAnalytics = () => {
  const { filters } = useStore()

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      if (filters.sector !== 'all' && job.sector !== filters.sector) return false
      if (filters.region !== 'all' && job.region !== filters.region) return false
      if (filters.education !== 'all' && job.education !== filters.education) return false
      if (filters.experienceLevel !== 'all' && job.experience !== filters.experienceLevel) return false

      const [minS, maxS] = filters.salaryRange || [0, 200000]
      if (job.salary < minS || job.salary > maxS) return false

      return true
    })
  }, [filters])

  const kpis = useMemo(() => {
    const salaries = filteredJobs.map((j) => j.salary)
    const growth = filteredJobs.map((j) => j.growth)
    return {
      count: filteredJobs.length,
      avgSalary: Math.round(average(salaries)),
      avgGrowth: Number(average(growth).toFixed(1)),
    }
  }, [filteredJobs])

  return { filteredJobs, kpis }
}
