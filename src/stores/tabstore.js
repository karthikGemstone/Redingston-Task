import { create } from 'zustand'

const useTabStore = create((set) => ({
    tabName: "Summary View",
    setTabName: (name) => set({ tabName: name }),
}))

export default useTabStore