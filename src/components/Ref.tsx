import { useRef, useEffect } from 'react'
export default function Ref() {
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (intervalRef.current != null) clearInterval(intervalRef.current)
    }
  }, [])

  function handleStartClick() {
    if (intervalRef.current != null) return
    const intervalId = setInterval(() => {
      console.info('intervalId', intervalId)
    }, 1000)
    intervalRef.current = intervalId
  }

  function handleStopClick() {
    if (intervalRef.current != null) clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  return (
    <>
      <button onClick={handleStartClick}>Start</button>
      <button onClick={handleStopClick}>Stop</button>
    </>
  )
}
