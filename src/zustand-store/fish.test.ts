import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchMovies } from '../api/movie'
import useFishStore from './fish'

vi.mock('../api/movie', () => ({ fetchMovies: vi.fn() }))

const mockedFetchMovies = vi.mocked(fetchMovies)

beforeEach(() => {
  mockedFetchMovies.mockReset()
  useFishStore.setState({ fishies: [], loading: false, error: null })
})

describe('useFishStore', () => {
  it('初始状态：空列表、非加载中、无错误', () => {
    const { fishies, loading, error } = useFishStore.getState()
    expect(fishies).toEqual([])
    expect(loading).toBe(false)
    expect(error).toBeNull()
  })

  it('fetchFishies 成功后写入列表并结束 loading', async () => {
    mockedFetchMovies.mockResolvedValue([{ tvId: 1, name: '流浪地球' }])
    await useFishStore.getState().fetchFishies()
    const { fishies, loading, error } = useFishStore.getState()
    expect(fishies).toEqual([{ tvId: 1, name: '流浪地球' }])
    expect(loading).toBe(false)
    expect(error).toBeNull()
  })

  it('fetchFishies 失败时记录错误信息', async () => {
    mockedFetchMovies.mockRejectedValue(new Error('请求失败'))
    await useFishStore.getState().fetchFishies()
    const { fishies, loading, error } = useFishStore.getState()
    expect(error).toBe('请求失败')
    expect(loading).toBe(false)
    expect(fishies).toEqual([])
  })
})
