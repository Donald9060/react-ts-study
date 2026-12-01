import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchMovies, MOVIE_LIST } from './movie'

afterEach(() => {
  vi.useRealTimers()
})

describe('fetchMovies', () => {
  it('延迟 400ms 后返回全部电影', async () => {
    vi.useFakeTimers()
    const promise = fetchMovies()
    vi.advanceTimersByTime(400)
    const movies = await promise
    expect(movies).toHaveLength(MOVIE_LIST.length)
    expect(movies.map((m) => m.name)).toEqual([
      '流浪地球',
      '疯狂动物城',
      '星际穿越',
      '长安三万里',
      '千与千寻',
    ])
  })

  it('返回的是副本，修改结果不影响源数据', async () => {
    vi.useFakeTimers()
    const promise = fetchMovies()
    vi.advanceTimersByTime(400)
    const movies = await promise
    expect(movies[0]).not.toBe(MOVIE_LIST[0])
    movies[0].name = '被篡改'
    expect(MOVIE_LIST[0].name).toBe('流浪地球')
  })

  it('请求前已 abort 则立即抛出 AbortError', async () => {
    vi.useFakeTimers()
    const controller = new AbortController()
    controller.abort()
    await expect(fetchMovies(controller.signal)).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('延迟期间 abort 也会取消请求', async () => {
    vi.useFakeTimers()
    const controller = new AbortController()
    const promise = fetchMovies(controller.signal)
    controller.abort()
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' })
    // 中止后定时器已清理，这里推进时间确认不会 resolve
    vi.advanceTimersByTime(1000)
  })
})
