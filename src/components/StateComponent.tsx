import { useEffect, useRef, useState } from 'react'

export default function StateComponent() {
  const [count, setCount] = useState(0)
  const [number, setNumber] = useState(0)
  const timeoutRef = useRef<number | null>(null)

  // 卸载时清理未触发的定时器，避免组件销毁后仍执行 alert
  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <>
      <p>You clicked {count} times</p>
      <h1>{number}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button
        onClick={() => {
          // 经典陷阱：三次调用读取的都是本次渲染快照里的 number（同一个旧值）
          // React 批量合并后只 +1 —— 想连续累加应写 setNumber(n => n + 1)
          setNumber(number + 1)
          setNumber(number + 1)
          setNumber(number + 1)

          // 重复点击时清掉上一次的定时器，避免弹出多个 alert
          if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current)
          }
          // 闭包捕获的是本次渲染的 number，3 秒后弹出的也是旧值
          timeoutRef.current = window.setTimeout(() => {
            alert(number)
          }, 3000)
        }}
      >
        +3
      </button>
    </>
  )
}
