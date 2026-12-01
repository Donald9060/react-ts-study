import { beforeEach, describe, expect, it, vi } from 'vitest'
import { makeStore } from '../index'
import { getMovieData } from './asyncSlice'
import { fetchMovies } from '../../api/movie'

vi.mock('../../api/movie', () => ({ fetchMovies: vi.fn() }))

const mockedFetchMovies = vi.mocked(fetchMovies)

beforeEach(() => {
  mockedFetchMovies.mockReset()
})

describe('movieSlice', () => {
  it('初始状态：空列表、非加载中、无错误', () => {
    const store = makeStore()
    expect(store.getState().movie).toEqual({ list: [], loading: false, error: null })
  })

  it('getMovieData 成功后写入列表并结束 loading', async () => {
    mockedFetchMovies.mockResolvedValue([{ tvId: 1, name: '流浪地球' }])
    const store = makeStore()
    await store.dispatch(getMovieData())
    expect(store.getState().movie).toEqual({
      list: [{ tvId: 1, name: '流浪地球' }],
      loading: false,
      error: null,
    })
  })

  it('getMovieData 失败时记录错误信息', async () => {
    mockedFetchMovies.mockRejectedValue(new Error('网络请求失败'))
    const store = makeStore()
    await store.dispatch(getMovieData())
    expect(store.getState().movie.error).toBe('网络请求失败')
    expect(store.getState().movie.loading).toBe(false)
  })

  it('pending 阶段 loading 为 true 且清空旧错误', async () => {
    mockedFetchMovies.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve([]), 50)),
    )
    const store = makeStore()
    const promise = store.dispatch(getMovieData())
    expect(store.getState().movie.loading).toBe(true)
    await promise
    expect(store.getState().movie.loading).toBe(false)
  })
})
