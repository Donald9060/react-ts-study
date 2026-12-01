import { act } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import DebounceThrottle from './DebounceThrottle'

// user-event 与 fake timers 存在兼容问题，这里统一用 fireEvent + act 推进时间
beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('DebounceThrottle 防抖', () => {
  it('输入立即镜像显示，防抖值在 500ms 内保持旧值', () => {
    render(<DebounceThrottle />)
    const input = screen.getByPlaceholderText('输入触发搜索…')

    fireEvent.change(input, { target: { value: 'react' } })

    expect(screen.getByText('输入值：react')).toBeInTheDocument()
    expect(screen.getByText('防抖值（实际触发搜索）：')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(499)
    })
    expect(screen.getByText('防抖值（实际触发搜索）：')).toBeInTheDocument()
  })

  it('停止输入 500ms 后防抖值更新', () => {
    render(<DebounceThrottle />)
    const input = screen.getByPlaceholderText('输入触发搜索…')

    fireEvent.change(input, { target: { value: 'react' } })
    act(() => {
      vi.advanceTimersByTime(500)
    })

    expect(screen.getByText('防抖值（实际触发搜索）：react')).toBeInTheDocument()
  })

  it('持续输入会不断重置计时器，只有停止后才更新', () => {
    render(<DebounceThrottle />)
    const input = screen.getByPlaceholderText('输入触发搜索…')

    fireEvent.change(input, { target: { value: 'a' } })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    fireEvent.change(input, { target: { value: 'ab' } })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    // 距最后一次输入仅 300ms，防抖仍未触发
    expect(screen.getByText('防抖值（实际触发搜索）：')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.getByText('防抖值（实际触发搜索）：ab')).toBeInTheDocument()
  })
})

describe('DebounceThrottle 节流', () => {
  it('500ms 内连续点击只计数一次', () => {
    render(<DebounceThrottle />)
    const button = screen.getByRole('button', { name: '快速连点我' })

    fireEvent.click(button)
    fireEvent.click(button)
    fireEvent.click(button)

    expect(screen.getByText('已节流触发次数：1')).toBeInTheDocument()
  })

  it('超过 500ms 后允许再次计数', () => {
    render(<DebounceThrottle />)
    const button = screen.getByRole('button', { name: '快速连点我' })

    fireEvent.click(button)
    expect(screen.getByText('已节流触发次数：1')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(500)
    })
    fireEvent.click(button)
    expect(screen.getByText('已节流触发次数：2')).toBeInTheDocument()
  })
})
