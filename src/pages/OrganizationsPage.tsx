import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetDepartmentsQuery } from '../services/baseApi'
import type { Department } from '../types/domain'

export function OrganizationsPage() {
  return <ResourceTablePage<Department> title="Organizations" description="Organization-scoped administrative view with regional status, ownership, and department-level operational risk." useQuery={useGetDepartmentsQuery} columns={[{ key: 'id', label: 'Org Ref' }, { key: 'name', label: 'Organization Unit' }, { key: 'head', label: 'Executive Owner' }, { key: 'users', label: 'Users' }, { key: 'budgetOwner', label: 'Budget Owner' }, { key: 'risk', label: 'Risk', badge: true }]} />
}
