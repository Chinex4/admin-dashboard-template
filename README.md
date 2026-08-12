# Aegis Control Center

Enterprise Administration, Access Control and Compliance Dashboard built with React, TypeScript, Tailwind CSS, Redux Toolkit, RTK Query, React Router, Recharts, Lucide React, TanStack Table, React Hook Form, and Zod.

## Features

- Protected mock authentication with persisted login state.
- Enterprise application shell with collapsible desktop sidebar, mobile navigation, organization switching, global search, command palette, dark mode, notifications, and profile controls.
- RTK Query mock control-plane API with latency, occasional errors, pagination, filtering, mutations, and cache invalidation.
- Advanced user management with TanStack Table, column visibility, search, pagination, bulk selection affordance, dangerous-action confirmation, create-user form, and user detail profile.
- RBAC role table, role detail metadata, assigned users, and permission matrix.
- Access requests, approvals, sessions, audit logs, security events, incidents, compliance controls, API keys, integrations, system health, notifications, and settings modules.
- Professional light and dark themes designed for dense enterprise administration workflows.

## Demo Login

- Email: `admin@aegiscontrol.com`
- Password: `Admin123!`

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run build
npm run lint
```

## Deployment

The app is Vercel-compatible as a standard Vite SPA.

1. Import the repository into Vercel.
2. Use `npm run build` as the build command.
3. Use `dist` as the output directory.
4. Add a SPA rewrite to serve `index.html` for client routes if your Vercel project does not infer it automatically.

## Screenshots

Add production screenshots here after deployment:

- Administration Overview
- User Management
- User Detail
- Security Dashboard
- Compliance Center
- System Settings
