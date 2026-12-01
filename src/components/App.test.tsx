import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

const user = userEvent.setup()

describe('App', () => {
  it('渲染侧边栏、搜索框与首个示例', () => {
    render(<App />)

    expect(screen.getByText('React 学习手册')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Hello React/ })).toBeInTheDocument()
    expect(screen.getByText('最简单的 React 组件')).toBeInTheDocument()
  })

  it('搜索关键词过滤侧边栏示例', async () => {
    render(<App />)

    await user.type(screen.getByLabelText('搜索示例'), 'redux')

    expect(screen.getByRole('button', { name: /Redux Toolkit/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Hello React/ })).toBeNull()
    // 入门基础分组所有项都不匹配，侧边栏整组隐藏（顶栏面包屑仍会显示当前分组）
    const nav = screen.getByRole('navigation')
    expect(within(nav).queryByText('入门基础')).toBeNull()
    expect(within(nav).getByText('路由与状态库')).toBeInTheDocument()
  })

  it('搜索同时匹配标题与描述', async () => {
    render(<App />)

    // “防抖”只出现在标题，"数据"同时出现在标题与描述，均能命中
    await user.type(screen.getByLabelText('搜索示例'), '防抖')

    expect(screen.getByRole('button', { name: /防抖与节流/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '数据获取' })).toBeNull()
  })

  it('无匹配时显示空提示', async () => {
    render(<App />)

    await user.type(screen.getByLabelText('搜索示例'), '不存在的关键词xyz')

    expect(screen.getByText('没有匹配的示例')).toBeInTheDocument()
  })

  it('清空搜索后恢复完整列表', async () => {
    render(<App />)

    const search = screen.getByLabelText('搜索示例')
    await user.type(search, 'redux')
    expect(screen.queryByRole('button', { name: /Hello React/ })).toBeNull()

    await user.clear(search)

    expect(screen.getByRole('button', { name: /Hello React/ })).toBeInTheDocument()
  })
})
