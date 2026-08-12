import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetSecurityEventsQuery } from '../services/baseApi'
import type { SecurityEvent } from '../types/domain'

export function SecurityEventsPage() {
  return <ResourceTablePage<SecurityEvent> title="Security Events" description="Security event triage with severity, source, device, location, detection status, and JSON-like detail inspection." useQuery={useGetSecurityEventsQuery} columns={[{ key: 'id', label: 'Event ID' }, { key: 'event', label: 'Event' }, { key: 'user', label: 'User' }, { key: 'ip', label: 'IP Address' }, { key: 'location', label: 'Location' }, { key: 'device', label: 'Device' }, { key: 'severity', label: 'Severity', badge: true }, { key: 'source', label: 'Detection Source' }, { key: 'time', label: 'Time' }, { key: 'status', label: 'Status', badge: true }]} />
}
