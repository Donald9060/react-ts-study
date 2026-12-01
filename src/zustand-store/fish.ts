import { create } from 'zustand'
import { fetchMovies } from '../api/movie'
import type { Movie } from '../api/movie'

interface FishStore {
  fishies: Movie[]
  loading: boolean
  error: string | null
  fetchFishies: () => Promise<void>
}

// 模块级控制器 + 递增序号：实现「只有最后一次请求的结果能写入 state」
// 连续调用 fetchFishies 时，旧请求被 abort；即使旧请求仍返回数据
// 也会因 id 落后于最新 requestId 而被丢弃，防止旧结果覆盖新结果
let controller: AbortController | null = null
let requestId = 0

const useFishStore = create<FishStore>((set) => ({
  fishies: [],
  loading: false,
  error: null,
  fetchFishies: async () => {
    const id = ++requestId
    // 中断上一次未完成的请求
    controller?.abort()
    controller = new AbortController()
    const { signal } = controller

    set({ loading: true, error: null })
    try {
      const list = await fetchMovies(signal)
      // 竞态保护：只有最新一次请求才允许写入结果
      if (id === requestId) set({ fishies: list })
    } catch (error) {
      // 被新请求 abort 掉的旧请求静默忽略，不当作真实错误上报
      if (id !== requestId || signal.aborted) return
      set({ error: error instanceof Error ? error.message : String(error) })
    } finally {
      // loading 归最新请求管理：旧请求结束时不能错误地结束新请求的 loading
      if (id === requestId) set({ loading: false })
    }
  },
}))

export default useFishStore
