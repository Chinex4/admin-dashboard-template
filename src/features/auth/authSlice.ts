import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type AuthState = {
  isAuthenticated: boolean
  user: { name: string; email: string; role: string } | null
}

const stored = localStorage.getItem('aegis.auth')
const initialState: AuthState = stored
  ? (JSON.parse(stored) as AuthState)
  : { isAuthenticated: false, user: null }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ email: string }>) {
      state.isAuthenticated = true
      state.user = {
        name: 'Amara Okafor',
        email: action.payload.email,
        role: 'Super Administrator',
      }
      localStorage.setItem('aegis.auth', JSON.stringify(state))
    },
    logout(state) {
      state.isAuthenticated = false
      state.user = null
      localStorage.setItem('aegis.auth', JSON.stringify(state))
    },
  },
})

export const { login, logout } = authSlice.actions
export const authReducer = authSlice.reducer
