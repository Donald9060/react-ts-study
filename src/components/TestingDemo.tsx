export default function TestingDemo() {
  return (
    <div>
      <h2>单元测试</h2>
      <p>
        本项目用 <strong>Vitest</strong> + <strong>@testing-library/react</strong>
        ，以「用户视角」测试组件： 渲染 → 查找元素 → 模拟交互 → 断言结果。
      </p>

      <h3>核心 API</h3>
      <ul>
        <li>
          <code>render(&lt;App /&gt;)</code>：把组件渲染到虚拟 DOM（jsdom）。
        </li>
        <li>
          <code>screen.getByText / getByRole</code>：按可见内容或角色查找元素。
        </li>
        <li>
          <code>fireEvent.click(el)</code>：模拟点击、输入等交互。
        </li>
        <li>
          <code>expect(...).toBeInTheDocument()</code>：来自 @testing-library/jest-dom 的断言。
        </li>
      </ul>

      <h3>示例（存为 src/components/StateComponent.test.tsx 即可运行）</h3>
      <pre
        style={{
          background: '#0f172a',
          color: '#e2e8f0',
          borderRadius: 10,
          padding: 14,
          overflow: 'auto',
          fontSize: 12,
          lineHeight: 1.6,
        }}
      >
        {`import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import StateComponent from './StateComponent'

describe('StateComponent', () => {
  it('点击 Increase 后计数 +1', () => {
    render(<StateComponent />)
    fireEvent.click(screen.getByText('Increase'))
    expect(screen.getByText(/You clicked 1 times/))
      .toBeInTheDocument()
  })
})`}
      </pre>

      <p style={{ color: '#94a3b8' }}>
        运行 <code>pnpm test</code>（监听）或 <code>pnpm test:run</code>
        （单次）即可看到真实测试结果。
      </p>
    </div>
  )
}
