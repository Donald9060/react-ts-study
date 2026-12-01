import { memo, useCallback, useState } from 'react'

const Child = memo(function Child({ getDoubleNum }: { getDoubleNum: () => number }) {
  console.info('Child render')
  return (
    <div>
      <h2>Child</h2>
      <p>doubleNum: {getDoubleNum()}</p>
    </div>
  )
})

export default function Callback() {
  const [num, setNum] = useState(1)
  const [age, setAge] = useState(18)

  const getDoubleNum = useCallback(() => {
    console.info('getDoubleNum')
    return num * 2
  }, [num])

  return (
    <div>
      <h2>useCallback</h2>
      <p>age: {age}</p>
      <p>点击 age + 1：父组件重渲染，但 Child 因函数引用稳定而跳过重渲染（控制台无新日志）。</p>
      <p>点击 num + 1：依赖变化生成新函数，Child 重新渲染。</p>
      <button onClick={() => setAge(age + 1)}>age + 1</button>
      <button onClick={() => setNum(num + 1)}>num + 1</button>
      <Child getDoubleNum={getDoubleNum} />
    </div>
  )
}
