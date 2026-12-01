import { memo, useState } from 'react'

const Child = memo(function Child({ num }: { num: number }) {
  console.info('Child component is rendered')

  return (
    <div>
      <h2>Child component num: {num}</h2>
    </div>
  )
})

export default function MemoComponent() {
  const [num, setNum] = useState(1)
  const [age, setAge] = useState(18)

  return (
    <div>
      <p>num: {num}</p>
      <p>age: {age}</p>
      <button onClick={() => setNum(num + 1)}>num + 1</button>
      <button onClick={() => setAge(age + 1)}>age + 1</button>
      <Child num={num} />
    </div>
  )
}
