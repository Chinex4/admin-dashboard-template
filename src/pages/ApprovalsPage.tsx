import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetApprovalsQuery } from '../services/baseApi'
import type { Approval } from '../types/domain'

export function ApprovalsPage() {
  return <ResourceTablePage<Approval> title="Approval Workflows" description="Multi-stage administrative approvals spanning access, finance, user changes, security, API access, and configuration operations." useQuery={useGetApprovalsQuery} columns={[{ key: 'id', label: 'Approval ID' }, { key: 'category', label: 'Category' }, { key: 'requester', label: 'Requester' }, { key: 'action', label: 'Action Requested' }, { key: 'risk', label: 'Risk', badge: true }, { key: 'requestedDate', label: 'Requested Date' }, { key: 'justification', label: 'Business Justification' }, { key: 'stage', label: 'Approval Stage' }, { key: 'status', label: 'Status', badge: true }]} />
}
