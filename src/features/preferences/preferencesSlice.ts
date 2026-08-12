import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type PreferencesState = {
  activeOrganizationId: string
  sidebarCollapsed: boolean
  theme: 'light' | 'dark'
  globalSearch: string
  notificationsEnabled: boolean
  sessionTimeout: number
}

const stored = localStorage.getItem('aegis.preferences')
const initialState: PreferencesState = stored
  ? (JSON.parse(stored) as PreferencesState)
  : {
      activeOrganizationId: 'org-001',
      sidebarCollapsed: false,
      theme: 'light',
      globalSearch: '',
      notificationsEnabled: true,
      sessionTimeout: 30,
    }

document.documentElement.classList.toggle('dark', initialState.theme === 'dark')

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    setActiveOrganization(state, action: PayloadAction<string>) {
      state.activeOrganizationId = action.payload
      persist(state)
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed
      persist(state)
    },
    setTheme(state, action: PayloadAction<'light' | 'dark'>) {
      state.theme = action.payload
      document.documentElement.classList.toggle('dark', action.payload === 'dark')
      persist(state)
    },
    setGlobalSearch(state, action: PayloadAction<string>) {
      state.globalSearch = action.payload
      persist(state)
    },
    setNotificationsEnabled(state, action: PayloadAction<boolean>) {
      state.notificationsEnabled = action.payload
      persist(state)
    },
    setSessionTimeout(state, action: PayloadAction<number>) {
      state.sessionTimeout = action.payload
      persist(state)
    },
  },
})

function persist(state: PreferencesState) {
  localStorage.setItem('aegis.preferences', JSON.stringify(state))
}

export const {
  setActiveOrganization,
  setGlobalSearch,
  setNotificationsEnabled,
  setSessionTimeout,
  setTheme,
  toggleSidebar,
} = preferencesSlice.actions
export const preferencesReducer = preferencesSlice.reducer
