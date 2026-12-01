import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? '发布中…' : '发布'}
    </button>
  )
}

async function publish(formData: FormData) {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  console.info('已发布文章：', formData.get('title'))
}

export default function FormStatus() {
  return (
    <div>
      <h2>useFormStatus</h2>
      <p>
        提交按钮作为独立子组件，自行感知 <code>pending</code>，父组件无需传递状态。
      </p>
      <form
        action={publish}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <input name="title" type="text" placeholder="文章标题" required />
        <SubmitButton />
      </form>
    </div>
  )
}
