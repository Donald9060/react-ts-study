import { useState, useEffect, useCallback, useRef } from 'react'

interface User {
  id: number
  name: string
  city: string
}

// 模拟接口：1 秒后随机成功 / 失败，并支持 AbortSignal 取消（用于卸载或重复请求时中断）
function fetchRandomUser(signal: AbortSignal) {
  return new Promise<User>((resolve, reject) => {
    const timer = setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve({ id: 1, name: '小红', city: '杭州' })
      } else {
        reject(new Error('网络请求失败，请重试'))
      }
    }, 1000)

    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new Error('请求已取消'))
      },
      { once: true },
    )
  })
}

// 把「发起请求 + 按结果回写」抽成通用流程：成功 / 失败 / 收尾各走一个回调
// 每个回调前都检查 signal.aborted，保证已取消的请求不会污染 state
function trackRequest(
  controller: AbortController,
  onUser: (user: User) => void,
  onError: (error: Error) => void,
  onSettled: () => void,
) {
  fetchRandomUser(controller.signal)
    .then((user) => {
      if (!controller.signal.aborted) onUser(user)
    })
    .catch((error: unknown) => {
      if (!controller.signal.aborted) {
        onError(error instanceof Error ? error : new Error(String(error)))
      }
    })
    .finally(() => {
      if (!controller.signal.aborted) onSettled()
    })
}

export default function DataFetching() {
  const [data, setData] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  // 每次发起新请求前先 abort 上一个，保证界面只响应最后一次请求
  const createController = useCallback(() => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    return controller
  }, [])

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    setData(null)
    trackRequest(createController(), setData, setError, () => setLoading(false))
  }, [createController])

  useEffect(() => {
    trackRequest(createController(), setData, setError, () => setLoading(false))

    // 卸载时取消未完成请求，避免「卸载后 setState」与定时器泄漏
    return () => {
      abortRef.current?.abort()
    }
  }, [createController])

  return (
    <div>
      <h2>数据获取（loading / error / data）</h2>
      <p>用 useEffect 发起请求，分别处理「加载中 / 失败 / 成功」三种状态。</p>

      {loading && <p>⏳ 加载中…</p>}
      {error && (
        <p style={{ color: '#dc2626' }}>
          ❌ {error.message} <button onClick={load}>重试</button>
        </p>
      )}
      {data && !loading && !error && (
        <section style={{ background: '#f0fdf4', borderRadius: 10, padding: 16 }}>
          <p>👤 {data.name}</p>
          <p>📍 {data.city}</p>
        </section>
      )}

      <button onClick={load} disabled={loading}>
        {loading ? '加载中…' : '重新请求'}
      </button>
    </div>
  )
}
