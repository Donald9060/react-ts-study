import { useState, useTransition } from 'react'
import type { ChangeEvent } from 'react'

const ALL_ITEMS = Array.from({ length: 8000 }, (_, i) => `项目 #${i}`)

export default function Transition() {
  const [isPending, startTransition] = useTransition()
  const [query, setQuery] = useState('')
  const [filtered, setFiltered] = useState(ALL_ITEMS)

  // 输入框值走高优先级（立即更新），耗时的列表过滤放进低优先级过渡
  // 8000 条数据的重渲染不会阻塞打字，isPending 期间界面仍保持响应
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setQuery(value)
    startTransition(() => {
      setFiltered(ALL_ITEMS.filter((item) => item.includes(value)))
    })
  }

  return (
    <div>
      <h2>useTransition</h2>
      <p>输入框立即响应，大列表过滤放进低优先级过渡，打字不卡。</p>

      <input type="text" value={query} onChange={handleChange} placeholder="搜索项目…" />

      {isPending && <p style={{ color: '#94a3b8' }}>⏳ 正在过滤列表…</p>}

      <p>匹配数量：{filtered.length}</p>
      <ul style={{ maxHeight: 220, overflow: 'auto' }}>
        {filtered.slice(0, 50).map((item) => (
          <li key={item}>{item}</li>
        ))}
        {filtered.length > 50 && <li>…仅显示前 50 条</li>}
      </ul>
    </div>
  )
}
