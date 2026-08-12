import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetIncidentsQuery } from '../services/baseApi'
import type { Incident } from '../types/domain'

export function IncidentsPage() {
  return <ResourceTablePage<Incident> title="Incident Management" description="Incident handling with summary, timeline, evidence, affected resources, notes, and actions taken in the detail drawer." useQuery={useGetIncidentsQuery} columns={[{ key: 'id', label: 'Incident ID' }, { key: 'title', label: 'Title' }, { key: 'severity', label: 'Severity', badge: true }, { key: 'investigator', label: 'Assigned Investigator' }, { key: 'reportedBy', label: 'Reported By' }, { key: 'created', label: 'Created' }, { key: 'status', label: 'Status', badge: true }, { key: 'affectedUsers', label: 'Affected Users' }]} />
}
