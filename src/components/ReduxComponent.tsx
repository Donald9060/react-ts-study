import { useSelector, useDispatch } from 'react-redux'
import { increment } from '../redux-store/features/counterSlice'
import { getMovieData } from '../redux-store/features/asyncSlice'
import type { RootState, AppDispatch } from '../redux-store'

export default function ReduxComponent() {
  const count = useSelector((state: RootState) => state.counter.value)
  const { list, loading, error } = useSelector((state: RootState) => state.movie)
  const dispatch = useDispatch<AppDispatch>()

  return (
    <>
      <div>count: {count}</div>
      <button
        onClick={() => {
          dispatch(increment({ num: 100 }))
        }}
      >
        increment
      </button>
      <button
        onClick={() => {
          dispatch(getMovieData())
        }}
      >
        getData
      </button>

      <h3>电影列表（异步数据）</h3>
      {loading && <p>加载中…</p>}
      {error && <p style={{ color: '#dc2626' }}>加载失败：{error}</p>}
      {!loading && !error && list.length > 0 && (
        <ul>
          {list.map((item) => (
            <li key={item.tvId}>{item.name}</li>
          ))}
        </ul>
      )}
    </>
  )
}
