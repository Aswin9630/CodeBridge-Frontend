import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    status: 'unknown',
    error: null,
  },
  reducers: {},
})

export default authSlice.reducer
