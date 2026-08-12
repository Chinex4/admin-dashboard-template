import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { useGetDepartmentsQuery } from '../services/baseApi'
import type { Department } from '../types/domain'

export function DepartmentsPage() {
  return <ResourceTablePage<Department> title="Departments" description="Department administration with heads, budget ownership, user counts, and risk classification." useQuery={useGetDepartmentsQuery} columns={[{ key: 'id', label: 'Department ID' }, { key: 'name', label: 'Department' }, { key: 'head', label: 'Head' }, { key: 'users', label: 'Users' }, { key: 'budgetOwner', label: 'Budget Owner' }, { key: 'risk', label: 'Risk', badge: true }]} />
}
