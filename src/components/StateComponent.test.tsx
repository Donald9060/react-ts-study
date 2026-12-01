import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StateComponent from './StateComponent'

const user = userEvent.setup()

describe('StateComponent', () => {
  it('初始渲染 count 为 0', () => {
    render(<StateComponent />)
    expect(screen.getByText('You clicked 0 times')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '0' })).toBeInTheDocument()
  })

  it('点击 Increase 后计数 +1', async () => {
    render(<StateComponent />)
    await user.click(screen.getByRole('button', { name: 'Increase' }))
    expect(screen.getByText('You clicked 1 times')).toBeInTheDocument()
  })

  it('点击 Decrease 后计数 -1', async () => {
    render(<StateComponent />)
    await user.click(screen.getByRole('button', { name: 'Decrease' }))
    expect(screen.getByText('You clicked -1 times')).toBeInTheDocument()
  })

  it('连续点击三次 Increase 累加到 3', async () => {
    render(<StateComponent />)
    const button = screen.getByRole('button', { name: 'Increase' })
    await user.click(button)
    await user.click(button)
    await user.click(button)
    expect(screen.getByText('You clicked 3 times')).toBeInTheDocument()
  })
})
