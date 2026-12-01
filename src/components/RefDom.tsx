import { useRef } from 'react'
import type { ComponentPropsWithRef } from 'react'

// React 19：ref 作为普通 prop 直接传入，无需 forwardRef
function MyInput({ ref, ...props }: ComponentPropsWithRef<'input'>) {
  return <input {...props} ref={ref} />
}

export default function RefDom() {
  const inputRef = useRef<HTMLInputElement | null>(null)

  return (
    <>
      <MyInput ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  )
}
