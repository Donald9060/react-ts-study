import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../tests/render'
import ReactRouter from './ReactRouter'

const user = userEvent.setup()

describe('ReactRouter', () => {
  it('默认渲染 Home', () => {
    renderWithProviders(<ReactRouter />)
    expect(screen.getByRole('heading', { name: 'Home', level: 1 })).toBeInTheDocument()
  })

  it('未知路由显示 Not Found', () => {
    renderWithProviders(<ReactRouter />, {
      routerProps: { initialEntries: ['/xyz'] },
    })
    expect(screen.getByRole('heading', { name: 'Not Found' })).toBeInTheDocument()
  })

  it('嵌套路由通过查询参数传递数据', async () => {
    renderWithProviders(<ReactRouter />)

    await user.click(screen.getByRole('link', { name: 'About' }))
    await user.click(screen.getByRole('link', { name: 'History' }))

    expect(screen.getByRole('heading', { name: 'Our History (name: 1)' })).toBeInTheDocument()
  })

  it('动态路由参数 :id 可通过 useParams 读取', () => {
    renderWithProviders(<ReactRouter />, {
      routerProps: { initialEntries: ['/about/services/7'] },
    })
    expect(screen.getByRole('heading', { name: 'Our Services (id: 7)' })).toBeInTheDocument()
  })

  it('/profile 索引路由重定向到 /profile/me', () => {
    renderWithProviders(<ReactRouter />, {
      routerProps: { initialEntries: ['/profile'] },
    })
    expect(screen.getByRole('heading', { name: 'Others Profile' })).toBeInTheDocument()
  })

  it('/profile/:id 重定向到 /profile/me', () => {
    renderWithProviders(<ReactRouter />, {
      routerProps: { initialEntries: ['/profile/5'] },
    })
    expect(screen.getByRole('heading', { name: 'Others Profile' })).toBeInTheDocument()
  })
})
