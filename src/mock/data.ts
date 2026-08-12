import type {
  AccessRequest,
  ApiKey,
  Approval,
  AuditEvent,
  AuthMethod,
  ComplianceControl,
  Department,
  HealthService,
  Incident,
  Integration,
  NotificationItem,
  Organization,
  Permission,
  RiskLevel,
  Role,
  SecurityEvent,
  Session,
  User,
} from '../types/domain'

const names = [
  ['Amara', 'Okafor'],
  ['Ethan', 'Mercer'],
  ['Priya', 'Nair'],
  ['Lena', 'Hoffmann'],
  ['Mateo', 'Silva'],
  ['Fatima', 'Bello'],
  ['Noah', 'Sullivan'],
  ['Aisha', 'Khan'],
  ['Sofia', 'Marin'],
  ['Daniel', 'Brooks'],
  ['Chen', 'Wei'],
  ['Maya', 'Rosen'],
  ['Ibrahim', 'Diallo'],
  ['Olivia', 'Grant'],
  ['Kwame', 'Mensah'],
  ['Elena', 'Petrova'],
  ['Marcus', 'Reed'],
  ['Nadia', 'Hassan'],
  ['Jonas', 'Berg'],
  ['Zara', 'Adeyemi'],
]

export const organizations: Organization[] = [
  { id: 'org-001', name: 'Aegis Global Ltd', region: 'Global', users: 6430, status: 'Active' },
  { id: 'org-002', name: 'Aegis Europe', region: 'EMEA', users: 2811, status: 'Active' },
  { id: 'org-003', name: 'Aegis Africa', region: 'Africa', users: 1936, status: 'Active' },
  { id: 'org-004', name: 'Aegis Technologies', region: 'North America', users: 1305, status: 'Review' },
]

export const departments: Department[] = [
  { id: 'dep-001', name: 'Information Security', organizationId: 'org-001', head: 'Amara Okafor', users: 418, budgetOwner: 'CFO Office', risk: 'Critical' },
  { id: 'dep-002', name: 'Identity Operations', organizationId: 'org-001', head: 'Ethan Mercer', users: 612, budgetOwner: 'IT Operations', risk: 'High' },
  { id: 'dep-003', name: 'Finance', organizationId: 'org-002', head: 'Priya Nair', users: 784, budgetOwner: 'Finance', risk: 'High' },
  { id: 'dep-004', name: 'Human Resources', organizationId: 'org-003', head: 'Lena Hoffmann', users: 530, budgetOwner: 'People', risk: 'Medium' },
  { id: 'dep-005', name: 'Infrastructure', organizationId: 'org-004', head: 'Mateo Silva', users: 931, budgetOwner: 'Platform', risk: 'Critical' },
  { id: 'dep-006', name: 'Legal & Compliance', organizationId: 'org-001', head: 'Fatima Bello', users: 245, budgetOwner: 'Legal', risk: 'High' },
  { id: 'dep-007', name: 'Customer Operations', organizationId: 'org-002', head: 'Noah Sullivan', users: 1570, budgetOwner: 'Operations', risk: 'Medium' },
  { id: 'dep-008', name: 'Engineering', organizationId: 'org-004', head: 'Aisha Khan', users: 1894, budgetOwner: 'Technology', risk: 'High' },
]

export const roles: Role[] = [
  ['Super Administrator', 'Full platform administration authority', 8, 42, 'System'],
  ['Organization Administrator', 'Organization-scoped identity administration', 28, 34, 'System'],
  ['Security Administrator', 'Security operations and incident authority', 18, 31, 'System'],
  ['Finance Administrator', 'Finance records and payment controls', 21, 20, 'Custom'],
  ['HR Administrator', 'People operations and employee lifecycle', 39, 18, 'Custom'],
  ['Department Manager', 'Department-scoped approvals and reporting', 311, 16, 'Custom'],
  ['Auditor', 'Read-only governance and evidence review', 46, 14, 'System'],
  ['Standard User', 'Default employee access', 10812, 7, 'System'],
  ['Support Agent', 'Customer support tooling access', 203, 13, 'Custom'],
  ['Read Only', 'Read-only internal platform access', 996, 5, 'System'],
].map(([name, description, users, permissionCount, type], index) => ({
  id: `role-${String(index + 1).padStart(3, '0')}`,
  name: String(name),
  description: String(description),
  users: Number(users),
  permissionCount: Number(permissionCount),
  type: type as Role['type'],
  updatedAt: daysAgo(index + 2),
}))

const permissionModules = ['Users', 'Finance', 'Employees', 'Reports', 'Security', 'Settings', 'Projects', 'API']
const permissionActions = ['view', 'create', 'update', 'delete', 'approve']

export const permissions: Permission[] = permissionModules.flatMap((moduleName) =>
  permissionActions.map((action) => ({
    id: `${moduleName.toLowerCase()}-${action}`,
    module: moduleName,
    code: `${moduleName.toLowerCase()}.${action}`,
    description: `${action} ${moduleName.toLowerCase()} records`,
  })),
)

const authMethods: AuthMethod[] = ['Password', 'Google SSO', 'Microsoft SSO', 'Okta', 'SAML', 'Passkey']
const risks: RiskLevel[] = ['Low', 'Medium', 'High', 'Critical']
const statuses: User['status'][] = ['Active', 'Invited', 'Suspended', 'Locked', 'Deactivated']
const jobTitles = ['Security Analyst', 'Systems Administrator', 'Compliance Officer', 'IT Manager', 'Finance Controller', 'HR Partner', 'Platform Engineer', 'Operations Lead']
const locations = ['Lagos, NG', 'London, UK', 'Berlin, DE', 'New York, US', 'Nairobi, KE', 'Toronto, CA', 'Dublin, IE', 'Johannesburg, ZA']

export const users: User[] = Array.from({ length: 76 }, (_, index) => {
  const pair = names[index % names.length]
  const department = departments[index % departments.length]
  const organization = organizations.find((item) => item.id === department.organizationId) ?? organizations[0]
  const role = roles[index % roles.length]
  return {
    id: `USR-${String(index + 1001)}`,
    firstName: pair[0],
    lastName: `${pair[1]}${index >= names.length ? ` ${Math.floor(index / names.length) + 1}` : ''}`,
    email: `${pair[0].toLowerCase()}.${pair[1].toLowerCase()}${index + 1}@aegiscontrol.com`,
    phone: `+1 415 555 ${String(1000 + index)}`,
    avatar: `${pair[0][0]}${pair[1][0]}`,
    role: role.name,
    department: department.name,
    organization: organization.name,
    organizationId: organization.id,
    jobTitle: jobTitles[index % jobTitles.length],
    manager: names[(index + 4) % names.length].join(' '),
    authMethod: authMethods[index % authMethods.length],
    mfa: index % 9 !== 0,
    status: index % 13 === 0 ? statuses[(index / 13) % statuses.length] : 'Active',
    risk: index % 17 === 0 ? 'Critical' : risks[index % risks.length],
    lastLogin: daysAgo(index % 21),
    createdAt: daysAgo(300 - index),
    location: locations[index % locations.length],
  }
})

export const sessions: Session[] = users.slice(0, 46).map((user, index) => ({
  id: `SES-${String(index + 501)}`,
  userId: user.id,
  user: `${user.firstName} ${user.lastName}`,
  device: ['MacBook Pro', 'ThinkPad X1', 'iPhone 15', 'Dell Latitude', 'Surface Pro'][index % 5],
  browser: ['Chrome', 'Edge', 'Safari', 'Firefox'][index % 4],
  os: ['macOS', 'Windows 11', 'iOS', 'Ubuntu'][index % 4],
  ip: `10.${20 + (index % 30)}.${index % 255}.${40 + index}`,
  location: user.location,
  started: hoursAgo(index + 1),
  lastActivity: hoursAgo(index % 8),
  status: index % 11 === 0 ? 'Revoked' : index % 7 === 0 ? 'Expired' : 'Active',
}))

export const accessRequests: AccessRequest[] = Array.from({ length: 32 }, (_, index) => ({
  id: `AR-${String(index + 7001)}`,
  requester: fullName(index),
  requestedRole: roles[(index + 2) % roles.length].name,
  resource: ['Production Console', 'Finance Vault', 'Employee Records', 'Incident Response', 'Data Warehouse'][index % 5],
  reason: ['Quarter-end review', 'Incident investigation', 'Regional coverage', 'Temporary project access'][index % 4],
  requestedDate: daysAgo(index % 18),
  duration: ['7 days', '14 days', '30 days', '90 days'][index % 4],
  approver: fullName(index + 3),
  risk: risks[index % risks.length],
  status: ['Pending', 'Approved', 'Rejected', 'Expired', 'Revoked'][index % 5] as AccessRequest['status'],
}))

export const approvals: Approval[] = Array.from({ length: 52 }, (_, index) => ({
  id: `APR-${String(index + 3001)}`,
  category: ['Access', 'Finance', 'User Changes', 'Security', 'API Access', 'Configuration'][index % 6] as Approval['category'],
  requester: fullName(index + 2),
  action: ['Grant privileged access', 'Approve vendor payment', 'Change user department', 'Disable MFA exception', 'Create service API key', 'Modify retention policy'][index % 6],
  risk: risks[index % risks.length],
  requestedDate: daysAgo(index % 25),
  justification: 'Business-critical administrative operation with manager-attested need.',
  stage: ['Manager Approval', 'Security Approval', 'System Administrator Approval'][index % 3],
  status: ['Pending', 'Approved', 'Rejected'][index % 3] as Approval['status'],
}))

export const auditEvents: AuditEvent[] = Array.from({ length: 108 }, (_, index) => ({
  id: `AUD-${String(index + 9001)}`,
  timestamp: hoursAgo(index + 2),
  actor: fullName(index),
  action: ['User role changed', 'Account suspended', 'API key created', 'Permission modified', 'Access request approved', 'Organization settings updated'][index % 6],
  resource: ['User', 'Role', 'API Key', 'Permission', 'Access Request', 'Organization'][index % 6],
  resourceId: `RES-${String(index + 2001)}`,
  changes: { before: { role: 'Standard User' }, after: { role: roles[index % roles.length].name } },
  ip: `172.16.${index % 40}.${20 + index}`,
  location: locations[index % locations.length],
  userAgent: ['Chrome on macOS', 'Edge on Windows', 'Safari on iOS'][index % 3],
  outcome: ['Success', 'Failure', 'Denied'][index % 3] as AuditEvent['outcome'],
}))

export const securityEvents: SecurityEvent[] = Array.from({ length: 44 }, (_, index) => ({
  id: `SEC-${String(index + 6001)}`,
  event: ['Multiple failed login attempts detected', 'Admin account logged in from new location', 'API key used from unusual IP', 'MFA disabled for privileged account', 'Impossible travel detected'][index % 5],
  user: fullName(index + 5),
  ip: `203.0.113.${10 + index}`,
  location: locations[(index + 2) % locations.length],
  device: ['Unknown Linux host', 'Managed MacBook', 'Windows workstation', 'Mobile device'][index % 4],
  severity: ['Informational', 'Low', 'Medium', 'High', 'Critical'][index % 5] as SecurityEvent['severity'],
  source: ['SIEM', 'IAM Policy Engine', 'Risk Engine', 'API Gateway'][index % 4],
  time: hoursAgo(index + 1),
  status: ['New', 'Investigating', 'Resolved', 'Dismissed'][index % 4] as SecurityEvent['status'],
}))

export const incidents: Incident[] = Array.from({ length: 12 }, (_, index) => ({
  id: `INC-${String(index + 4101)}`,
  title: ['Privileged session anomaly', 'Regional SSO degradation', 'Credential stuffing campaign', 'Unauthorized export attempt'][index % 4],
  severity: risks[(index + 1) % risks.length],
  investigator: fullName(index + 1),
  reportedBy: fullName(index + 8),
  created: daysAgo(index + 1),
  status: ['Open', 'Investigating', 'Contained', 'Resolved', 'Closed'][index % 5] as Incident['status'],
  affectedUsers: 3 + index * 7,
  affectedServices: ['Authentication Service', 'API Gateway', 'Audit Pipeline'].slice(0, (index % 3) + 1),
}))

export const complianceControls: ComplianceControl[] = Array.from({ length: 40 }, (_, index) => ({
  id: `CTRL-${String(index + 101)}`,
  framework: ['SOC 2', 'ISO 27001', 'GDPR', 'PCI DSS'][index % 4] as ComplianceControl['framework'],
  control: ['Access reviews', 'Encryption at rest', 'Incident response evidence', 'Data retention enforcement'][index % 4],
  owner: fullName(index + 4),
  evidence: ['Automated report', 'Policy document', 'Reviewer attestation', 'System export'][index % 4],
  status: ['Compliant', 'Needs Review', 'Non-Compliant', 'Not Applicable'][index % 4] as ComplianceControl['status'],
  lastReviewed: daysAgo(30 + index),
  nextReview: futureDays(index + 10),
}))

export const apiKeys: ApiKey[] = Array.from({ length: 12 }, (_, index) => ({
  id: `KEY-${String(index + 801)}`,
  name: ['Payroll Sync', 'Security Lake Export', 'HRIS Connector', 'Compliance Evidence Bot'][index % 4],
  prefix: `ag_live_••••••••••${['T4K9', 'P8Q2', 'M1Z7', 'R6X3'][index % 4]}`,
  owner: fullName(index + 2),
  scope: ['read:users write:users', 'read:audit', 'read:security write:incidents', 'read:compliance'][index % 4],
  created: daysAgo(120 - index),
  lastUsed: hoursAgo(index + 3),
  expiration: futureDays(30 + index * 4),
  status: ['Active', 'Expiring', 'Revoked'][index % 3] as ApiKey['status'],
}))

export const integrations: Integration[] = ['Google Workspace', 'Microsoft Entra ID', 'Okta', 'Slack', 'GitHub', 'Jira', 'Salesforce', 'AWS', 'Azure'].map((name, index) => ({
  id: `INT-${String(index + 1).padStart(3, '0')}`,
  name,
  description: `${name} identity, workflow, and governance synchronization.`,
  status: ['Connected', 'Disconnected', 'Needs Attention'][index % 3] as Integration['status'],
  lastSync: hoursAgo(index + 1),
  account: ['ops@aegiscontrol.com', 'security@aegiscontrol.com', 'platform@aegiscontrol.com'][index % 3],
}))

export const healthServices: HealthService[] = ['API Gateway', 'Authentication Service', 'Database', 'Notification Service', 'Background Jobs', 'Search Service', 'File Storage'].map((name, index) => ({
  id: `HLT-${String(index + 1).padStart(3, '0')}`,
  name,
  status: ['Operational', 'Operational', 'Degraded', 'Operational', 'Partial Outage', 'Operational', 'Operational'][index] as HealthService['status'],
  uptime: ['99.998%', '99.982%', '99.910%', '99.970%', '99.740%', '99.963%', '99.991%'][index],
  latency: 42 + index * 13,
  errorRate: Number((0.02 + index * 0.03).toFixed(2)),
  rpm: 1800 + index * 330,
  cpu: 38 + index * 6,
  memory: 51 + index * 5,
}))

export const notifications: NotificationItem[] = Array.from({ length: 30 }, (_, index) => ({
  id: `NOT-${String(index + 501)}`,
  category: ['Security', 'Access', 'Approvals', 'System', 'Compliance', 'Account'][index % 6] as NotificationItem['category'],
  title: ['Privileged access pending', 'Control needs review', 'Suspicious session closed', 'Integration sync completed'][index % 4],
  detail: 'Administrative event requires awareness or follow-up.',
  time: hoursAgo(index + 1),
  read: index % 4 === 0,
}))

export const userGrowth = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map((name, index) => ({
  name,
  users: 10400 + index * 180 + (index % 3) * 75,
  active: 9900 + index * 170,
  inactive: 520 + index * 9,
}))

function fullName(index: number) {
  return names[index % names.length].join(' ')
}

function daysAgo(days: number) {
  return new Date(Date.now() - days * 86_400_000).toISOString()
}

function futureDays(days: number) {
  return new Date(Date.now() + days * 86_400_000).toISOString()
}

function hoursAgo(hours: number) {
  return new Date(Date.now() - hours * 3_600_000).toISOString()
}
