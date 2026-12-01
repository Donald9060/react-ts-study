import { useState, useRef, useEffect, useCallback } from 'react'

export default function Accessibility() {
  const [open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  const panelRef = useRef<HTMLElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    // 焦点管理：打开时移入面板，Esc 关闭时还给触发按钮，键盘用户不会丢焦点
    panelRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, close])

  return (
    <div>
      <h2>可访问性 a11y</h2>
      <p>语义化标签 + aria 属性 + 键盘支持，让所有人都能使用。</p>

      <h3>aria + 键盘支持</h3>
      <button
        ref={triggerRef}
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="a11y-panel"
      >
        {open ? '收起' : '展开'}面板
      </button>

      <section
        id="a11y-panel"
        ref={panelRef}
        tabIndex={-1}
        aria-label="可展开内容"
        hidden={!open}
        style={{
          marginTop: 8,
          padding: 16,
          background: '#f8fafc',
          borderRadius: 10,
          outline: 'none',
        }}
      >
        <p>面板已展开，焦点自动进入。按 Esc 可关闭。</p>
        <button onClick={() => setCount((c) => c + 1)}>点赞 {count}</button>
      </section>

      <h3>aria-live：动态播报</h3>
      <p>点击点赞后，下面这段文字会被读屏软件实时播报。</p>
      <p aria-live="polite" style={{ color: '#16a34a' }}>
        {count > 0 ? `已点赞 ${count} 次` : '尚未点赞'}
      </p>
    </div>
  )
}
