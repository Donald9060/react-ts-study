import { beforeEach, describe, expect, it } from 'vitest'
import useBearStore from './bear'

beforeEach(() => {
  useBearStore.getState().removeAllBears()
})

describe('useBearStore', () => {
  it('初始 bears 为 0', () => {
    expect(useBearStore.getState().bears).toBe(0)
  })

  it('increasePopulation 每次 +1', () => {
    useBearStore.getState().increasePopulation()
    useBearStore.getState().increasePopulation()
    expect(useBearStore.getState().bears).toBe(2)
  })

  it('removeAllBears 清零', () => {
    useBearStore.getState().increasePopulation()
    useBearStore.getState().increasePopulation()
    useBearStore.getState().removeAllBears()
    expect(useBearStore.getState().bears).toBe(0)
  })
})
