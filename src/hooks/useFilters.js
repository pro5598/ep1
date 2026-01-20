import { useMemo } from 'react'
import useStore from '../store/useStore'

export const useFilters = () => {
  const { filters, updateFilter, resetFilters, setFilters } = useStore()

  const hasActiveFilters = useMemo(() => {
    return (
      filters.sector !== 'all' ||
      filters.region !== 'all' ||
      filters.education !== 'all' ||
      filters.experienceLevel !== 'all' ||
      (filters.salaryRange?.[0] ?? 0) !== 0 ||
      (filters.salaryRange?.[1] ?? 200000) !== 200000
    )
  }, [filters])

  return { filters, updateFilter, resetFilters, setFilters, hasActiveFilters }
}
