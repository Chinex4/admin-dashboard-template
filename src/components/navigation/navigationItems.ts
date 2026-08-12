import {
  Activity,
  Bell,
  Building2,
  ClipboardCheck,
  FileClock,
  Gauge,
  GitPullRequest,
  HeartPulse,
  KeyRound,
  Landmark,
  LayoutDashboard,
  LockKeyhole,
  Plug,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react'

export const navigationSections = [
  { title: 'Overview', items: [{ label: 'Administration Overview', path: '/', icon: LayoutDashboard }] },
  {
    title: 'Identity & Access',
    items: [
      { label: 'Users', path: '/users', icon: Users },
      { label: 'Roles & Permissions', path: '/roles', icon: LockKeyhole },
      { label: 'Access Requests', path: '/access-requests', icon: GitPullRequest },
      { label: 'Login Sessions', path: '/sessions', icon: Activity },
    ],
  },
  {
    title: 'Organization',
    items: [
      { label: 'Organizations', path: '/organizations', icon: Building2 },
      { label: 'Departments', path: '/departments', icon: Landmark },
      { label: 'Teams', path: '/teams', icon: Users },
    ],
  },
  {
    title: 'Security',
    items: [
      { label: 'Security Overview', path: '/security', icon: ShieldCheck },
      { label: 'Security Events', path: '/security-events', icon: ShieldAlert },
      { label: 'Incidents', path: '/incidents', icon: FileClock },
      { label: 'API Keys', path: '/api-keys', icon: KeyRound },
    ],
  },
  {
    title: 'Governance',
    items: [
      { label: 'Approvals', path: '/approvals', icon: ClipboardCheck },
      { label: 'Audit Logs', path: '/audit-logs', icon: FileClock },
      { label: 'Compliance', path: '/compliance', icon: ShieldCheck },
    ],
  },
  {
    title: 'Platform',
    items: [
      { label: 'Integrations', path: '/integrations', icon: Plug },
      { label: 'System Health', path: '/system-health', icon: HeartPulse },
    ],
  },
  {
    title: 'Configuration',
    items: [
      { label: 'Notifications', path: '/notifications', icon: Bell },
      { label: 'Settings', path: '/settings', icon: Settings },
      { label: 'System Status', path: '/status', icon: Gauge },
    ],
  },
]
