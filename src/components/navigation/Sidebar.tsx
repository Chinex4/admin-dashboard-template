import { NavLink } from 'react-router-dom'
import { Shield, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleSidebar } from '../../features/preferences/preferencesSlice'
import { cn } from '../../utils/cn'
import { Button } from '../ui/button'
import { navigationSections } from './navigationItems'

export function Sidebar() {
  const collapsed = useAppSelector((state) => state.preferences.sidebarCollapsed)
  const dispatch = useAppDispatch()
  return (
    <aside className={cn('hidden border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:flex lg:flex-col', collapsed ? 'w-20' : 'w-72')}>
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-blue-700 text-white dark:bg-blue-400 dark:text-slate-950">
            <Shield className="h-5 w-5" />
          </span>
          {!collapsed && <span className="truncate text-sm font-semibold text-slate-950 dark:text-slate-50">Aegis Control Center</span>}
        </div>
        <Button type="button" variant="ghost" size="icon" onClick={() => dispatch(toggleSidebar())} aria-label="Toggle sidebar">
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navigationSections.map((section) => (
          <div key={section.title} className="mb-5">
            {!collapsed && <p className="mb-2 px-2 text-[11px] font-semibold uppercase text-slate-400">{section.title}</p>}
            <div className="grid gap-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  title={item.label}
                  className={({ isActive }) =>
                    cn(
                      'focus-ring flex h-9 items-center gap-3 rounded-md px-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900',
                      isActive && 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
                      collapsed && 'justify-center',
                    )
                  }
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  )
}
