import { useState, useEffect } from 'react'

function useToggle(initial = false): [boolean, () => void] {
  const [on, setOn] = useState(initial)
  const toggle = () => setOn((v) => !v)
  return [on, toggle]
}

// 读取失败（key 不存在 / JSON 损坏）时静默回退到初始值，写入失败同理 —— 不让存储异常打断 UI
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved !== null ? (JSON.parse(saved) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, value])

  return [value, setValue] as const
}

export default function CustomHook() {
  const [open, toggleOpen] = useToggle(false)
  const [name, setName] = useLocalStorage('demo-name', '张三')

  return (
    <div>
      <h2>自定义 Hook</h2>
      <p>
        把可复用逻辑抽成 <code>useXxx</code>，多个组件共享同一份逻辑（而非同一份数据）。
      </p>

      <h3>useToggle —— 布尔开关</h3>
      <button onClick={toggleOpen}>{open ? '收起 ⬆️' : '展开 ⬇️'}</button>
      {open && <p>👋 这是展开后的内容。</p>}

      <h3>useLocalStorage —— 持久化状态</h3>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <p>刷新页面后，下面的名字仍会保留：{name}</p>
    </div>
  )
}
