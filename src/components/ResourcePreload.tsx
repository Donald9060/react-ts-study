import { preload, preconnect } from 'react-dom'
import bg from '../assets/images/bg.png'

export default function ResourcePreload() {
  preconnect('https://cdn.jsdelivr.net')
  preload(bg, { as: 'image' })

  return (
    <div>
      <h2>资源预加载</h2>
      <p>
        使用 <code>preload</code> / <code>preconnect</code> 提前准备关键资源，提升首屏性能。
      </p>

      <h3>两个 API 的作用</h3>
      <ul>
        <li>
          <code>preconnect(origin)</code>：提前完成 DNS / TCP / TLS 连接，参数是 origin 而不是路径。
        </li>
        <li>
          <code>preload(href, {'{ as }'})</code>：按高优先级预加载字体、样式、图片。
        </li>
      </ul>

      <h3>异步脚本</h3>
      <p>
        React 19 也支持在组件里直接渲染 <code>&lt;script async src=...&gt;</code>： 会被提升到{' '}
        <code>&lt;head&gt;</code>，自动去重，多次渲染同一 src 也只插入一次。
      </p>
      <img
        src={bg}
        alt="示例图片"
        width={320}
        style={{ marginTop: 8, borderRadius: 8, maxWidth: '100%', height: 'auto' }}
      />
      <p style={{ color: '#94a3b8' }}>
        打开 DevTools → Elements，查看 <code>&lt;head&gt;</code> 中由本示例注入的 preconnect /
        preload 标签。
      </p>
    </div>
  )
}
