import { describe, expect, it } from 'vitest'
import reducer, { increment } from './counterSlice'

describe('counterSlice reducer', () => {
  it('初始 state 为 { value: 0 }', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual({ value: 0 })
  })

  it('increment 无 payload 时 value +1', () => {
    expect(reducer({ value: 0 }, increment())).toEqual({ value: 1 })
  })

  it('increment 带 payload num 时按数值增加', () => {
    expect(reducer({ value: 5 }, increment({ num: 100 }))).toEqual({ value: 105 })
  })

  it('reducer 是纯函数，不修改入参 state', () => {
    const state = { value: 1 }
    reducer(state, increment())
    expect(state).toEqual({ value: 1 })
  })
})
