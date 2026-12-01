import { useId, useState } from 'react'

function NameField() {
  const nameId = useId()
  const agreeId = useId()
  return (
    <div>
      <label htmlFor={nameId}>姓名：</label>
      <input id={nameId} type="text" />
      <label htmlFor={agreeId} style={{ marginLeft: 8 }}>
        <input id={agreeId} type="checkbox" /> 同意条款
      </label>
    </div>
  )
}

export default function UseId() {
  const [count, setCount] = useState(2)

  return (
    <div>
      <h2>useId</h2>
      <p>生成稳定唯一 id，关联 label 与表单元素；同一组件多次使用，id 互不相同。</p>

      {Array.from({ length: count }, (_, i) => (
        <NameField key={i} />
      ))}
      <button onClick={() => setCount((c) => c + 1)}>再加一组表单</button>
    </div>
  )
}
