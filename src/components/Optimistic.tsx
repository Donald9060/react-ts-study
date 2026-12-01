import { useState, useOptimistic, useRef } from 'react'

interface Message {
  text: string
  sending: boolean
  id: number
}

async function deliverMessage(message: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return message
}

export default function Optimistic() {
  const [messages, setMessages] = useState<Message[]>([{ text: '你好～', sending: false, id: 0 }])
  const [error, setError] = useState<string | null>(null)
  const nextId = useRef(1)

  // useOptimistic 的 reducer：把乐观动作（新消息）追加到尾部并标记「发送中」
  // 先 filter 掉相同 id，保证动作重放时幂等
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, action: { text: string; id: number }) => [
      ...state.filter((m) => m.id !== action.id),
      { ...action, sending: true },
    ],
  )

  async function send(formData: FormData) {
    const text = String(formData.get('message') ?? '')
    if (!text.trim()) return

    const id = nextId.current++
    setError(null)
    // 先乐观插入（界面立即可见），再等待真实结果
    // 成功后写入正式 messages，React 会自动丢弃乐观状态、切换为真实 state
    addOptimisticMessage({ text, id })

    try {
      const sent = await deliverMessage(text)
      setMessages((prev) => [...prev, { text: sent, sending: false, id }])
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  return (
    <div>
      <h2>useOptimistic</h2>
      <p>发送消息时界面立即显示，后台保存完成前标记为「发送中…」。</p>

      <ul>
        {optimisticMessages.map((m) => (
          <li key={m.id}>
            {m.text} {m.sending && <small style={{ color: '#94a3b8' }}>(发送中…)</small>}
          </li>
        ))}
      </ul>

      <form
        action={send}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <input name="message" type="text" placeholder="输入消息…" required />
        <button type="submit">发送</button>
      </form>

      {error && <p style={{ color: '#dc2626' }}>发送失败：{error}（乐观消息已回滚）</p>}
    </div>
  )
}
