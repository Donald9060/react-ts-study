import { useState, useRef } from 'react'
import type { ComponentPropsWithRef } from 'react'

function MyInput({ ref, ...props }: ComponentPropsWithRef<'input'>) {
  return <input ref={ref} type="text" {...props} />
}

export default function RefAsProp() {
  const [show, setShow] = useState(true)
  const inputRef = useRef<HTMLInputElement | null>(null)

  return (
    <div>
      <h2>ref 作为 prop</h2>
      <p>
        函数组件可直接接收 <code>ref</code> prop，无需 forwardRef； ref 回调还能返回清理函数。
      </p>

      <MyInput ref={inputRef} placeholder="点击下方按钮聚焦我" />
      <button onClick={() => inputRef.current?.focus()}>聚焦输入框</button>

      <hr />
      <h3>ref 回调清理函数</h3>
      <button onClick={() => setShow((s) => !s)}>{show ? '卸载' : '挂载'} 测量盒</button>
      {show && (
        <div
          ref={(node) => {
            if (!node) return
            console.info('✅ 测量盒挂载，宽度：', node.offsetWidth)
            return () => console.info('🧹 清理测量盒')
          }}
          style={{ background: '#eef2ff', borderRadius: 8, padding: 12, marginTop: 8 }}
        >
          打开控制台：挂载时打印宽度，卸载时打印清理日志。
        </div>
      )}
    </div>
  )
}
