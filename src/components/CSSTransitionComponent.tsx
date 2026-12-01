import { useState } from 'react'

export default function CSSTransitionComponent() {
  const [inProp, setInProp] = useState(false)

  return (
    <section>
      <h2>CSS Transition</h2>
      <p>只切换 class，进/出场完全交给 CSS transition 处理。</p>
      <div className={inProp ? 'my-node-enter' : 'my-node-exit'}>CSSTransition</div>
      <button type="button" onClick={() => setInProp((prev) => !prev)}>
        {inProp ? 'Click to Exit' : 'Click to Enter'}
      </button>
    </section>
  )
}
