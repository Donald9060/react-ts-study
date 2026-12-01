import { useState, Suspense, lazy } from 'react'

const HeavyChart = lazy(async () => {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return {
    default: () => (
      <section style={{ background: '#eef2ff', borderRadius: 10, padding: 16 }}>
        <h3>📈 重量级图表</h3>
        <p>这是一个「按需加载」的组件，首次出现会延迟约 1.5 秒。</p>
        <p style={{ margin: 0 }}>模拟图表：▁ ▂ ▄ ▆ ▇ █</p>
      </section>
    ),
  }
})

export default function LazySuspense() {
  const [show, setShow] = useState(false)

  return (
    <div>
      <h2>懒加载与 Suspense</h2>
      <p>首次需要某组件时才加载它的代码，加载期间用 Suspense 显示占位。</p>

      <button onClick={() => setShow(true)} disabled={show}>
        {show ? '已加载' : '加载图表组件'}
      </button>

      {show && (
        <Suspense fallback={<p>⏳ 正在加载图表组件…</p>}>
          <HeavyChart />
        </Suspense>
      )}
    </div>
  )
}
