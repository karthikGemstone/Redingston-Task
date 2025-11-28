import { create } from 'zustand'

const useFilterStore = create((set) => ({
    showTimelineFilter: false,
    showAppliedFilter: false,
    appliedFilters: {},
    setShowTimelineFilter: (value) => set({ showTimelineFilter: value }),
    setShowAppliedFilter: (value) => set({ showAppliedFilter: value }),
    setAppliedFilters: (filters) => set({ appliedFilters: filters }),
}))

export default useFilterStore