import { Outlet } from 'react-router-dom'
import { Sidebar } from '../navigation/Sidebar'
import { Header } from './Header'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Header />
        <main className="mx-auto w-full max-w-[1800px] px-3 py-5 md:px-5">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
