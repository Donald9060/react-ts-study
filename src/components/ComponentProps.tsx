import type { ReactNode } from 'react'
import style from '../assets/styles/text.module.css'

function ChildComponent({ text = 'Default text' }: { text?: string }) {
  return <p>{text}</p>
}

function SpreadSyntax(props: { className?: string }) {
  return <div {...props}>使用 JSX 展开语法传递 props, 但是不推荐这么做</div>
}

function ChildComponentJsx({ children }: { children: ReactNode }) {
  return <h1>{children}</h1>
}

export default function ComponentProps() {
  return (
    <div>
      <ChildComponent text="给 prop 指定一个默认值" />
      <ChildComponent />
      <SpreadSyntax className={style.green} />
      <ChildComponentJsx>
        <ChildComponent text="给 prop 指定一个默认值" />
      </ChildComponentJsx>
    </div>
  )
}
