import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchMovies } from '../../api/movie'
import type { Movie } from '../../api/movie'

export type { Movie }

interface MovieState {
  list: Movie[]
  loading: boolean
  error: string | null
}

// createAsyncThunk 会自动派发 pending / fulfilled / rejected 三种 action
// thunkConfig 里的 signal 与请求取消联动（组件卸载 / 重复请求时中断）
export const getMovieData = createAsyncThunk('movie/getMovie', (_: void, { signal }) =>
  fetchMovies(signal),
)

export const movieSlice = createSlice({
  name: 'movie',
  initialState: {
    list: [],
    loading: false,
    error: null,
  } satisfies MovieState as MovieState,
  reducers: {},
  // thunk 生命周期 → state 三态迁移：pending 开启 loading，fulfilled 写入列表
  // rejected 记录错误信息（请求取消也会走到 rejected）
  extraReducers: (builder) => {
    builder
      .addCase(getMovieData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getMovieData.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(getMovieData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? null
      })
  },
})

export default movieSlice.reducer
