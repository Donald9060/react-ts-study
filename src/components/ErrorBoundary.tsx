import { Component } from 'react'
import type { ReactNode, ErrorInfo } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null }

  // 渲染阶段捕获错误 → 返回 fallback state（必须是纯函数，不能有副作用）
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  // 错误已进入 state 后触发：只适合日志上报等副作用，UI 由上面的 state 驱动
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('示例运行出错：', error, info)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children

    return (
      <div
        style={{
          padding: '32px 16px',
          textAlign: 'center',
          color: '#475569',
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 8 }}>⚠️</div>
        <h3 style={{ fontSize: 17, color: '#0f172a', marginBottom: 6 }}>该示例运行时出错</h3>
        <p style={{ fontSize: 13, margin: '4px 0' }}>{error?.message || String(error)}</p>
        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>请打开控制台查看详细信息。</p>
      </div>
    )
  }
}
