import { useState } from 'react'

export default function StateUpdate() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>{count}</h1>
      <button
        onClick={() => {
          setCount((n) => n + 1)
          setCount((n) => n + 1)
          setCount((n) => n + 1)
        }}
      >
        +3
      </button>
    </>
  )
}
