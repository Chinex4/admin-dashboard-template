export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical'
export type AccountStatus = 'Active' | 'Invited' | 'Suspended' | 'Locked' | 'Deactivated'
export type AuthMethod = 'Password' | 'Google SSO' | 'Microsoft SSO' | 'Okta' | 'SAML' | 'Passkey'
export type Severity = 'Informational' | 'Low' | 'Medium' | 'High' | 'Critical'
export type QueryParams = {
  page?: number
  pageSize?: number
  search?: string
  sortBy?: string
  sortDir?: 'asc' | 'desc'
  filters?: Record<string, string>
}

export type PaginatedResponse<T> = {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export type Organization = {
  id: string
  name: string
  region: string
  users: number
  status: 'Active' | 'Review' | 'Suspended'
}

export type Department = {
  id: string
  name: string
  organizationId: string
  head: string
  users: number
  budgetOwner: string
  risk: RiskLevel
}

export type Role = {
  id: string
  name: string
  description: string
  users: number
  permissionCount: number
  type: 'System' | 'Custom'
  updatedAt: string
}

export type Permission = {
  id: string
  module: string
  code: string
  description: string
}

export type User = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  avatar: string
  role: string
  department: string
  organization: string
  organizationId: string
  jobTitle: string
  manager: string
  authMethod: AuthMethod
  mfa: boolean
  status: AccountStatus
  risk: RiskLevel
  lastLogin: string
  createdAt: string
  location: string
}

export type CreateUserInput = {
  firstName: string
  lastName: string
  email: string
  phone: string
  organization: string
  department: string
  jobTitle: string
  role: string
  manager: string
  authMethod: AuthMethod
  requireMfa: boolean
  sendInvitation: boolean
}

export type Session = {
  id: string
  userId: string
  user: string
  device: string
  browser: string
  os: string
  ip: string
  location: string
  started: string
  lastActivity: string
  status: 'Active' | 'Expired' | 'Revoked'
}

export type AccessRequest = {
  id: string
  requester: string
  requestedRole: string
  resource: string
  reason: string
  requestedDate: string
  duration: string
  approver: string
  risk: RiskLevel
  status: 'Pending' | 'Approved' | 'Rejected' | 'Expired' | 'Revoked'
}

export type Approval = {
  id: string
  category: 'Access' | 'Finance' | 'User Changes' | 'Security' | 'API Access' | 'Configuration'
  requester: string
  action: string
  risk: RiskLevel
  requestedDate: string
  justification: string
  stage: string
  status: 'Pending' | 'Approved' | 'Rejected'
}

export type AuditEvent = {
  id: string
  timestamp: string
  actor: string
  action: string
  resource: string
  resourceId: string
  changes: { before: Record<string, string>; after: Record<string, string> }
  ip: string
  location: string
  userAgent: string
  outcome: 'Success' | 'Failure' | 'Denied'
}

export type SecurityEvent = {
  id: string
  event: string
  user: string
  ip: string
  location: string
  device: string
  severity: Severity
  source: string
  time: string
  status: 'New' | 'Investigating' | 'Resolved' | 'Dismissed'
}

export type Incident = {
  id: string
  title: string
  severity: RiskLevel
  investigator: string
  reportedBy: string
  created: string
  status: 'Open' | 'Investigating' | 'Contained' | 'Resolved' | 'Closed'
  affectedUsers: number
  affectedServices: string[]
}

export type ComplianceControl = {
  id: string
  framework: 'SOC 2' | 'ISO 27001' | 'GDPR' | 'PCI DSS'
  control: string
  owner: string
  evidence: string
  status: 'Compliant' | 'Needs Review' | 'Non-Compliant' | 'Not Applicable'
  lastReviewed: string
  nextReview: string
}

export type ApiKey = {
  id: string
  name: string
  prefix: string
  owner: string
  scope: string
  created: string
  lastUsed: string
  expiration: string
  status: 'Active' | 'Expiring' | 'Revoked'
}

export type Integration = {
  id: string
  name: string
  description: string
  status: 'Connected' | 'Disconnected' | 'Needs Attention'
  lastSync: string
  account: string
}

export type HealthService = {
  id: string
  name: string
  status: 'Operational' | 'Degraded' | 'Partial Outage' | 'Major Outage'
  uptime: string
  latency: number
  errorRate: number
  rpm: number
  cpu: number
  memory: number
}

export type NotificationItem = {
  id: string
  category: 'Security' | 'Access' | 'Approvals' | 'System' | 'Compliance' | 'Account'
  title: string
  detail: string
  time: string
  read: boolean
}

export type AnalyticsPoint = {
  name: string
  users?: number
  active?: number
  inactive?: number
  events?: number
  critical?: number
  latency?: number
}
