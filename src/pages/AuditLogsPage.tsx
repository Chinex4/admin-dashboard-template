import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetAuditLogsQuery } from '../services/baseApi'
import type { AuditEvent } from '../types/domain'

export function AuditLogsPage() {
  return <ResourceTablePage<AuditEvent> title="Audit Logs" description="Immutable audit viewer with searchable events, advanced filters, actor context, resource changes, outcome, and redacted JSON history." useQuery={useGetAuditLogsQuery} columns={[{ key: 'timestamp', label: 'Timestamp' }, { key: 'actor', label: 'Actor' }, { key: 'action', label: 'Action' }, { key: 'resource', label: 'Resource' }, { key: 'resourceId', label: 'Resource ID' }, { key: 'ip', label: 'IP Address' }, { key: 'location', label: 'Location' }, { key: 'userAgent', label: 'User Agent' }, { key: 'outcome', label: 'Outcome', badge: true }]} />
}
