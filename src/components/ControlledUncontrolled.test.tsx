import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ControlledUncontrolled from './ControlledUncontrolled'

const user = userEvent.setup()

beforeEach(() => {
  vi.stubGlobal('alert', vi.fn())
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('ControlledUncontrolled', () => {
  it('受控输入实时镜像到段落', async () => {
    render(<ControlledUncontrolled />)
    const input = screen.getByLabelText('受控（state 驱动）：')

    await user.type(input, 'abc')

    expect(input).toHaveValue('abc')
    expect(screen.getByText('实时镜像：abc')).toBeInTheDocument()
  })

  it('非受控输入在默认值基础上追加', async () => {
    render(<ControlledUncontrolled />)
    const input = screen.getByLabelText('非受控（ref 读取）：')

    expect(input).toHaveValue('默认值')
    await user.type(input, '追加了')

    expect(input).toHaveValue('默认值追加了')
    // 非受控输入没有实时镜像
    expect(screen.queryByText(/实时镜像：默认值/)).toBeNull()
  })

  it('提交时 alert 输出受控与非受控的值', async () => {
    render(<ControlledUncontrolled />)

    await user.type(screen.getByLabelText('受控（state 驱动）：'), '受控值')
    await user.type(screen.getByLabelText('非受控（ref 读取）：'), '非受控值')
    await user.click(screen.getByRole('button', { name: '提交并打印两个值' }))

    expect(vi.mocked(alert)).toHaveBeenCalledTimes(1)
    expect(vi.mocked(alert)).toHaveBeenCalledWith('受控：受控值\n非受控：默认值非受控值')
  })
})
