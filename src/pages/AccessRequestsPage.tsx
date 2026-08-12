import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetAccessRequestsQuery } from '../services/baseApi'
import type { AccessRequest } from '../types/domain'

export function AccessRequestsPage() {
  return <ResourceTablePage<AccessRequest> title="Access Requests" description="Review access requests with requester context, requested permissions, risk assessment, approval chain, and timeline detail drawers." useQuery={useGetAccessRequestsQuery} columns={[{ key: 'id', label: 'Request ID' }, { key: 'requester', label: 'Requester' }, { key: 'requestedRole', label: 'Requested Role' }, { key: 'resource', label: 'Resource' }, { key: 'reason', label: 'Reason' }, { key: 'requestedDate', label: 'Requested Date' }, { key: 'duration', label: 'Duration' }, { key: 'approver', label: 'Approver' }, { key: 'risk', label: 'Risk Level', badge: true }, { key: 'status', label: 'Status', badge: true }]} />
}
