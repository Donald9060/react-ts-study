import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './features/counterSlice'
import movieReducer from './features/asyncSlice'

export function makeStore() {
  return configureStore({
    reducer: {
      counter: counterReducer,
      movie: movieReducer,
    },
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

const store = makeStore()

export default store
