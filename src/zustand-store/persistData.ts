import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface PersistDataStore {
  fishes: number
  addFish: () => void
}

// persist 中间件：每次 state 变化自动写入 sessionStorage（key: food-storage）
// 创建 store 时自动恢复。createJSONStorage 用于适配非 localStorage 的存储
const usePersistDataStore = create<PersistDataStore>()(
  persist(
    (set, get) => ({
      fishes: 0,
      addFish: () => set({ fishes: get().fishes + 1 }),
    }),
    {
      name: 'food-storage',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)

export default usePersistDataStore
