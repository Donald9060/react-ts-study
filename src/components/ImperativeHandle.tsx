import { useRef, useImperativeHandle, useState } from 'react'
import type { Ref } from 'react'

interface FancyInputHandle {
  focus: () => void
  clear: () => void
  getValue: () => string
}

function FancyInput({ ref }: { ref?: Ref<FancyInputHandle> }) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [value, setValue] = useState('')

  // 只暴露 focus / clear / getValue，隐藏真实 DOM 节点
  // 依赖 value 是为了让 getValue 闭包始终拿到最新值，否则永远返回旧值
  useImperativeHandle(
    ref,
    () => ({
      focus: () => inputRef.current?.focus(),
      clear: () => setValue(''),
      getValue: () => value,
    }),
    [value],
  )

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      type="text"
      placeholder="受保护的输入框"
    />
  )
}

export default function ImperativeHandle() {
  const inputRef = useRef<FancyInputHandle | null>(null)

  return (
    <div>
      <h2>useImperativeHandle</h2>
      <p>只把 focus / clear 等方法暴露给父组件，而不是整个 DOM 节点。</p>

      <FancyInput ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>聚焦</button>
      <button onClick={() => inputRef.current?.clear()}>清空</button>
    </div>
  )
}
