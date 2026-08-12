import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { departments, roles, users } from '../../mock/data'
import { Dialog } from '../ui/dialog'

type CommandPaletteProps = {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ onClose, open }: CommandPaletteProps) {
  const results = [
    ...users.slice(0, 5).map((user) => ({ group: 'Users', label: `${user.firstName} ${user.lastName}`, path: `/users/${user.id}` })),
    ...roles.slice(0, 4).map((role) => ({ group: 'Roles', label: role.name, path: `/roles/${role.id}` })),
    ...departments.slice(0, 4).map((department) => ({ group: 'Departments', label: department.name, path: '/departments' })),
    { group: 'Actions', label: 'Create User', path: '/users?create=true' },
    { group: 'Actions', label: 'Create API Key', path: '/api-keys' },
    { group: 'Actions', label: 'Open Security Center', path: '/security' },
    { group: 'Settings', label: 'Authentication Policies', path: '/settings' },
  ]
  return (
    <Dialog open={open} title="Command Palette" description="Search records and administrative actions." onClose={onClose}>
      <div className="relative">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input className="focus-ring h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-950" autoFocus placeholder="Type a command or record name..." />
      </div>
      <div className="mt-4 max-h-80 overflow-auto">
        {results.map((item) => (
          <Link key={`${item.group}-${item.label}`} to={item.path} onClick={onClose} className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-900">
            <span className="font-medium text-slate-800 dark:text-slate-100">{item.label}</span>
            <span className="text-xs text-slate-400">{item.group}</span>
          </Link>
        ))}
      </div>
    </Dialog>
  )
}
