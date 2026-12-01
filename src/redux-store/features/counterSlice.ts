import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state, { payload }: PayloadAction<{ num?: number } | undefined>) => {
      state.value += payload?.num ?? 1
    },
  },
})

export const { increment } = counterSlice.actions

export default counterSlice.reducer
