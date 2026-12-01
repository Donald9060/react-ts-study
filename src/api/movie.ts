export interface Movie {
  tvId: number
  name: string
}

export const MOVIE_LIST: Movie[] = [
  { tvId: 1, name: '流浪地球' },
  { tvId: 2, name: '疯狂动物城' },
  { tvId: 3, name: '星际穿越' },
  { tvId: 4, name: '长安三万里' },
  { tvId: 5, name: '千与千寻' },
]

const MOCK_DELAY = 400

/**
 * 模拟网络延迟，支持通过 AbortSignal 取消
 * - 发起时已 abort：立即拒绝，不启动定时器
 * - 等待期间 abort：清掉定时器并拒绝，避免请求「取消后仍完成」
 */
function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('请求已取消', 'AbortError'))
      return
    }

    const onAbort = () => {
      clearTimeout(timer)
      reject(new DOMException('请求已取消', 'AbortError'))
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

export async function fetchMovies(signal?: AbortSignal): Promise<Movie[]> {
  await delay(MOCK_DELAY, signal)
  // delay 结束与 abort 存在微小竞态（恰好卡在 resolve 之后），这里再确认一次
  if (signal?.aborted) throw new DOMException('请求已取消', 'AbortError')
  // 返回副本：调用方修改结果不会污染源数据 MOVIE_LIST
  return MOVIE_LIST.map((movie) => ({ ...movie }))
}
