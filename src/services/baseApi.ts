import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import type {
  AccessRequest,
  ApiKey,
  Approval,
  AuditEvent,
  ComplianceControl,
  CreateUserInput,
  Department,
  HealthService,
  Incident,
  Integration,
  NotificationItem,
  Organization,
  PaginatedResponse,
  Permission,
  QueryParams,
  Role,
  SecurityEvent,
  Session,
  User,
} from '../types/domain'
import {
  accessRequests,
  apiKeys,
  approvals,
  auditEvents,
  complianceControls,
  departments,
  healthServices,
  incidents,
  integrations,
  notifications,
  organizations,
  permissions,
  roles,
  securityEvents,
  sessions,
  users,
} from '../mock/data'

type ErrorShape = { status: number; data: { message: string } }

let userStore = [...users]
let accessRequestStore = [...accessRequests]
let approvalStore = [...approvals]
let sessionStore = [...sessions]
let apiKeyStore = [...apiKeys]
let notificationStore = [...notifications]

export const baseApi = createApi({
  reducerPath: 'aegisApi',
  baseQuery: fakeBaseQuery<ErrorShape>(),
  tagTypes: [
    'Users',
    'Roles',
    'Permissions',
    'Departments',
    'Organizations',
    'AccessRequests',
    'Approvals',
    'AuditLogs',
    'Sessions',
    'SecurityEvents',
    'Incidents',
    'Compliance',
    'ApiKeys',
    'Integrations',
    'SystemHealth',
    'Notifications',
  ],
  endpoints: (builder) => ({
    getUsers: builder.query<PaginatedResponse<User>, QueryParams>({
      queryFn: async (params) => ok(paginate(userStore, params)),
      providesTags: ['Users'],
    }),
    getUser: builder.query<User | undefined, string>({
      queryFn: async (id) => ok(userStore.find((user) => user.id === id)),
      providesTags: ['Users'],
    }),
    createUser: builder.mutation<User, CreateUserInput>({
      queryFn: async (input) => {
        const organization = organizations.find((item) => item.name === input.organization) ?? organizations[0]
        const user: User = {
          id: `USR-${Math.floor(9000 + Math.random() * 999)}`,
          firstName: input.firstName,
          lastName: input.lastName,
          email: input.email,
          phone: input.phone,
          avatar: `${input.firstName[0]}${input.lastName[0]}`,
          role: input.role,
          department: input.department,
          organization: input.organization,
          organizationId: organization.id,
          jobTitle: input.jobTitle,
          manager: input.manager,
          authMethod: input.authMethod,
          mfa: input.requireMfa,
          status: input.sendInvitation ? 'Invited' : 'Active',
          risk: 'Low',
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          location: 'Lagos, NG',
        }
        userStore = [user, ...userStore]
        return ok(user)
      },
      invalidatesTags: ['Users'],
    }),
    updateUserStatus: builder.mutation<User | undefined, { id: string; status: User['status'] }>({
      queryFn: async ({ id, status }) => {
        userStore = userStore.map((user) => (user.id === id ? { ...user, status } : user))
        return ok(userStore.find((user) => user.id === id))
      },
      invalidatesTags: ['Users', 'AuditLogs'],
    }),
    getRoles: builder.query<PaginatedResponse<Role>, QueryParams>({
      queryFn: async (params) => ok(paginate(roles, params)),
      providesTags: ['Roles'],
    }),
    getPermissions: builder.query<Permission[], void>({
      queryFn: async () => ok(permissions),
      providesTags: ['Permissions'],
    }),
    getDepartments: builder.query<PaginatedResponse<Department>, QueryParams>({
      queryFn: async (params) => ok(paginate(departments, params)),
      providesTags: ['Departments'],
    }),
    getOrganizations: builder.query<Organization[], void>({
      queryFn: async () => ok(organizations),
      providesTags: ['Organizations'],
    }),
    getAccessRequests: builder.query<PaginatedResponse<AccessRequest>, QueryParams>({
      queryFn: async (params) => ok(paginate(accessRequestStore, params)),
      providesTags: ['AccessRequests'],
    }),
    decideAccessRequest: builder.mutation<AccessRequest | undefined, { id: string; status: AccessRequest['status'] }>({
      queryFn: async ({ id, status }) => {
        accessRequestStore = accessRequestStore.map((item) => (item.id === id ? { ...item, status } : item))
        return ok(accessRequestStore.find((item) => item.id === id))
      },
      invalidatesTags: ['AccessRequests', 'Approvals', 'AuditLogs'],
    }),
    getApprovals: builder.query<PaginatedResponse<Approval>, QueryParams>({
      queryFn: async (params) => ok(paginate(approvalStore, params)),
      providesTags: ['Approvals'],
    }),
    decideApproval: builder.mutation<Approval | undefined, { id: string; status: Approval['status'] }>({
      queryFn: async ({ id, status }) => {
        approvalStore = approvalStore.map((item) => (item.id === id ? { ...item, status } : item))
        return ok(approvalStore.find((item) => item.id === id))
      },
      invalidatesTags: ['Approvals', 'AuditLogs'],
    }),
    getAuditLogs: builder.query<PaginatedResponse<AuditEvent>, QueryParams>({
      queryFn: async (params) => ok(paginate(auditEvents, params)),
      providesTags: ['AuditLogs'],
    }),
    getSessions: builder.query<PaginatedResponse<Session>, QueryParams & { userId?: string }>({
      queryFn: async (params) => ok(paginate(params.userId ? sessionStore.filter((item) => item.userId === params.userId) : sessionStore, params)),
      providesTags: ['Sessions'],
    }),
    revokeSession: builder.mutation<Session | undefined, string>({
      queryFn: async (id) => {
        sessionStore = sessionStore.map((item) => (item.id === id ? { ...item, status: 'Revoked' } : item))
        return ok(sessionStore.find((item) => item.id === id))
      },
      invalidatesTags: ['Sessions', 'AuditLogs'],
    }),
    getSecurityEvents: builder.query<PaginatedResponse<SecurityEvent>, QueryParams>({
      queryFn: async (params) => ok(paginate(securityEvents, params)),
      providesTags: ['SecurityEvents'],
    }),
    getIncidents: builder.query<PaginatedResponse<Incident>, QueryParams>({
      queryFn: async (params) => ok(paginate(incidents, params)),
      providesTags: ['Incidents'],
    }),
    getComplianceControls: builder.query<PaginatedResponse<ComplianceControl>, QueryParams>({
      queryFn: async (params) => ok(paginate(complianceControls, params)),
      providesTags: ['Compliance'],
    }),
    getApiKeys: builder.query<PaginatedResponse<ApiKey>, QueryParams>({
      queryFn: async (params) => ok(paginate(apiKeyStore, params)),
      providesTags: ['ApiKeys'],
    }),
    createApiKey: builder.mutation<{ key: ApiKey; secret: string }, { name: string; owner: string; scope: string }>({
      queryFn: async (input) => {
        const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
        const key: ApiKey = {
          id: `KEY-${Math.floor(900 + Math.random() * 99)}`,
          name: input.name,
          prefix: `ag_live_••••••••••${suffix}`,
          owner: input.owner,
          scope: input.scope,
          created: new Date().toISOString(),
          lastUsed: 'Never',
          expiration: new Date(Date.now() + 90 * 86_400_000).toISOString(),
          status: 'Active',
        }
        apiKeyStore = [key, ...apiKeyStore]
        return ok({ key, secret: `ag_live_${Math.random().toString(36).slice(2)}${suffix}` })
      },
      invalidatesTags: ['ApiKeys', 'AuditLogs'],
    }),
    revokeApiKey: builder.mutation<ApiKey | undefined, string>({
      queryFn: async (id) => {
        apiKeyStore = apiKeyStore.map((item) => (item.id === id ? { ...item, status: 'Revoked' } : item))
        return ok(apiKeyStore.find((item) => item.id === id))
      },
      invalidatesTags: ['ApiKeys', 'AuditLogs'],
    }),
    getIntegrations: builder.query<Integration[], void>({
      queryFn: async () => ok(integrations),
      providesTags: ['Integrations'],
    }),
    getSystemHealth: builder.query<HealthService[], void>({
      queryFn: async () => ok(healthServices),
      providesTags: ['SystemHealth'],
    }),
    getNotifications: builder.query<NotificationItem[], void>({
      queryFn: async () => ok(notificationStore),
      providesTags: ['Notifications'],
    }),
    markNotificationsRead: builder.mutation<NotificationItem[], void>({
      queryFn: async () => {
        notificationStore = notificationStore.map((item) => ({ ...item, read: true }))
        return ok(notificationStore)
      },
      invalidatesTags: ['Notifications'],
    }),
  }),
})

export const {
  useCreateApiKeyMutation,
  useCreateUserMutation,
  useDecideAccessRequestMutation,
  useDecideApprovalMutation,
  useGetAccessRequestsQuery,
  useGetApiKeysQuery,
  useGetApprovalsQuery,
  useGetAuditLogsQuery,
  useGetComplianceControlsQuery,
  useGetDepartmentsQuery,
  useGetIncidentsQuery,
  useGetIntegrationsQuery,
  useGetNotificationsQuery,
  useGetOrganizationsQuery,
  useGetPermissionsQuery,
  useGetRolesQuery,
  useGetSecurityEventsQuery,
  useGetSessionsQuery,
  useGetSystemHealthQuery,
  useGetUserQuery,
  useGetUsersQuery,
  useMarkNotificationsReadMutation,
  useRevokeApiKeyMutation,
  useRevokeSessionMutation,
  useUpdateUserStatusMutation,
} = baseApi

async function ok<T>(data: T) {
  await new Promise((resolve) => setTimeout(resolve, 260 + Math.random() * 420))
  if (Math.random() < 0.015) {
    return { error: { status: 503, data: { message: 'Temporary control-plane API degradation. Retry the request.' } } }
  }
  return { data }
}

function paginate<T extends Record<string, unknown>>(records: T[], params: QueryParams = {}): PaginatedResponse<T> {
  const page = params.page ?? 1
  const pageSize = params.pageSize ?? 10
  const search = params.search?.toLowerCase().trim()
  let result = [...records]
  if (search) {
    result = result.filter((record) => Object.values(record).some((value) => String(value).toLowerCase().includes(search)))
  }
  Object.entries(params.filters ?? {}).forEach(([key, value]) => {
    if (value && value !== 'All') {
      result = result.filter((record) => String(record[key]).toLowerCase() === value.toLowerCase())
    }
  })
  if (params.sortBy) {
    result.sort((left, right) => {
      const first = String(left[params.sortBy!] ?? '')
      const second = String(right[params.sortBy!] ?? '')
      return params.sortDir === 'desc' ? second.localeCompare(first) : first.localeCompare(second)
    })
  }
  const total = result.length
  const start = (page - 1) * pageSize
  return { data: result.slice(start, start + pageSize), total, page, pageSize }
}
