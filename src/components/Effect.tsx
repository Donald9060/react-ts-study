import { useState, useEffect } from 'react'

export default function Effect() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const previousTitle = document.title
    document.title = `You clicked ${count} times`

    return () => {
      document.title = previousTitle
      console.info('Effect cleanup')
    }
  }, [count])

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  )
}
