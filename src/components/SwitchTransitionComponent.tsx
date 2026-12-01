import { useState } from 'react'
import type { AnimationEvent } from 'react'

// out-in 模式的纯 CSS 实现：
// 1. 点击切换时先保留旧节点播放退出动画（animation）
// 2. 退出动画结束（onAnimationEnd）后卸载旧节点
// 3. 新节点挂载时通过 key 变化触发进入动画
export default function SwitchTransitionComponent() {
  const [state, setState] = useState(true)
  // exiting：正在退出的旧节点对应的状态；null 表示当前没有退出中的节点
  const [exiting, setExiting] = useState<boolean | null>(null)

  const handleClick = () => {
    setExiting(state)
    setState((prev) => !prev)
  }

  const handleExitEnd = (_e: AnimationEvent<HTMLDivElement>) => {
    setExiting(null)
  }

  return (
    <section>
      <h2>Switch Transition</h2>
      <p>旧内容先退场，animationend 之后再换内容入场。</p>
      {exiting === null ? (
        <div key={String(state)} className="fade-enter">
          <button type="button" onClick={handleClick}>
            {state ? 'Hello, world!' : 'Goodbye, world!'}
          </button>
        </div>
      ) : (
        <div className="fade-exit" onAnimationEnd={handleExitEnd}>
          <button type="button">{exiting ? 'Hello, world!' : 'Goodbye, world!'}</button>
        </div>
      )}
    </section>
  )
}
