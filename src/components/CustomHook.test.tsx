import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CustomHook from './CustomHook'

const user = userEvent.setup()

beforeEach(() => {
  localStorage.clear()
})

describe('CustomHook - useToggle', () => {
  it('初始收起，点击后展开', async () => {
    render(<CustomHook />)

    expect(screen.queryByText('👋 这是展开后的内容。')).toBeNull()

    await user.click(screen.getByRole('button', { name: '展开 ⬇️' }))

    expect(screen.getByText('👋 这是展开后的内容。')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '收起 ⬆️' })).toBeInTheDocument()
  })

  it('再次点击收起', async () => {
    render(<CustomHook />)

    await user.click(screen.getByRole('button', { name: '展开 ⬇️' }))
    await user.click(screen.getByRole('button', { name: '收起 ⬆️' }))

    expect(screen.queryByText('👋 这是展开后的内容。')).toBeNull()
  })
})

describe('CustomHook - useLocalStorage', () => {
  it('输入后写入 localStorage', async () => {
    render(<CustomHook />)
    const input = screen.getByRole('textbox')

    // 受控输入初始值来自持久化（默认「张三」），先清空再输入
    await user.clear(input)
    await user.type(input, '李四')

    expect(localStorage.getItem('demo-name')).toBe(JSON.stringify('李四'))
    expect(screen.getByText(/刷新页面后，下面的名字仍会保留：李四/)).toBeInTheDocument()
  })

  it('卸载后重新挂载能恢复持久化值', async () => {
    const { unmount } = render(<CustomHook />)
    const input = screen.getByRole('textbox')
    await user.clear(input)
    await user.type(input, '王五')
    unmount()

    render(<CustomHook />)

    expect(screen.getByRole('textbox')).toHaveValue('王五')
  })

  it('localStorage 已有值时以持久值初始化', () => {
    localStorage.setItem('demo-name', JSON.stringify('赵六'))

    render(<CustomHook />)

    expect(screen.getByRole('textbox')).toHaveValue('赵六')
  })
})
