import { use, Suspense, useState, createContext } from 'react'

interface UserInfo {
  name: string
  age: number
  role: string
}

function fetchUser() {
  return new Promise<UserInfo>((resolve) => {
    setTimeout(() => resolve({ name: '小明', age: 28, role: '前端工程师' }), 1200)
  })
}

// 模块级缓存：整个应用生命周期只发起一次请求
// Suspense 反复重渲染 / 组件重复挂载时复用同一个 promise
let userPromise: Promise<UserInfo> | null = null

function getUserPromise() {
  userPromise ??= fetchUser()
  return userPromise
}

function UserProfile() {
  const user = use(getUserPromise())
  return (
    <div>
      <p>
        👤 {user.name}（{user.age} 岁）
      </p>
      <p>💼 {user.role}</p>
    </div>
  )
}

const ThemeContext = createContext('light')

// use() 允许在条件分支中调用 —— 这是它区别于普通 Hook（不能条件调用）的地方
function ThemedText({ enabled }: { enabled: boolean }) {
  const theme = enabled ? use(ThemeContext) : '未读取'
  return (
    <p>
      当前主题（{enabled ? '条件读取' : '未读取'}）：{theme}
    </p>
  )
}

export default function Use() {
  const [theme, setTheme] = useState('light')
  const [enabled, setEnabled] = useState(true)

  return (
    <ThemeContext value={theme}>
      <div>
        <h2>use() Hook</h2>
        <p>读取 Promise（需 Suspense）与 Context，且可在条件语句中调用。</p>

        <h3>1. 读取 Promise</h3>
        <Suspense fallback={<p>⏳ 加载用户信息…</p>}>
          <UserProfile />
        </Suspense>

        <h3>2. 条件式读取 Context</h3>
        <ThemedText enabled={enabled} />
        <label style={{ display: 'block', marginBottom: 8 }}>
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />{' '}
          读取 Context
        </label>
        <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
          切换主题（当前：{theme}）
        </button>
      </div>
    </ThemeContext>
  )
}
