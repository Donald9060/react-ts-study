import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ImperativeHandle from './ImperativeHandle'

const user = userEvent.setup()

describe('ImperativeHandle', () => {
  it('输入后通过命令式句柄清空', async () => {
    render(<ImperativeHandle />)
    const input = screen.getByPlaceholderText('受保护的输入框')

    await user.type(input, 'hello')
    expect(input).toHaveValue('hello')

    await user.click(screen.getByRole('button', { name: '清空' }))
    expect(input).toHaveValue('')
  })

  it('聚焦按钮把焦点移到输入框', async () => {
    render(<ImperativeHandle />)

    await user.click(screen.getByRole('button', { name: '聚焦' }))

    expect(screen.getByPlaceholderText('受保护的输入框')).toHaveFocus()
  })
})
