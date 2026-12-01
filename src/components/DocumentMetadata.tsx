import { useState } from 'react'

export default function DocumentMetadata() {
  const [page, setPage] = useState('home')

  return (
    <div>
      {page === 'home' ? (
        <>
          <title>首页 · React 学习手册</title>
          <meta name="description" content="这是首页的描述信息" />
        </>
      ) : (
        <>
          <title>个人中心 · React 学习手册</title>
          <meta name="description" content="这是个人中心的描述信息" />
        </>
      )}

      <h2>文档元信息</h2>
      <p>
        组件内直接写 <code>&lt;title&gt;</code> / <code>&lt;meta&gt;</code>， React 自动提升到{' '}
        <code>&lt;head&gt;</code>。
      </p>

      <nav>
        <button onClick={() => setPage('home')}>切换到首页</button>
        <button onClick={() => setPage('profile')}>切换到个人中心</button>
      </nav>

      <p>当前页面：{page === 'home' ? '🏠 首页' : '👤 个人中心'}</p>
      <p style={{ color: '#94a3b8' }}>提示：观察浏览器标签页标题，它会随页面切换而改变。</p>
    </div>
  )
}
