import { useActionState } from 'react'

interface FeedbackState {
  error: string | null
  success: boolean
  message: string
  count: number
}

// useActionState 的 action 签名固定为 (prevState, formData) => 新 state
// 返回值代替 setState 更新状态；抛异常不会进入 state，而是上抛给 Error Boundary
async function submitFeedback(
  prevState: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const name = formData.get('name')
  const content = String(formData.get('content') ?? '')

  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (!content.trim()) {
    return { error: '反馈内容不能为空', success: false, message: '', count: prevState.count }
  }

  return {
    success: true,
    error: null,
    message: `感谢 ${name || '匿名用户'}，已收到反馈：${content}`,
    count: prevState.count + 1,
  }
}

export default function ActionState() {
  const [state, formAction, isPending] = useActionState(submitFeedback, {
    error: null,
    success: false,
    message: '',
    count: 0,
  } satisfies FeedbackState)

  return (
    <div>
      <h2>useActionState + Actions</h2>
      <p>
        把异步函数交给 <code>&lt;form action&gt;</code>，React 自动跟踪 pending 并把返回值设为新
        state。注意：action 抛出的异常不会进入 state，而是上抛给最近的 Error Boundary。
      </p>

      <form
        action={formAction}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <input name="name" type="text" placeholder="你的名字（选填）" />
        <input name="content" type="text" placeholder="写下你的反馈…" />
        <button type="submit" disabled={isPending}>
          {isPending ? '提交中…' : '提交反馈'}
        </button>
      </form>

      <hr />
      {isPending && <p>⏳ 正在提交，请稍候…</p>}
      {state?.error && <p style={{ color: '#dc2626' }}>❌ {state.error}</p>}
      {state?.success && <p style={{ color: '#16a34a' }}>✅ {state.message}</p>}
      {state.count > 0 && <p style={{ color: '#94a3b8' }}>累计成功提交：{state.count} 次</p>}
    </div>
  )
}
