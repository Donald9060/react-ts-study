import { useState } from 'react'
import type { FormEvent } from 'react'

interface TodoItem {
  id: number
  text: string
}

// 1. 新增项挂载时通过 animation 触发进入动画
// 2. 删除项先加入 removingIds 播放退出动画
// 3. 退出动画结束（onAnimationEnd）后才真正从列表移除
export default function TransitionGroupComponent() {
  const [items, setItems] = useState<TodoItem[]>(() => [
    { id: 1, text: 'Buy eggs' },
    { id: 2, text: 'Pay bills' },
    { id: 4, text: 'Fix the TV' },
  ])
  const [removingIds, setRemovingIds] = useState<number[]>([])
  const [draft, setDraft] = useState('')

  const addItem = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    const id = items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1
    setItems([...items, { id, text }])
    setDraft('')
  }

  const removeItem = (id: number) => {
    if (!removingIds.includes(id)) {
      setRemovingIds((prev) => [...prev, id])
    }
  }

  const handleAnimationEnd = (id: number) => {
    if (!removingIds.includes(id)) return
    setRemovingIds((prev) => prev.filter((x) => x !== id))
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <section>
      <h2>Transition Group</h2>
      <p>新增项自动入场，删除项先播退场动画再从列表移除。</p>
      <form onSubmit={addItem}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="输入待办内容"
        />
        <button type="submit">Add Item</button>
      </form>
      <ul>
        {items.map(({ id, text }) => (
          <li
            key={id}
            className={`tg-item ${removingIds.includes(id) ? 'item-exit' : 'item-enter'}`}
            onAnimationEnd={() => handleAnimationEnd(id)}
          >
            <span>{text}</span>
            <button type="button" onClick={() => removeItem(id)}>
              删除
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
