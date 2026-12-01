import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  useBearStore,
  usePersonStore,
  usePersistDataStore,
  useSubscribeStore,
} from '../zustand-store'
import ZustandComponent from './ZustandComponent'

const user = userEvent.setup()

beforeEach(() => {
  // zustand store 是模块级单例，测试间重置状态
  useBearStore.setState({ bears: 0 })
  usePersonStore.setState({ person: { name: 'Jack' } })
  useSubscribeStore.setState({ name: '小白', age: 1 })
  usePersistDataStore.setState({ fishes: 0 })
  sessionStorage.clear()
})

describe('ZustandComponent', () => {
  it('初始渲染各 store 的默认值', () => {
    render(<ZustandComponent />)
    expect(screen.getByRole('heading', { name: '0' })).toBeInTheDocument() // bears
    expect(screen.getByRole('heading', { name: 'personName: Jack' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'subscribeName: 小白' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'fishes: 0' })).toBeInTheDocument()
  })

  it('one up 使熊数量 +1，remove all bears 清零', async () => {
    render(<ZustandComponent />)

    await user.click(screen.getByRole('button', { name: 'one up' }))
    expect(screen.getByRole('heading', { name: '1' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'remove all bears' }))
    expect(screen.getByRole('heading', { name: '0' })).toBeInTheDocument()
  })

  it('set person 更新人物名', async () => {
    render(<ZustandComponent />)

    await user.click(screen.getByRole('button', { name: 'set person' }))

    expect(screen.getByRole('heading', { name: 'personName: Tom' })).toBeInTheDocument()
  })

  it('set name 更新订阅 store 中的名字', async () => {
    render(<ZustandComponent />)

    await user.click(screen.getByRole('button', { name: 'set name' }))

    expect(screen.getByRole('heading', { name: 'subscribeName: 小黑' })).toBeInTheDocument()
  })

  it('add a fish 累加并持久化到 sessionStorage', async () => {
    render(<ZustandComponent />)

    await user.click(screen.getByRole('button', { name: 'add a fish' }))

    expect(screen.getByRole('heading', { name: 'fishes: 1' })).toBeInTheDocument()
    const stored = JSON.parse(sessionStorage.getItem('food-storage') ?? '{}')
    expect(stored.state.fishes).toBe(1)
  })
})
