import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

const ThemeContext = createContext<string | null>(null)

function Form() {
  return (
    <Panel title="Welcome">
      <Button>Sign up</Button>
      <Button>Log in</Button>
    </Panel>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  const theme = useContext(ThemeContext)
  const className = theme
  return (
    <section className={className ?? undefined}>
      <h1>{title}</h1>
      {children}
    </section>
  )
}

function Button({ children }: { children: ReactNode }) {
  const theme = useContext(ThemeContext)
  const className = theme
  return <button className={className ?? undefined}>{children}</button>
}

export default function Context() {
  const [theme, setTheme] = useState('dark')

  return (
    <ThemeContext.Provider value={theme}>
      <Form />
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Toggle theme</button>
    </ThemeContext.Provider>
  )
}
