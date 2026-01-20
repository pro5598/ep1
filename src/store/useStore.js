import { create } from 'zustand'

const useStore = create((set) => ({
  filters: {
    sector: 'all',
    region: 'all',
    salaryRange: [0, 200000],
    experienceLevel: 'all',
    education: 'all',
  },
  setFilters: (filters) => set({ filters }),
  updateFilter: (key, value) => 
    set((state) => ({ 
      filters: { ...state.filters, [key]: value } 
    })),
  resetFilters: () => 
    set({
      filters: {
        sector: 'all',
        region: 'all',
        salaryRange: [0, 200000],
        experienceLevel: 'all',
        education: 'all',
      },
    }),
}))

export default useStore
