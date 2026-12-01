import { useState, useDeferredValue, useMemo } from 'react'

const ALL_ITEMS = Array.from({ length: 8000 }, (_, i) => `条目 ${i}`)

export default function DeferredValue() {
  const [query, setQuery] = useState('')
  // deferredQuery 在繁忙时会落后于 query 几帧，两者不等说明列表仍在用旧值渲染
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  const filtered = useMemo(
    () => ALL_ITEMS.filter((item) => item.includes(deferredQuery)),
    [deferredQuery],
  )

  return (
    <div>
      <h2>useDeferredValue</h2>
      <p>用延迟值过滤列表，输入框始终响应，列表渲染延后到空闲时进行。</p>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="搜索条目…"
      />

      {isStale && <p style={{ color: '#94a3b8' }}>⏳ 列表更新中…</p>}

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
