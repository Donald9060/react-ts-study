import { useEffect } from 'react'
import { shallow } from 'zustand/shallow'
import {
  useBearStore,
  useFishStore,
  usePersonStore,
  useSubscribeStore,
  usePersistDataStore,
} from '../zustand-store'

export default function ZustandComponent() {
  const bears = useBearStore((state) => state.bears)
  const personName = usePersonStore((state) => state.person.name)
  const subscribeName = useSubscribeStore((state) => state.name)
  const subscribeAge = useSubscribeStore((state) => state.age)
  const fishes = usePersistDataStore((state) => state.fishes)

  return (
    <>
      <h1>{bears}</h1>
      <h1>personName: {personName}</h1>
      <h1>subscribeName: {subscribeName}</h1>
      <h1>subscribeAge: {subscribeAge}</h1>
      <h1>fishes: {fishes}</h1>
      <Controls />
      <FetchFishies />
      <UpdatePerson />
      <Subscribe />
      <PersistData />
    </>
  )
}

function Controls() {
  const increasePopulation = useBearStore((state) => state.increasePopulation)
  const removeAllBears = useBearStore((state) => state.removeAllBears)
  return (
    <>
      <button onClick={increasePopulation}>one up</button>
      <button onClick={removeAllBears}>remove all bears</button>
    </>
  )
}

function FetchFishies() {
  const fetchFishies = useFishStore((state) => state.fetchFishies)
  const fishies = useFishStore((state) => state.fishies)
  const loading = useFishStore((state) => state.loading)
  const error = useFishStore((state) => state.error)
  return (
    <div>
      <button onClick={() => void fetchFishies()} disabled={loading}>
        {loading ? 'fetching…' : 'fetch'}
      </button>
      {error && <p style={{ color: '#dc2626' }}>拉取失败：{error}</p>}
      {fishies.length > 0 && (
        <p>
          拉取到 {fishies.length} 条数据：
          {fishies
            .slice(0, 3)
            .map((f) => f.name)
            .join('、')}
          {fishies.length > 3 ? ' …' : ''}
        </p>
      )}
    </div>
  )
}

function UpdatePerson() {
  const setPerson = usePersonStore((state) => state.setPerson)
  return <button onClick={() => setPerson('Tom')}>set person</button>
}

function Subscribe() {
  useEffect(() => {
    const unsubscribe = useSubscribeStore.subscribe(
      (state) => [state.name, state.age],
      ([name, age], [prevName, prevAge]) => {
        console.info(`${prevName} → ${name}, ${prevAge} → ${age}`)
      },
      {
        fireImmediately: true,
        equalityFn: shallow,
      },
    )
    return unsubscribe
  }, [])
  return (
    <>
      <button onClick={() => useSubscribeStore.setState({ name: '小黑' })}>set name</button>
      <button onClick={() => useSubscribeStore.setState({ age: 18 })}>set age</button>
    </>
  )
}

function PersistData() {
  const addFish = usePersistDataStore((state) => state.addFish)
  return (
    <>
      <button onClick={addFish}>add a fish</button>
      <button onClick={() => usePersistDataStore.setState({ fishes: 0 })}>remove fish</button>
    </>
  )
}
