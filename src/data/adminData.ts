import { USER_AVATARS } from './avatars'
export type AdminPageId =
  | 'overview'
  | 'analytics'
  | 'crm'
  | 'commerce'
  | 'inbox'
  | 'projects'
  | 'users'
  | 'finance'
  | 'devops'
  | 'security'

export type TimeRange = '7D' | '30D' | '90D' | '1Y'
export type EnvironmentName = 'Production' | 'Staging' | 'EU-West'

export type NavGroup =
  'Core' | 'Revenue & Customers' | 'Operations & Team' | 'Engineering & Governance'

export interface NavItem {
  id: AdminPageId
  label: string
  group: NavGroup
  description: string
  badge?: string
  shortcut?: string
}

export interface TenantWorkspace {
  id: string
  name: string
  region: string
  plan: string
  seats: number
  mrr: string
}

export const TENANT_WORKSPACES: TenantWorkspace[] = [
  {
    id: 'cx-global',
    name: 'Global HQ',
    region: 'Multi-Region',
    plan: 'Enterprise Scale',
    seats: 148,
    mrr: '$584.2k',
  },
  {
    id: 'cx-emea',
    name: 'EMEA Cluster',
    region: 'EU-Central',
    plan: 'Enterprise EU',
    seats: 62,
    mrr: '$218.4k',
  },
  {
    id: 'cx-apac',
    name: 'APAC Cluster',
    region: 'IN-West / SG',
    plan: 'Growth Cluster',
    seats: 54,
    mrr: '$164.8k',
  },
  {
    id: 'cx-arc',
    name: 'AestheticArc',
    region: 'IN-West',
    plan: 'Dedicated VPC',
    seats: 32,
    mrr: '$89.5k',
  },
]

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'overview',
    label: 'Executive Overview',
    group: 'Core',
    description: 'KPIs, revenue trajectory, quotas, recent orders & live activity',
    shortcut: 'Alt+1',
  },
  {
    id: 'analytics',
    label: 'Analytics & BI',
    group: 'Core',
    description: 'KPI matrix, regional charts, funnels, pivot tables & APM traces',
    badge: 'Live',
    shortcut: 'Alt+2',
  },
  {
    id: 'crm',
    label: 'CRM & Pipeline',
    group: 'Revenue & Customers',
    description: 'Deal pipeline, account health, quotas, ticket triage & SLA radar',
    shortcut: 'Alt+3',
  },
  {
    id: 'commerce',
    label: 'Orders & Billing',
    group: 'Revenue & Customers',
    description: 'Enterprise orders, invoice ledger, subscriptions, CPQ & GST/FX',
    badge: '14',
    shortcut: 'Alt+4',
  },
  {
    id: 'inbox',
    label: 'Support & Inbox',
    group: 'Revenue & Customers',
    description: 'WhatsApp/SMS threads, email console, notes & approval chains',
    badge: '9',
    shortcut: 'Alt+5',
  },
  {
    id: 'projects',
    label: 'Projects & Schedule',
    group: 'Operations & Team',
    description: 'Sprint Kanban board, release Gantt roadmap & resource scheduler',
    shortcut: 'Alt+6',
  },
  {
    id: 'users',
    label: 'Users & Access',
    group: 'Operations & Team',
    description: 'User directory, RBAC matrix, SCIM sync, MFA & active sessions',
    badge: '16',
    shortcut: 'Alt+7',
  },
  {
    id: 'finance',
    label: 'Finance & People',
    group: 'Operations & Team',
    description: 'AP/AR ledgers, budgets, payroll runs, leave & expense approvals',
    shortcut: 'Alt+8',
  },
  {
    id: 'devops',
    label: 'DevOps & APIs',
    group: 'Engineering & Governance',
    description: 'Releases, incidents, alerts, API keys, webhooks, SQL & feature flags',
    badge: '99.98%',
    shortcut: 'Alt+9',
  },
  {
    id: 'security',
    label: 'Security & Settings',
    group: 'Engineering & Governance',
    description: 'Threats, SSL vault, SSO/SAML, audit logs, retention, branding & backups',
  },
]

export interface KpiMetric {
  id: string
  label: string
  value: string
  delta: string
  positive: boolean
  sublabel: string
  spark: number[]
}

export const KPI_BY_RANGE: Record<TimeRange, KpiMetric[]> = {
  '7D': [
    {
      id: 'mrr',
      label: 'Net Revenue (7D)',
      value: '$142,840',
      delta: '+14.2%',
      positive: true,
      sublabel: 'vs. $125.1k prior week',
      spark: [42, 48, 45, 56, 62, 68, 76],
    },
    {
      id: 'users',
      label: 'Active Workspaces',
      value: '3,842',
      delta: '+8.6%',
      positive: true,
      sublabel: '214 new enterprise seats',
      spark: [58, 60, 62, 61, 67, 72, 78],
    },
    {
      id: 'latency',
      label: 'P95 API Latency',
      value: '38 ms',
      delta: '-12.4%',
      positive: true,
      sublabel: '42.6M requests served',
      spark: [54, 50, 48, 46, 42, 40, 38],
    },
    {
      id: 'uptime',
      label: 'SLA Availability',
      value: '99.98%',
      delta: '+0.02%',
      positive: true,
      sublabel: '0 Sev-1 incidents open',
      spark: [98, 99, 99, 99, 100, 100, 100],
    },
  ],
  '30D': [
    {
      id: 'mrr',
      label: 'Monthly Recurring Rev',
      value: '$584,200',
      delta: '+18.4%',
      positive: true,
      sublabel: 'Net dollar retention 124%',
      spark: [38, 44, 49, 53, 60, 69, 82],
    },
    {
      id: 'users',
      label: 'Active Workspaces',
      value: '4,120',
      delta: '+11.9%',
      positive: true,
      sublabel: '912 enterprise accounts',
      spark: [45, 50, 54, 60, 65, 74, 80],
    },
    {
      id: 'latency',
      label: 'P95 API Latency',
      value: '41 ms',
      delta: '-9.1%',
      positive: true,
      sublabel: '184.2M requests served',
      spark: [58, 54, 52, 49, 46, 43, 41],
    },
    {
      id: 'uptime',
      label: 'SLA Availability',
      value: '99.97%',
      delta: '+0.04%',
      positive: true,
      sublabel: '2 minor maintenance windows',
      spark: [97, 98, 99, 99, 99, 100, 100],
    },
  ],
  '90D': [
    {
      id: 'mrr',
      label: 'Quarterly ARR Run-Rate',
      value: '$7.01M',
      delta: '+26.8%',
      positive: true,
      sublabel: '$1.75M Q4 bookings closed',
      spark: [30, 38, 45, 55, 66, 75, 88],
    },
    {
      id: 'users',
      label: 'Active Workspaces',
      value: '4,685',
      delta: '+22.3%',
      positive: true,
      sublabel: '14.8k licensed seats',
      spark: [36, 44, 51, 58, 67, 76, 86],
    },
    {
      id: 'latency',
      label: 'P95 API Latency',
      value: '44 ms',
      delta: '-15.0%',
      positive: true,
      sublabel: '542M requests served',
      spark: [64, 60, 56, 52, 49, 46, 44],
    },
    {
      id: 'uptime',
      label: 'SLA Availability',
      value: '99.96%',
      delta: '+0.05%',
      positive: true,
      sublabel: 'SOC 2 Type II compliant',
      spark: [96, 97, 98, 99, 99, 99, 100],
    },
  ],
  '1Y': [
    {
      id: 'mrr',
      label: 'Annual Recurring Rev',
      value: '$7.42M',
      delta: '+64.5%',
      positive: true,
      sublabel: 'Up from $4.51M FY25',
      spark: [22, 31, 42, 54, 68, 81, 95],
    },
    {
      id: 'users',
      label: 'Active Workspaces',
      value: '5,290',
      delta: '+48.1%',
      positive: true,
      sublabel: '38 global regions active',
      spark: [28, 37, 48, 59, 71, 82, 92],
    },
    {
      id: 'latency',
      label: 'P95 API Latency',
      value: '46 ms',
      delta: '-28.6%',
      positive: true,
      sublabel: '2.18B requests served',
      spark: [78, 72, 65, 59, 54, 49, 46],
    },
    {
      id: 'uptime',
      label: 'SLA Availability',
      value: '99.98%',
      delta: '+0.11%',
      positive: true,
      sublabel: '99.95% contractual SLA',
      spark: [95, 97, 98, 99, 99, 100, 100],
    },
  ],
}

export interface AdminUser {
  id: string
  name: string
  email: string
  role: 'Super Admin' | 'Engineering Lead' | 'Finance Ops' | 'Security Analyst' | 'Support Manager'
  department: string
  status: 'Active' | 'Invited' | 'Suspended'
  mfa: boolean
  lastActive: string
  region: string
  avatar: string
}

export const INITIAL_USERS: AdminUser[] = [
  {
    id: 'USR-101',
    name: 'Aarav Patel',
    email: 'aarav.patel@codnestx.io',
    role: 'Super Admin',
    department: 'Platform Core',
    status: 'Active',
    mfa: true,
    lastActive: '2m ago',
    region: 'IN-West',
    avatar: USER_AVATARS['USR-101'],
  },
  {
    id: 'USR-102',
    name: 'Elena Rostova',
    email: 'elena.r@codnestx.io',
    role: 'Engineering Lead',
    department: 'Cloud Infra',
    status: 'Active',
    mfa: true,
    lastActive: '8m ago',
    region: 'EU-Central',
    avatar: USER_AVATARS['USR-102'],
  },
  {
    id: 'USR-103',
    name: 'Marcus Vance',
    email: 'm.vance@codnestx.io',
    role: 'Security Analyst',
    department: 'SecOps',
    status: 'Active',
    mfa: true,
    lastActive: '19m ago',
    region: 'US-East',
    avatar: USER_AVATARS['USR-103'],
  },
  {
    id: 'USR-104',
    name: 'Priya Nair',
    email: 'priya.nair@codnestx.io',
    role: 'Finance Ops',
    department: 'Revenue & Billing',
    status: 'Active',
    mfa: true,
    lastActive: '42m ago',
    region: 'IN-West',
    avatar: USER_AVATARS['USR-104'],
  },
  {
    id: 'USR-105',
    name: 'Liam O’Connor',
    email: 'liam.oc@codnestx.io',
    role: 'Support Manager',
    department: 'Customer Success',
    status: 'Active',
    mfa: false,
    lastActive: '1h ago',
    region: 'EU-West',
    avatar: USER_AVATARS['USR-105'],
  },
  {
    id: 'USR-106',
    name: 'Sofia Chen',
    email: 'sofia.chen@codnestx.io',
    role: 'Engineering Lead',
    department: 'Platform Systems',
    status: 'Invited',
    mfa: false,
    lastActive: 'Pending',
    region: 'AP-South',
    avatar: USER_AVATARS['USR-106'],
  },
  {
    id: 'USR-107',
    name: 'Devon Brooks',
    email: 'devon.b@codnestx.io',
    role: 'Security Analyst',
    department: 'Compliance',
    status: 'Suspended',
    mfa: true,
    lastActive: '4d ago',
    region: 'US-West',
    avatar: USER_AVATARS['USR-107'],
  },
  {
    id: 'USR-108',
    name: 'Ananya Deshmukh',
    email: 'ananya.d@codnestx.io',
    role: 'Finance Ops',
    department: 'Billing Core',
    status: 'Active',
    mfa: true,
    lastActive: '5m ago',
    region: 'IN-West',
    avatar: USER_AVATARS['USR-108'],
  },
  {
    id: 'USR-109',
    name: 'Daniel Lindqvist',
    email: 'd.lindqvist@codnestx.io',
    role: 'Engineering Lead',
    department: 'Edge Runtime',
    status: 'Active',
    mfa: true,
    lastActive: '14m ago',
    region: 'EU-Central',
    avatar: USER_AVATARS['USR-109'],
  },
  {
    id: 'USR-110',
    name: 'Kavya Sharma',
    email: 'kavya.s@codnestx.io',
    role: 'Support Manager',
    department: 'Enterprise Care',
    status: 'Active',
    mfa: true,
    lastActive: '23m ago',
    region: 'IN-West',
    avatar: USER_AVATARS['USR-110'],
  },
  {
    id: 'USR-111',
    name: 'Noah Alverez',
    email: 'noah.a@codnestx.io',
    role: 'Security Analyst',
    department: 'IAM & Zero-Trust',
    status: 'Active',
    mfa: true,
    lastActive: '31m ago',
    region: 'US-East',
    avatar: USER_AVATARS['USR-111'],
  },
  {
    id: 'USR-112',
    name: 'Mei-Ling Zhou',
    email: 'meiling.z@codnestx.io',
    role: 'Engineering Lead',
    department: 'Data Platform',
    status: 'Active',
    mfa: true,
    lastActive: '52m ago',
    region: 'AP-South',
    avatar: USER_AVATARS['USR-112'],
  },
  {
    id: 'USR-113',
    name: 'Rohan Kulkarni',
    email: 'rohan.k@codnestx.io',
    role: 'Finance Ops',
    department: 'Treasury & Tax',
    status: 'Active',
    mfa: true,
    lastActive: '2h ago',
    region: 'IN-West',
    avatar: USER_AVATARS['USR-113'],
  },
  {
    id: 'USR-114',
    name: 'Chloe Bennett',
    email: 'chloe.b@codnestx.io',
    role: 'Support Manager',
    department: 'Onboarding',
    status: 'Invited',
    mfa: false,
    lastActive: 'Pending',
    region: 'EU-West',
    avatar: USER_AVATARS['USR-114'],
  },
  {
    id: 'USR-115',
    name: 'Tariq Al-Mansoor',
    email: 'tariq.m@codnestx.io',
    role: 'Super Admin',
    department: 'EMEA Operations',
    status: 'Active',
    mfa: true,
    lastActive: '11m ago',
    region: 'EU-Central',
    avatar: USER_AVATARS['USR-115'],
  },
  {
    id: 'USR-116',
    name: 'Hannah Kim',
    email: 'hannah.k@codnestx.io',
    role: 'Engineering Lead',
    department: 'Observability',
    status: 'Active',
    mfa: true,
    lastActive: '36m ago',
    region: 'US-West',
    avatar: USER_AVATARS['USR-116'],
  },
]

export interface OrderRecord {
  id: string
  customer: string
  company: string
  items: number
  total: number
  channel: 'Web Direct' | 'Enterprise PO' | 'Partner API'
  status: 'Fulfilled' | 'Processing' | 'Shipped' | 'Refunded'
  date: string
  owner: string
}

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-8848',
    customer: 'Nikhil Verma',
    company: 'Vanguard Retail',
    items: 14,
    total: 18420,
    channel: 'Enterprise PO',
    status: 'Processing',
    date: 'Dec 04, 2026',
    owner: 'Priya Nair',
  },
  {
    id: 'ORD-8847',
    customer: 'Hannah Abbott',
    company: 'Nordic Cloud AB',
    items: 6,
    total: 9650,
    channel: 'Web Direct',
    status: 'Shipped',
    date: 'Dec 04, 2026',
    owner: 'Liam O’Connor',
  },
  {
    id: 'ORD-8846',
    customer: 'Kenji Sato',
    company: 'Sakura Logistics',
    items: 28,
    total: 42900,
    channel: 'Partner API',
    status: 'Fulfilled',
    date: 'Dec 03, 2026',
    owner: 'Aarav Patel',
  },
  {
    id: 'ORD-8845',
    customer: 'Meera Joshi',
    company: 'AestheticArc',
    items: 9,
    total: 12180,
    channel: 'Enterprise PO',
    status: 'Fulfilled',
    date: 'Dec 03, 2026',
    owner: 'Kavya Sharma',
  },
  {
    id: 'ORD-8844',
    customer: 'Lucas Meyer',
    company: 'Helios FinTech',
    items: 3,
    total: 4200,
    channel: 'Web Direct',
    status: 'Refunded',
    date: 'Dec 02, 2026',
    owner: 'Ananya Deshmukh',
  },
  {
    id: 'ORD-8843',
    customer: 'Claire Dupont',
    company: 'Lumiere Studio',
    items: 11,
    total: 15840,
    channel: 'Partner API',
    status: 'Shipped',
    date: 'Dec 02, 2026',
    owner: 'Tariq Al-Mansoor',
  },
  {
    id: 'ORD-8842',
    customer: 'Victor Alvarez',
    company: 'Vertex Global Corp',
    items: 22,
    total: 36500,
    channel: 'Enterprise PO',
    status: 'Fulfilled',
    date: 'Dec 01, 2026',
    owner: 'Priya Nair',
  },
  {
    id: 'ORD-8841',
    customer: 'Dr. Nina Patel',
    company: 'Meridian Health',
    items: 16,
    total: 27400,
    channel: 'Enterprise PO',
    status: 'Processing',
    date: 'Dec 01, 2026',
    owner: 'Kavya Sharma',
  },
  {
    id: 'ORD-8840',
    customer: 'Owen Carter',
    company: 'Orbit Cloud Labs',
    items: 8,
    total: 14900,
    channel: 'Web Direct',
    status: 'Fulfilled',
    date: 'Nov 30, 2026',
    owner: 'Elena Rostova',
  },
  {
    id: 'ORD-8839',
    customer: 'Freya Holm',
    company: 'Kestrel Bio',
    items: 12,
    total: 19200,
    channel: 'Partner API',
    status: 'Shipped',
    date: 'Nov 29, 2026',
    owner: 'Daniel Lindqvist',
  },
  {
    id: 'ORD-8838',
    customer: 'Rajiv Malhotra',
    company: 'Stratos Aviation',
    items: 19,
    total: 31800,
    channel: 'Enterprise PO',
    status: 'Fulfilled',
    date: 'Nov 28, 2026',
    owner: 'Aarav Patel',
  },
  {
    id: 'ORD-8837',
    customer: 'Emma Wright',
    company: 'Cedar Commerce',
    items: 5,
    total: 7450,
    channel: 'Web Direct',
    status: 'Processing',
    date: 'Nov 28, 2026',
    owner: 'Liam O’Connor',
  },
  {
    id: 'ORD-8836',
    customer: 'Mateo Silva',
    company: 'Atlas Freight',
    items: 15,
    total: 22600,
    channel: 'Partner API',
    status: 'Fulfilled',
    date: 'Nov 27, 2026',
    owner: 'Rohan Kulkarni',
  },
  {
    id: 'ORD-8835',
    customer: 'Sana Farooq',
    company: 'NovaPay Systems',
    items: 10,
    total: 16300,
    channel: 'Enterprise PO',
    status: 'Fulfilled',
    date: 'Nov 26, 2026',
    owner: 'Ananya Deshmukh',
  },
]

export interface InvoiceRecord {
  id: string
  client: string
  plan: string
  amount: number
  dueDate: string
  status: 'Paid' | 'Pending' | 'Overdue'
  method: 'Wire / ACH' | 'Corporate Card' | 'SEPA Direct'
}

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'INV-2026-426',
    client: 'Vertex Global Corp',
    plan: 'Enterprise Scale · Annual',
    amount: 48000,
    dueDate: 'Dec 15, 2026',
    status: 'Pending',
    method: 'Wire / ACH',
  },
  {
    id: 'INV-2026-425',
    client: 'Nordic Cloud AB',
    plan: 'Growth Cluster · Monthly',
    amount: 8400,
    dueDate: 'Dec 10, 2026',
    status: 'Paid',
    method: 'SEPA Direct',
  },
  {
    id: 'INV-2026-424',
    client: 'Sakura Logistics',
    plan: 'Enterprise Scale · Quarterly',
    amount: 24500,
    dueDate: 'Nov 28, 2026',
    status: 'Overdue',
    method: 'Wire / ACH',
  },
  {
    id: 'INV-2026-423',
    client: 'AestheticArc Retail',
    plan: 'Dedicated VPC · Monthly',
    amount: 11200,
    dueDate: 'Dec 01, 2026',
    status: 'Paid',
    method: 'Wire / ACH',
  },
  {
    id: 'INV-2026-422',
    client: 'Helios FinTech Ltd',
    plan: 'Zero-Trust Add-on',
    amount: 3900,
    dueDate: 'Dec 20, 2026',
    status: 'Pending',
    method: 'Corporate Card',
  },
  {
    id: 'INV-2026-421',
    client: 'Meridian Health',
    plan: 'HIPAA Enterprise · Annual',
    amount: 34000,
    dueDate: 'Dec 18, 2026',
    status: 'Pending',
    method: 'Wire / ACH',
  },
  {
    id: 'INV-2026-420',
    client: 'Orbit Cloud Labs',
    plan: 'Telemetry Pro · Monthly',
    amount: 6800,
    dueDate: 'Dec 02, 2026',
    status: 'Paid',
    method: 'Corporate Card',
  },
  {
    id: 'INV-2026-419',
    client: 'Stratos Aviation',
    plan: 'Global Edge · Quarterly',
    amount: 29400,
    dueDate: 'Nov 25, 2026',
    status: 'Overdue',
    method: 'Wire / ACH',
  },
  {
    id: 'INV-2026-418',
    client: 'Lumiere Studio',
    plan: 'Growth Cluster · Monthly',
    amount: 7200,
    dueDate: 'Dec 03, 2026',
    status: 'Paid',
    method: 'SEPA Direct',
  },
  {
    id: 'INV-2026-417',
    client: 'Kestrel Bio',
    plan: 'Compliance Vault · Annual',
    amount: 18600,
    dueDate: 'Dec 12, 2026',
    status: 'Paid',
    method: 'SEPA Direct',
  },
  {
    id: 'INV-2026-416',
    client: 'Cedar Commerce',
    plan: 'Growth Cluster · Monthly',
    amount: 5400,
    dueDate: 'Dec 22, 2026',
    status: 'Pending',
    method: 'Corporate Card',
  },
  {
    id: 'INV-2026-415',
    client: 'NovaPay Systems',
    plan: 'Enterprise Scale · Quarterly',
    amount: 21500,
    dueDate: 'Nov 30, 2026',
    status: 'Paid',
    method: 'Wire / ACH',
  },
]

export interface ActivityEvent {
  id: string
  actor: string
  action: string
  target: string
  time: string
  category: 'Release' | 'Billing' | 'Security' | 'Access'
}

export const INITIAL_ACTIVITY: ActivityEvent[] = [
  {
    id: 'act-1',
    actor: 'Elena Rostova',
    action: 'promoted canary build',
    target: 'v4.18.2 → Production (38 nodes)',
    time: '4m ago',
    category: 'Release',
  },
  {
    id: 'act-2',
    actor: 'Priya Nair',
    action: 'settled enterprise invoice',
    target: 'INV-2026-423 ($11,200 · AestheticArc)',
    time: '18m ago',
    category: 'Billing',
  },
  {
    id: 'act-3',
    actor: 'Marcus Vance',
    action: 'quarantined anomalous IPs',
    target: '14 blocked in EU-West WAF',
    time: '41m ago',
    category: 'Security',
  },
  {
    id: 'act-4',
    actor: 'Aarav Patel',
    action: 'synced SCIM directory',
    target: '16 active seats verified with Okta',
    time: '1h ago',
    category: 'Access',
  },
  {
    id: 'act-5',
    actor: 'Ananya Deshmukh',
    action: 'issued quarterly quote',
    target: 'Vertex Global Corp · $48,000',
    time: '2h ago',
    category: 'Billing',
  },
  {
    id: 'act-6',
    actor: 'Daniel Lindqvist',
    action: 'rotated HMAC signing secret',
    target: 'Payments Webhook Endpoint',
    time: '3h ago',
    category: 'Security',
  },
  {
    id: 'act-7',
    actor: 'Kavya Sharma',
    action: 'resolved Sev-2 SLA ticket',
    target: 'Meridian Health SSO Handshake',
    time: '4h ago',
    category: 'Access',
  },
  {
    id: 'act-8',
    actor: 'Hannah Kim',
    action: 'published trace baseline',
    target: 'P95 Latency down to 38 ms',
    time: '5h ago',
    category: 'Release',
  },
]

export interface AdminNotification {
  id: string
  title: string
  detail: string
  time: string
  type: 'info' | 'success' | 'warning' | 'danger'
  read: boolean
  targetPage: AdminPageId
}

export const INITIAL_NOTIFICATIONS: AdminNotification[] = [
  {
    id: 'n1',
    title: 'Production release v4.18.2 verified',
    detail: 'Zero-downtime rollout completed across 38 edge nodes.',
    time: '4m ago',
    type: 'success',
    read: false,
    targetPage: 'devops',
  },
  {
    id: 'n2',
    title: 'New Enterprise PO #ORD-8848 received',
    detail: 'Vanguard Retail submitted an $18,420 fulfillment order.',
    time: '12m ago',
    type: 'info',
    read: false,
    targetPage: 'commerce',
  },
  {
    id: 'n3',
    title: 'Invoice INV-2026-424 overdue',
    detail: 'Sakura Logistics ($24,500) passed Net-30 due date.',
    time: '29m ago',
    type: 'warning',
    read: false,
    targetPage: 'commerce',
  },
  {
    id: 'n4',
    title: 'Anomalous login blocked in EU-West',
    detail: 'Threat Monitor quarantined 14 credential-stuffing attempts.',
    time: '48m ago',
    type: 'warning',
    read: false,
    targetPage: 'security',
  },
  {
    id: 'n5',
    title: '9 unread customer messages in Inbox',
    detail: 'WhatsApp Business & enterprise support threads active.',
    time: '1h ago',
    type: 'info',
    read: false,
    targetPage: 'inbox',
  },
  {
    id: 'n6',
    title: 'Q4 Deal Pipeline hit 114% of target',
    detail: 'Vertex Global expansion moved to Commit stage.',
    time: '2h ago',
    type: 'success',
    read: true,
    targetPage: 'crm',
  },
  {
    id: 'n7',
    title: 'SCIM Directory Sync completed',
    detail: 'Okta synced 16 members with 0 schema conflicts.',
    time: '3h ago',
    type: 'success',
    read: true,
    targetPage: 'users',
  },
  {
    id: 'n8',
    title: 'December Payroll Run ready for sign-off',
    detail: 'All 148 salaried records verified for disbursement.',
    time: '4h ago',
    type: 'info',
    read: true,
    targetPage: 'finance',
  },
  {
    id: 'n9',
    title: 'TLS certificate auto-renewed',
    detail: 'api.codnestx.io renewed for 365 days via ACME.',
    time: '6h ago',
    type: 'success',
    read: true,
    targetPage: 'security',
  },
  {
    id: 'n10',
    title: 'Sprint 42 Kanban velocity up 12%',
    detail: '18 story points moved to Done ahead of release cut.',
    time: '8h ago',
    type: 'info',
    read: true,
    targetPage: 'projects',
  },
]

export interface CommandEntry {
  id: string
  title: string
  subtitle: string
  category: 'Navigation' | 'Module' | 'Action'
  page?: AdminPageId
  shortcut?: string
  action?:
    | 'toggle-theme'
    | 'add-user'
    | 'export-csv'
    | 'lock-screen'
    | 'shortcuts'
    | 'deploy'
    | 'toggle-sidebar'
}

export const COMMAND_ENTRIES: CommandEntry[] = [
  ...NAV_ITEMS.map((item) => ({
    id: `nav-${item.id}`,
    title: item.label,
    subtitle: item.description,
    category: 'Navigation' as const,
    page: item.id,
    shortcut: item.shortcut,
  })),
  {
    id: 'mod-sql',
    title: 'SQL Query Console',
    subtitle: 'Run live read-only analytics SQL queries',
    category: 'Module',
    page: 'devops',
  },
  {
    id: 'mod-rbac',
    title: 'RBAC Permission Matrix & SCIM',
    subtitle: 'Configure granular role & directory permissions',
    category: 'Module',
    page: 'users',
  },
  {
    id: 'mod-pipeline',
    title: 'Deal Pipeline & Account Health',
    subtitle: 'Move deals across stages and inspect health scores',
    category: 'Module',
    page: 'crm',
  },
  {
    id: 'mod-kanban',
    title: 'Sprint Kanban & Release Gantt',
    subtitle: 'Manage tasks and cross-team timelines',
    category: 'Module',
    page: 'projects',
  },
  {
    id: 'mod-inbox',
    title: 'Support Inbox & Approval Chain',
    subtitle: 'Customer threads and executive sign-offs',
    category: 'Module',
    page: 'inbox',
  },
  {
    id: 'mod-tax',
    title: 'Invoices, Subscriptions & GST/FX',
    subtitle: 'Ledger, CPQ quotes, tax rates and FX desk',
    category: 'Module',
    page: 'commerce',
  },
  {
    id: 'mod-threat',
    title: 'Threat Monitor, SSL Vault & Retention',
    subtitle: 'Inspect live security alerts and compliance controls',
    category: 'Module',
    page: 'security',
  },
  {
    id: 'mod-pivot',
    title: 'Interactive Pivot Table & APM Traces',
    subtitle: 'Multi-dimensional BI and distributed trace waterfall',
    category: 'Module',
    page: 'analytics',
  },
  {
    id: 'mod-webhooks',
    title: 'API Keys, Webhooks & Alert Escalation',
    subtitle: 'Manage keys, deliveries and on-call policies',
    category: 'Module',
    page: 'devops',
  },
  {
    id: 'act-user',
    title: 'Invite / Add New Team Member',
    subtitle: 'Open the user creation modal',
    category: 'Action',
    action: 'add-user',
  },
  {
    id: 'act-deploy',
    title: 'Trigger Edge Production Deploy',
    subtitle: 'Simulate zero-downtime deployment notification',
    category: 'Action',
    action: 'deploy',
  },
  {
    id: 'act-theme',
    title: 'Toggle Light / Dark Theme',
    subtitle: 'Switch color scheme instantly',
    category: 'Action',
    action: 'toggle-theme',
    shortcut: 'Ctrl+Shift+L',
  },
  {
    id: 'act-sidebar',
    title: 'Toggle Sidebar Collapse',
    subtitle: 'Expand or compact left navigation rail',
    category: 'Action',
    action: 'toggle-sidebar',
    shortcut: 'Ctrl+B',
  },
  {
    id: 'act-csv',
    title: 'Export Active Users Directory (CSV)',
    subtitle: 'Download current filtered user roster',
    category: 'Action',
    action: 'export-csv',
  },
  {
    id: 'act-lock',
    title: 'Lock Console (Auth Flow Screen)',
    subtitle: 'Preview enterprise SSO/MFA login flow',
    category: 'Action',
    action: 'lock-screen',
    shortcut: 'Ctrl+Alt+L',
  },
  {
    id: 'act-keys',
    title: 'Open Windows Keyboard Shortcuts',
    subtitle: 'View all Windows admin panel shortcuts',
    category: 'Action',
    action: 'shortcuts',
    shortcut: 'Ctrl+/',
  },
]

const TENANT_PROFILES: Record<
  string,
  {
    revFactor: number
    wsFactor: number
    latencyDelta: number
    sla: string
    slaDelta: string
    regions: string[]
    companies?: string[]
  }
> = {
  'cx-global': {
    revFactor: 1,
    wsFactor: 1,
    latencyDelta: 0,
    sla: '99.97%',
    slaDelta: '+0.04%',
    regions: [],
  },
  'cx-emea': {
    revFactor: 0.374,
    wsFactor: 0.398,
    latencyDelta: -13,
    sla: '99.99%',
    slaDelta: '+0.06%',
    regions: ['EU-Central', 'EU-West'],
  },
  'cx-apac': {
    revFactor: 0.282,
    wsFactor: 0.313,
    latencyDelta: -7,
    sla: '99.96%',
    slaDelta: '+0.03%',
    regions: ['IN-West', 'AP-South'],
  },
  'cx-arc': {
    revFactor: 0.153,
    wsFactor: 0.1,
    latencyDelta: -22,
    sla: '99.99%',
    slaDelta: '+0.05%',
    regions: ['IN-West'],
    companies: ['AestheticArc', 'Vertex Global Corp', 'NovaPay Systems'],
  },
}

function scaleCurrency(raw: string, factor: number): string {
  const num = Number(raw.replace(/[^0-9.]/g, ''))
  if (!Number.isFinite(num)) return raw
  const scaled = Math.round(num * factor)
  return `$${scaled.toLocaleString('en-US')}`
}

function scaleCount(raw: string, factor: number): string {
  const num = Number(raw.replace(/[^0-9.]/g, ''))
  if (!Number.isFinite(num)) return raw
  return Math.max(12, Math.round(num * factor)).toLocaleString('en-US')
}

export function getTenantKpis(tenantId: string, range: TimeRange): KpiMetric[] {
  const base = KPI_BY_RANGE[range]
  const profile = TENANT_PROFILES[tenantId]
  if (!profile || tenantId === 'cx-global') return base

  return base.map((k) => {
    if (k.id === 'mrr') {
      return {
        ...k,
        value: scaleCurrency(k.value, profile.revFactor),
        sublabel: `${tenantId === 'cx-arc' ? 'Dedicated VPC' : profile.regions.join(' / ')} run-rate`,
        spark: k.spark.map((v, i) =>
          Math.max(12, Math.round(v * (0.72 + ((i * 7 + tenantId.length * 3) % 25) / 100))),
        ),
      }
    }
    if (k.id === 'users') {
      return {
        ...k,
        value: scaleCount(k.value, profile.wsFactor),
        sublabel: `Scoped to ${TENANT_WORKSPACES.find((t) => t.id === tenantId)?.name ?? 'workspace'}`,
        spark: k.spark.map((v, i) =>
          Math.max(15, Math.round(v * (0.75 + ((i * 5 + tenantId.length * 4) % 22) / 100))),
        ),
      }
    }
    if (k.id === 'latency') {
      const ms = Number(k.value.replace(/[^0-9]/g, '')) || 40
      const nextMs = Math.max(14, ms + profile.latencyDelta)
      return {
        ...k,
        value: `${nextMs} ms`,
        sublabel: `${profile.regions[0] ?? 'Edge'} regional p95`,
        spark: k.spark.map((v) => Math.max(14, v + profile.latencyDelta)),
      }
    }
    return {
      ...k,
      value: profile.sla,
      delta: profile.slaDelta,
      sublabel: `Regional SLA · ${profile.regions[0] ?? 'Global'}`,
    }
  })
}

export function filterUsersForTenant(tenantId: string, users: AdminUser[]): AdminUser[] {
  const profile = TENANT_PROFILES[tenantId]
  if (!profile || tenantId === 'cx-global') return users
  if (tenantId === 'cx-arc') {
    return users.filter((u) => u.region === 'IN-West').slice(0, 5)
  }
  return users.filter((u) => profile.regions.includes(u.region))
}

export function filterOrdersForTenant(
  tenantId: string,
  orders: OrderRecord[],
  users: AdminUser[],
): OrderRecord[] {
  if (tenantId === 'cx-global') return orders
  const profile = TENANT_PROFILES[tenantId]
  if (!profile) return orders
  if (profile.companies) {
    return orders.filter((o) => profile.companies!.includes(o.company))
  }
  const allowedOwners = new Set(filterUsersForTenant(tenantId, users).map((u) => u.name))
  const matched = orders.filter((o) => allowedOwners.has(o.owner))
  return matched.length > 0 ? matched : orders.slice(0, 5)
}

export function filterInvoicesForTenant(
  tenantId: string,
  invoices: InvoiceRecord[],
  scopedOrders: OrderRecord[],
): InvoiceRecord[] {
  if (tenantId === 'cx-global') return invoices
  const companies = new Set(scopedOrders.map((o) => o.company))
  const matched = invoices.filter((inv) => companies.has(inv.client))
  return matched.length > 0 ? matched : invoices.slice(0, 4)
}
