import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { AccessRequestsPage } from '../pages/AccessRequestsPage'
import { ApiKeysPage } from '../pages/ApiKeysPage'
import { ApprovalsPage } from '../pages/ApprovalsPage'
import { AuditLogsPage } from '../pages/AuditLogsPage'
import { CompliancePage } from '../pages/CompliancePage'
import { DepartmentsPage } from '../pages/DepartmentsPage'
import { IncidentsPage } from '../pages/IncidentsPage'
import { IntegrationsPage } from '../pages/IntegrationsPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { NotificationsPage } from '../pages/NotificationsPage'
import { OrganizationsPage } from '../pages/OrganizationsPage'
import { OverviewPage } from '../pages/OverviewPage'
import { RoleDetailPage } from '../pages/RoleDetailPage'
import { RolesPage } from '../pages/RolesPage'
import { SecurityDashboardPage } from '../pages/SecurityDashboardPage'
import { SecurityEventsPage } from '../pages/SecurityEventsPage'
import { SessionsPage } from '../pages/SessionsPage'
import { SettingsPage } from '../pages/SettingsPage'
import { SystemHealthPage } from '../pages/SystemHealthPage'
import { SystemStatusPage } from '../pages/SystemStatusPage'
import { TeamsPage } from '../pages/TeamsPage'
import { UnauthorizedPage } from '../pages/UnauthorizedPage'
import { UserDetailPage } from '../pages/UserDetailPage'
import { UserManagementPage } from '../pages/UserManagementPage'
import { ProtectedRoute } from './ProtectedRoute'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/403', element: <UnauthorizedPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <OverviewPage /> },
          { path: 'users', element: <UserManagementPage /> },
          { path: 'users/:userId', element: <UserDetailPage /> },
          { path: 'roles', element: <RolesPage /> },
          { path: 'roles/:roleId', element: <RoleDetailPage /> },
          { path: 'organizations', element: <OrganizationsPage /> },
          { path: 'departments', element: <DepartmentsPage /> },
          { path: 'teams', element: <TeamsPage /> },
          { path: 'access-requests', element: <AccessRequestsPage /> },
          { path: 'approvals', element: <ApprovalsPage /> },
          { path: 'security', element: <SecurityDashboardPage /> },
          { path: 'sessions', element: <SessionsPage /> },
          { path: 'security-events', element: <SecurityEventsPage /> },
          { path: 'incidents', element: <IncidentsPage /> },
          { path: 'audit-logs', element: <AuditLogsPage /> },
          { path: 'compliance', element: <CompliancePage /> },
          { path: 'api-keys', element: <ApiKeysPage /> },
          { path: 'integrations', element: <IntegrationsPage /> },
          { path: 'system-health', element: <SystemHealthPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'settings', element: <SettingsPage /> },
          { path: 'status', element: <SystemStatusPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
