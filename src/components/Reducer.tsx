import { useReducer } from 'react'

interface CounterState {
  count: number
}

type CounterAction = { type: 'INCREMENT' } | { type: 'DECREMENT' }

function reducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    default:
      throw Error('Unknown action.')
  }
}

export default function Reducer() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })
  return (
    <div>
      <h1>Reducer</h1>
      <h2>Count: {state.count}</h2>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>Decrement</button>
    </div>
  )
}
