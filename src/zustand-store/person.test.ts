import { beforeEach, describe, expect, it } from 'vitest'
import usePersonStore from './person'

beforeEach(() => {
  usePersonStore.setState({ person: { name: 'Jack' } })
})

describe('usePersonStore', () => {
  it('初始 person.name 为 Jack', () => {
    expect(usePersonStore.getState().person.name).toBe('Jack')
  })

  it('setPerson 通过 immer 修改嵌套 name', () => {
    usePersonStore.getState().setPerson('Tom')
    expect(usePersonStore.getState().person.name).toBe('Tom')
  })

  it('setPerson 产生新的 person 引用（不可变更新）', () => {
    const before = usePersonStore.getState().person
    usePersonStore.getState().setPerson('Tom')
    const after = usePersonStore.getState().person
    expect(after).not.toBe(before)
    expect(after).toEqual({ name: 'Tom' })
  })
})
