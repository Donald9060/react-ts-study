import { useState, useRef } from 'react'
import type { FormEvent } from 'react'

export default function ControlledUncontrolled() {
  const [controlled, setControlled] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    alert(`受控：${controlled}\n非受控：${inputRef.current?.value}`)
  }

  return (
    <div>
      <h2>受控 vs 非受控</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <div>
          <label htmlFor="controlled-input">受控（state 驱动）：</label>
          <input
            id="controlled-input"
            type="text"
            value={controlled}
            onChange={(e) => setControlled(e.target.value)}
          />
        </div>
        <p style={{ margin: '2px 0' }}>实时镜像：{controlled}</p>

        <div>
          <label htmlFor="uncontrolled-input">非受控（ref 读取）：</label>
          <input id="uncontrolled-input" type="text" defaultValue="默认值" ref={inputRef} />
        </div>

        <button type="submit">提交并打印两个值</button>
      </form>
    </div>
  )
}
