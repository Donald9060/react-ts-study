import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import Optimistic from './Optimistic'

afterEach(() => {
  vi.useRealTimers()
})

describe('Optimistic', () => {
  it('初始展示欢迎消息', () => {
    render(<Optimistic />)
    expect(screen.getByText('你好～')).toBeInTheDocument()
  })

  it('发送后立即乐观显示「发送中…」，完成后转为正式消息', async () => {
    vi.useFakeTimers()
    render(<Optimistic />)

    fireEvent.change(screen.getByPlaceholderText('输入消息…'), {
      target: { value: 'hello' },
    })
    fireEvent.click(screen.getByRole('button', { name: '发送' }))

    // 乐观阶段：消息立即出现，并带「发送中…」标记
    expect(screen.getByText('hello')).toBeInTheDocument()
    expect(screen.getByText('(发送中…)')).toBeInTheDocument()

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    // 完成后：标记消失，消息保留
    expect(screen.queryByText('(发送中…)')).toBeNull()
    expect(screen.getByText('hello')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('空输入提交不会产生乐观消息', () => {
    render(<Optimistic />)

    fireEvent.click(screen.getByRole('button', { name: '发送' }))

    expect(screen.queryByText('(发送中…)')).toBeNull()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })
})
