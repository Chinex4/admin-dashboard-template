import { Menu, Shield } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { Drawer } from '../ui/drawer'
import { navigationSections } from '../navigation/navigationItems'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Button type="button" variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open navigation">
        <Menu className="h-5 w-5" />
      </Button>
      <Shield className="h-5 w-5 text-blue-700 dark:text-blue-400" />
      <Drawer open={open} title="Navigation" onClose={() => setOpen(false)}>
        <nav className="grid gap-4">
          {navigationSections.map((section) => (
            <div key={section.title}>
              <p className="mb-2 text-xs font-semibold uppercase text-slate-400">{section.title}</p>
              <div className="grid gap-1">
                {section.items.map((item) => (
                  <Link key={item.path} to={item.path} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </Drawer>
    </div>
  )
}
