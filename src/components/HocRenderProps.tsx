import { useState } from 'react'
import type { ComponentType, ReactNode } from 'react'

interface Position {
  x: number
  y: number
}

// HOC：包装组件持有鼠标状态，通过泛型约束给被包装组件注入 pos 属性
// Omit<P, 'pos'> 保证调用方不需要（也不允许）手动传 pos
function withMousePosition<P extends { pos: Position }>(WrappedComponent: ComponentType<P>) {
  return function Enhanced(props: Omit<P, 'pos'>) {
    const [pos, setPos] = useState<Position>({ x: 0, y: 0 })
    const injected = { ...props, pos } as P
    return (
      <div
        onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
        style={{ border: '1px dashed #cbd5e1', borderRadius: 10, padding: 16 }}
      >
        <WrappedComponent {...injected} />
      </div>
    )
  }
}

const ShowPosition = ({ pos }: { pos: Position }) => (
  <p>
    鼠标坐标：({pos.x}, {pos.y})
  </p>
)

const TrackedPosition = withMousePosition(ShowPosition)

function Counter({
  render,
}: {
  render: (state: { count: number; increment: () => void }) => ReactNode
}) {
  const [count, setCount] = useState(0)
  return render({ count, increment: () => setCount((c) => c + 1) })
}

export default function HocRenderProps() {
  return (
    <div>
      <h2>HOC 与 render props</h2>
      <p>Hooks 出现前复用逻辑的两大经典模式，老项目维护 / 面试常见。</p>

      <h3>高阶组件（HOC）</h3>
      <p>withMousePosition 给组件注入鼠标坐标（在虚线框内移动鼠标）：</p>
      <TrackedPosition />

      <h3>render props</h3>
      <Counter
        render={({ count, increment }) => (
          <div>
            <p>计数：{count}</p>
            <button onClick={increment}>+1</button>
          </div>
        )}
      />
    </div>
  )
}
