import { beforeEach, describe, expect, it } from 'vitest'
import usePersistDataStore from './persistData'

beforeEach(() => {
  sessionStorage.clear()
  usePersistDataStore.setState({ fishes: 0 })
})

describe('usePersistDataStore', () => {
  it('初始 fishes 为 0', () => {
    expect(usePersistDataStore.getState().fishes).toBe(0)
  })

  it('addFish 累加并持久化到 sessionStorage', () => {
    usePersistDataStore.getState().addFish()
    usePersistDataStore.getState().addFish()
    expect(usePersistDataStore.getState().fishes).toBe(2)
    const stored = JSON.parse(sessionStorage.getItem('food-storage') ?? '{}')
    expect(stored.state.fishes).toBe(2)
  })
})
