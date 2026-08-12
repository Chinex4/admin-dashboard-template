import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetSessionsQuery } from '../services/baseApi'
import type { Session } from '../types/domain'

export function SessionsPage() {
  return <ResourceTablePage<Session> title="Login Sessions" description="Active and historical sessions with device, browser, operating system, network, location, activity, and revocation status." useQuery={useGetSessionsQuery} columns={[{ key: 'id', label: 'Session ID' }, { key: 'user', label: 'User' }, { key: 'device', label: 'Device' }, { key: 'browser', label: 'Browser' }, { key: 'os', label: 'Operating System' }, { key: 'ip', label: 'IP' }, { key: 'location', label: 'Location' }, { key: 'status', label: 'Status', badge: true }]} />
}
