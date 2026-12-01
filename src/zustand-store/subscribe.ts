import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

interface SubscribeStore {
  name: string
  age: number
}

const useSubscribeStore = create<SubscribeStore>()(
  subscribeWithSelector(() => ({ name: '小白', age: 1 })),
)

export default useSubscribeStore
