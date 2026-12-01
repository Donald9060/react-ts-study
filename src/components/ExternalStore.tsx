import { useSyncExternalStore } from 'react'

// useSyncExternalStore 三件套之一 —— subscribe
// 订阅外部事件源（online/offline），事件触发时 React 会重新读取 snapshot 并对比
function subscribe(callback: () => void) {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)
  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}
// getSnapshot 必须返回稳定的值（同一次外部状态返回同一个引用/值）
// 每次返回新对象会导致无限重渲染
function getSnapshot() {
  return navigator.onLine
}
// SSR / 首帧水合时 navigator 不可用，提供固定的服务端快照
function getServerSnapshot() {
  return true
}

export default function ExternalStore() {
  const isOnline = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  return (
    <div>
      <h2>外部 Store 订阅（useSyncExternalStore）</h2>
      <p>订阅浏览器原生的 online / offline 事件，状态变化时自动重渲染。</p>

      <p>
        当前网络状态：
        <strong style={{ color: isOnline ? '#16a34a' : '#dc2626' }}>
          {isOnline ? '🟢 在线' : '🔴 离线'}
        </strong>
      </p>
      <p style={{ color: '#94a3b8' }}>提示：可在 DevTools → Network 切换「离线」来观察状态变化。</p>
    </div>
  )
}
