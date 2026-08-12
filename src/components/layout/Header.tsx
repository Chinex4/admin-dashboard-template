import { Bell, CircleHelp, Command, LogOut, Moon, Search, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { logout } from '../../features/auth/authSlice'
import { setActiveOrganization, setGlobalSearch, setTheme } from '../../features/preferences/preferencesSlice'
import { useGetNotificationsQuery, useGetOrganizationsQuery } from '../../services/baseApi'
import { Button } from '../ui/button'
import { CommandPalette } from './CommandPalette'
import { MobileNav } from './MobileNav'

export function Header() {
  const [commandOpen, setCommandOpen] = useState(false)
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { activeOrganizationId, globalSearch, theme } = useAppSelector((state) => state.preferences)
  const user = useAppSelector((state) => state.auth.user)
  const { data: organizations = [] } = useGetOrganizationsQuery()
  const { data: notifications = [] } = useGetNotificationsQuery()
  const unread = notifications.filter((item) => !item.read).length
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="flex h-16 items-center gap-3 px-3 md:px-5">
        <MobileNav />
        <div className="hidden text-sm text-slate-500 dark:text-slate-400 md:block">Aegis / {location.pathname === '/' ? 'Overview' : location.pathname.slice(1).replaceAll('-', ' ')}</div>
        <select aria-label="Switch organization" value={activeOrganizationId} onChange={(event) => dispatch(setActiveOrganization(event.target.value))} className="focus-ring h-9 max-w-[170px] rounded-md border border-slate-300 bg-white px-2 text-sm dark:border-slate-700 dark:bg-slate-950 md:max-w-none">
          {organizations.map((organization) => (
            <option key={organization.id} value={organization.id}>
              {organization.name}
            </option>
          ))}
        </select>
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input value={globalSearch} onChange={(event) => dispatch(setGlobalSearch(event.target.value))} aria-label="Global search" placeholder="Search users, events, settings..." className="focus-ring h-9 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <Button type="button" variant="secondary" size="sm" onClick={() => setCommandOpen(true)}>
          <Command className="h-4 w-4" />
          <span className="hidden xl:inline">Cmd K</span>
        </Button>
        <span className="hidden items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Operational
        </span>
        <Button type="button" variant="ghost" size="icon" onClick={() => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'))} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <Button type="button" variant="ghost" size="icon" aria-label={`${unread} unread notifications`}>
          <Bell className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" aria-label="Help">
          <CircleHelp className="h-4 w-4" />
        </Button>
        <div className="hidden min-w-0 text-right xl:block">
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{user?.name}</p>
          <p className="truncate text-xs text-slate-500">{user?.role}</p>
        </div>
        <Button type="button" variant="ghost" size="icon" onClick={() => dispatch(logout())} aria-label="Logout">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </header>
  )
}
