import { Search } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/shared/PageHeader'
import { StatusBadge } from '../components/shared/StatusBadge'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { useGetNotificationsQuery, useMarkNotificationsReadMutation } from '../services/baseApi'

export function NotificationsPage() {
  const [search, setSearch] = useState('')
  const { data = [] } = useGetNotificationsQuery()
  const [markRead] = useMarkNotificationsReadMutation()
  const filtered = data.filter((item) => `${item.title} ${item.detail} ${item.category}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="grid gap-5">
      <PageHeader title="Notifications" description="Security, access, approval, system, compliance, and account notifications with read state and filtering." actions={<Button type="button" onClick={() => markRead()}>Mark all as read</Button>} />
      <div className="relative max-w-lg"><Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" /><Input aria-label="Search notifications" className="pl-9" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search notifications..." /></div>
      <section className="grid gap-2">
        {filtered.map((notification) => (
          <Card key={notification.id} className="p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div><p className="font-semibold">{notification.title}</p><p className="text-sm text-slate-500">{notification.detail} · {new Date(notification.time).toLocaleString()}</p></div>
              <div className="flex gap-2"><StatusBadge value={notification.category} /><StatusBadge value={notification.read ? 'Read' : 'Unread'} /></div>
            </div>
          </Card>
        ))}
      </section>
    </div>
  )
}
