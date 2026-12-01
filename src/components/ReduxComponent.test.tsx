import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../tests/render'
import { fetchMovies } from '../api/movie'
import ReduxComponent from './ReduxComponent'

vi.mock('../api/movie', () => ({ fetchMovies: vi.fn() }))

const mockedFetchMovies = vi.mocked(fetchMovies)
const user = userEvent.setup()

beforeEach(() => {
  mockedFetchMovies.mockReset()
})

describe('ReduxComponent', () => {
  it('初始渲染 count 为 0', () => {
    renderWithProviders(<ReduxComponent />)
    expect(screen.getByText('count: 0')).toBeInTheDocument()
  })

  it('点击 increment 后 count +100', async () => {
    renderWithProviders(<ReduxComponent />)

    await user.click(screen.getByRole('button', { name: 'increment' }))

    expect(screen.getByText('count: 100')).toBeInTheDocument()
  })

  it('点击 getData 成功后展示电影列表', async () => {
    mockedFetchMovies.mockResolvedValue([{ tvId: 1, name: '流浪地球' }])
    renderWithProviders(<ReduxComponent />)

    await user.click(screen.getByRole('button', { name: 'getData' }))

    expect(await screen.findByText('流浪地球')).toBeInTheDocument()
    expect(screen.queryByText(/加载失败/)).toBeNull()
    expect(screen.queryByText('加载中…')).toBeNull()
  })

  it('请求失败时展示错误信息', async () => {
    mockedFetchMovies.mockRejectedValue(new Error('网络请求失败'))
    renderWithProviders(<ReduxComponent />)

    await user.click(screen.getByRole('button', { name: 'getData' }))

    expect(await screen.findByText('加载失败：网络请求失败')).toBeInTheDocument()
    expect(screen.queryByText('流浪地球')).toBeNull()
  })

  it('count 状态独立于异步请求（每次渲染使用独立 store）', async () => {
    renderWithProviders(<ReduxComponent />)

    await user.click(screen.getByRole('button', { name: 'increment' }))
    await user.click(screen.getByRole('button', { name: 'increment' }))

    expect(screen.getByText('count: 200')).toBeInTheDocument()
  })
})
