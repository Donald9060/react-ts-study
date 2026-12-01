import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Accessibility from './Accessibility'

const user = userEvent.setup()

describe('Accessibility', () => {
  it('触发按钮的 aria-expanded 随开合切换', async () => {
    render(<Accessibility />)
    const trigger = screen.getByRole('button', { name: '展开面板' })

    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)

    expect(screen.getByRole('button', { name: '收起面板' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByLabelText('可展开内容')).toBeVisible()
  })

  it('打开后面板获得焦点，Esc 关闭并把焦点还给触发按钮', async () => {
    render(<Accessibility />)
    const trigger = screen.getByRole('button', { name: '展开面板' })

    await user.click(trigger)
    expect(screen.getByLabelText('可展开内容')).toHaveFocus()

    await user.keyboard('{Escape}')

    expect(trigger).toHaveFocus()
    expect(screen.getByLabelText('可展开内容')).not.toBeVisible()
  })

  it('点赞后 aria-live 区域实时播报', async () => {
    render(<Accessibility />)

    expect(screen.getByText('尚未点赞')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '展开面板' }))
    await user.click(screen.getByRole('button', { name: '点赞 0' }))

    expect(screen.getByText('已点赞 1 次')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '点赞 1' })).toBeInTheDocument()
  })
})
