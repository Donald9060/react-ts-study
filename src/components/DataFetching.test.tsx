import { act } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import DataFetching from './DataFetching'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('DataFetching', () => {
  it('初始处于加载中，成功后展示数据', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9) // > 0.5，走成功分支
    render(<DataFetching />)

    expect(screen.getByText('⏳ 加载中…')).toBeInTheDocument()

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByText('👤 小红')).toBeInTheDocument()
    expect(screen.getByText('📍 杭州')).toBeInTheDocument()
    expect(screen.queryByText('⏳ 加载中…')).toBeNull()
    expect(screen.getByRole('button', { name: '重新请求' })).toBeEnabled()
  })

  it('失败时展示错误与重试按钮，重试成功后展示数据', async () => {
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.1) // ≤ 0.5，走失败分支
    render(<DataFetching />)

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByText(/❌ 网络请求失败，请重试/)).toBeInTheDocument()
    expect(screen.queryByText('⏳ 加载中…')).toBeNull()

    randomSpy.mockReturnValue(0.9)
    fireEvent.click(screen.getByRole('button', { name: '重试' }))
    expect(screen.getByText('⏳ 加载中…')).toBeInTheDocument()

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByText('👤 小红')).toBeInTheDocument()
    expect(screen.queryByText(/网络请求失败/)).toBeNull()
  })

  it('加载期间主按钮禁用', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9)
    render(<DataFetching />)

    expect(screen.getByRole('button', { name: '加载中…' })).toBeDisabled()

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByRole('button', { name: '重新请求' })).toBeEnabled()
  })
})
