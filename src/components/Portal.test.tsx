import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Portal from './Portal'

const user = userEvent.setup()

describe('Portal', () => {
  it('初始不渲染弹窗，打开后挂载到 document.body', async () => {
    const { container } = render(<Portal />)

    expect(screen.queryByRole('dialog')).toBeNull()

    await user.click(screen.getByRole('button', { name: '打开弹窗' }))

    const dialog = screen.getByRole('dialog', { name: '问候弹窗' })
    expect(dialog).toBeInTheDocument()
    // Portal 内容不在组件容器内，而是挂在 body 顶层
    expect(container.contains(dialog)).toBe(false)
    expect(dialog.parentElement?.parentElement).toBe(document.body)
  })

  it('打开后弹窗获得焦点', async () => {
    render(<Portal />)

    await user.click(screen.getByRole('button', { name: '打开弹窗' }))

    expect(screen.getByRole('dialog', { name: '问候弹窗' })).toHaveFocus()
  })

  it('按 Esc 关闭弹窗，焦点还原到触发按钮', async () => {
    render(<Portal />)
    const trigger = screen.getByRole('button', { name: '打开弹窗' })

    await user.click(trigger)
    expect(screen.getByRole('dialog', { name: '问候弹窗' })).toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(trigger).toHaveFocus()
  })

  it('点击遮罩关闭弹窗', async () => {
    render(<Portal />)

    await user.click(screen.getByRole('button', { name: '打开弹窗' }))
    const overlay = screen.getByRole('presentation')
    fireEvent.click(overlay)

    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('点击关闭按钮关闭弹窗', async () => {
    render(<Portal />)

    await user.click(screen.getByRole('button', { name: '打开弹窗' }))
    await user.click(screen.getByRole('button', { name: '关闭' }))

    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
