import { useMemo, useState } from 'react'

export default function Memo() {
  const [num, setNum] = useState(1)
  const [age, setAge] = useState(18)

  const getDoubleNum = useMemo(() => {
    console.info('getDoubleNum')
    return num * 2
  }, [num])

  return (
    <div>
      <h2>useMemo</h2>
      <p>num: {num}</p>
      <p>age: {age}</p>
      <p>doubleNum: {getDoubleNum}</p>
      <button onClick={() => setAge(age + 1)}>age + 1</button>
      <button onClick={() => setNum(num + 1)}>num + 1</button>
    </div>
  )
}
