import type { ReactNode } from 'react'

function handleClick() {
  alert('Button clicked')
}

export default function RespondingEvents() {
  return (
    <>
      <div>
        <button onClick={handleClick}>Click me</button>
        <button
          onClick={() => {
            alert('你点击了我！')
          }}
        >
          Click me
        </button>
      </div>
      <div>
        <AlertButton message="在事件处理函数中读取 props！">在事件处理函数中读取 props</AlertButton>
        <AlertButton message="正在上传！">上传图片</AlertButton>
      </div>
      <div>
        <Button onClick={() => alert('事件处理函数作为 props 传递！')}>
          事件处理函数作为 props 传递
        </Button>
      </div>
      <div>
        <Btn onSmash={() => alert('命名事件处理函数！')}>命名事件处理函数</Btn>
      </div>
      <div>
        <Outer />
        <Outer2 />
        <Signup />
      </div>
    </>
  )
}

function AlertButton({ message, children }: { message: string; children: ReactNode }) {
  return <button onClick={() => alert(message)}>{children}</button>
}

function Button({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return <button onClick={onClick}>{children}</button>
}

function Btn({ onSmash, children }: { onSmash: () => void; children: ReactNode }) {
  return <button onClick={onSmash}>{children}</button>
}

function Outer() {
  return (
    <div onClick={() => alert('Outer！')}>
      <button onClick={() => alert('Inner！')}>事件传播</button>
    </div>
  )
}

function Outer2() {
  return (
    <div onClick={() => alert('Outer！')}>
      <button
        onClick={(e) => {
          // 阻止冒泡：外层 div 的 onClick 不再触发
          e.stopPropagation()
          alert('Inner！')
        }}
      >
        阻止事件传播
      </button>
    </div>
  )
}

function Signup() {
  return (
    <form
      onSubmit={(e) => {
        // 阻止浏览器默认的整页刷新，改用 JS 处理提交
        e.preventDefault()
        alert('提交表单！')
      }}
    >
      <input />
      <button>发送</button>
    </form>
  )
}
