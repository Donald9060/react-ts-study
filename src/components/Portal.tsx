import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

function Modal({
  open,
  onClose,
  children,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  // 焦点管理：打开时记录之前的焦点 → 移入弹窗 → 监听 Esc
  // 清理时还原焦点，键盘用户不会「丢」在弹窗里
  useEffect(() => {
    if (!open) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    dialogRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        // 弹窗内容的点击会冒泡到遮罩上，只有点击遮罩本身才关闭
        if (event.target === event.currentTarget) onClose()
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15,23,42,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <dialog
        ref={dialogRef}
        open
        tabIndex={-1}
        aria-label="问候弹窗"
        style={{
          background: '#fff',
          borderRadius: 12,
          padding: 24,
          maxWidth: 320,
          boxShadow: '0 20px 50px -10px rgba(0,0,0,0.3)',
        }}
      >
        {children}
        <div>
          <button onClick={onClose}>关闭</button>
        </div>
      </dialog>
    </div>,
    document.body,
  )
}

export default function Portal() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  return (
    <div>
      <h2>Portal 弹窗</h2>
      <p>
        用 createPortal 把弹窗渲染到 <code>document.body</code>， 避开父容器的 overflow /
        层叠上下文限制。
      </p>

      <button onClick={() => setOpen(true)}>打开弹窗</button>
      <Modal open={open} onClose={close}>
        <h3>👋 你好</h3>
        <p>这个弹窗通过 Portal 渲染到了 body 顶层。</p>
        <p>按 Esc 或点击遮罩即可关闭。</p>
      </Modal>
    </div>
  )
}
