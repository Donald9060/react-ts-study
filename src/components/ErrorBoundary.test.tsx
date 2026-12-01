import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import ErrorBoundary from './ErrorBoundary'

// ErrorBoundary 工作时会通过 console.error 打印 React 告警，测试中静音
vi.spyOn(console, 'error').mockImplementation(() => {})

function Bomb({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error('爆炸了')
  return <p>正常内容</p>
}

describe('ErrorBoundary', () => {
  it('子组件正常时直接渲染 children', () => {
    render(
      <ErrorBoundary>
        <Bomb shouldThrow={false} />
      </ErrorBoundary>,
    )
    expect(screen.getByText('正常内容')).toBeInTheDocument()
  })

  it('子组件抛错时显示 fallback 与错误信息', () => {
    render(
      <ErrorBoundary>
        <Bomb shouldThrow />
      </ErrorBoundary>,
    )
    expect(screen.getByText('该示例运行时出错')).toBeInTheDocument()
    expect(screen.getByText('爆炸了')).toBeInTheDocument()
    expect(screen.queryByText('正常内容')).toBeNull()
  })

  it('fallback 展示的是 Error 的 message 而非整个对象', () => {
    render(
      <ErrorBoundary>
        <Bomb shouldThrow />
      </ErrorBoundary>,
    )
    expect(screen.getByText('爆炸了')).toBeInTheDocument()
    expect(screen.queryByText(/Error:/)).toBeNull()
  })
})
