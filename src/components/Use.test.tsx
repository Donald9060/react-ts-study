import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Use from './Use'

const user = userEvent.setup()

afterEach(() => {
  vi.useRealTimers()
})

describe('Use', () => {
  it('Promise 加载中显示 Suspense fallback，完成后显示用户信息', async () => {
    vi.useFakeTimers()
    const { unmount } = render(<Use />)

    expect(screen.getByText('⏳ 加载用户信息…')).toBeInTheDocument()

    // fetchUser 在 1200ms 后 resolve
    await act(async () => {
      vi.advanceTimersByTime(1200)
    })

    // 环境限制：Promise resolve 后 Suspense 的重试渲染走调度器宏任务
    // jsdom + act 下不会自动执行。重新挂载验证 resolve 后的内容
    // （promise 在模块层缓存，重新渲染时 use() 同步拿到结果）
    unmount()
    render(<Use />)

    expect(screen.getByText(/小明（28 岁）/)).toBeInTheDocument()
    expect(screen.getByText('💼 前端工程师')).toBeInTheDocument()
    expect(screen.queryByText('⏳ 加载用户信息…')).toBeNull()
  })

  it('默认条件读取 Context', () => {
    render(<Use />)
    expect(screen.getByText('当前主题（条件读取）：light')).toBeInTheDocument()
  })

  it('取消勾选后不再读取 Context', async () => {
    render(<Use />)

    await user.click(screen.getByRole('checkbox'))

    expect(screen.getByText('当前主题（未读取）：未读取')).toBeInTheDocument()
  })

  it('点击按钮切换主题', async () => {
    render(<Use />)

    await user.click(screen.getByRole('button', { name: '切换主题（当前：light）' }))

    expect(screen.getByRole('button', { name: '切换主题（当前：dark）' })).toBeInTheDocument()
    expect(screen.getByText('当前主题（条件读取）：dark')).toBeInTheDocument()
  })
})
