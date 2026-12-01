import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext('light')

function ThemedCard() {
  const theme = useContext(ThemeContext)
  const isDark = theme === 'dark'
  return (
    <section
      style={{
        background: isDark ? '#1e293b' : '#f8fafc',
        color: isDark ? '#f1f5f9' : '#0f172a',
        borderRadius: 10,
        padding: 16,
        border: '1px solid #e2e8f0',
      }}
    >
      我是一张主题卡片，当前主题：<strong>{theme}</strong>
    </section>
  )
}

export default function ContextProvider() {
  const [theme, setTheme] = useState('light')

  return (
    <div>
      <h2>Context 作为 Provider</h2>
      <p>
        React 19 可直接写 <code>&lt;Context value=...</code>，无需 <code>.Provider</code>。
      </p>

      <ThemeContext value={theme}>
        <ThemedCard />
      </ThemeContext>

      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>切换主题</button>
    </div>
  )
}
