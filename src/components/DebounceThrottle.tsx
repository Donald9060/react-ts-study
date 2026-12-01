import { useState, useEffect, useRef } from 'react'

// 防抖：值变化就重置计时器，静默超过 delay 才真正更新（搜索框等高频输入场景）
function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export default function DebounceThrottle() {
  const [text, setText] = useState('')
  const debounced = useDebounce(text, 500)

  // 时间戳法节流：距上次执行不足 500ms 的点击直接丢弃
  // lastRun 用 ref 记录 —— 跨渲染保留，且变化不会触发重渲染
  const lastRun = useRef(0)
  const [throttledCount, setThrottledCount] = useState(0)
  const handleClick = () => {
    const now = Date.now()
    if (now - lastRun.current >= 500) {
      lastRun.current = now
      setThrottledCount((c) => c + 1)
    }
  }

  return (
    <div>
      <h2>防抖与节流</h2>

      <h3>防抖（debounce）</h3>
      <p>停止输入 500ms 后，下面的「搜索值」才会更新。</p>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="输入触发搜索…"
      />
      <p>输入值：{text}</p>
      <p>防抖值（实际触发搜索）：{debounced}</p>

      <h3>节流（throttle）</h3>
      <p>连续点击下方按钮，每 500ms 最多计数一次。</p>
      <button onClick={handleClick}>快速连点我</button>
      <p>已节流触发次数：{throttledCount}</p>
    </div>
  )
}
