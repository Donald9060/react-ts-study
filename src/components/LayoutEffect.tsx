import { useState, useEffect, useLayoutEffect, useRef } from 'react'

export default function LayoutEffect() {
  const [width, setWidth] = useState(50)
  const barRef = useRef<HTMLDivElement | null>(null)
  const [measured, setMeasured] = useState(0)

  useLayoutEffect(() => {
    if (barRef.current) {
      setMeasured(barRef.current.offsetWidth)
    }
  }, [width, barRef])

  useEffect(() => {
    console.info('useEffect：绘制后才打印，不阻塞画面')
  }, [width])

  return (
    <div>
      <h2>useLayoutEffect</h2>
      <p>在「绘制前」同步读取布局，避免先看到旧值再跳变的闪烁；useEffect 在绘制后异步执行。</p>

      <div
        ref={barRef}
        style={{
          width: `${width}%`,
          height: 24,
          background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
          borderRadius: 9,
        }}
      />

      <p>同步测量到的宽度：{measured}px</p>

      <button onClick={() => setWidth((w) => (w >= 100 ? 10 : w + 10))}>+10%</button>
      <button onClick={() => setWidth(50)}>重置</button>
    </div>
  )
}
