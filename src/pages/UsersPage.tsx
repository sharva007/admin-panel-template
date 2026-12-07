import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  UserPlus,
  Download,
  ShieldCheck,
  ShieldAlert,
  CheckSquare,
  Trash2,
  RefreshCw,
  Users,
  Lock,
  Mail,
  Eye,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { GlassSurface, Button, Input, Badge } from '@/components/ui'
import { HubModule } from '@/components/HubModule'
import { GlassSelect } from '@/components/GlassSelect'
import { RecordDetailDrawer } from '@/components/AdminOverlays'
import type { AdminPageId, AdminUser } from '@/data/adminData'
import { cn } from '@/lib/cn'

interface UsersPageProps {
  users: AdminUser[]
  onOpenAddUser: () => void
  onToggleUserStatus: (id: string) => void
  onDeleteUsers: (ids: string[]) => void
  onExportCsv: () => void
  onNavigate: (page: AdminPageId) => void
}

const PAGE_SIZE = 8

export function UsersPage({
  users,
  onOpenAddUser,
  onToggleUserStatus,
  onDeleteUsers,
  onExportCsv,
  onNavigate,
}: UsersPageProps) {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [regionFilter, setRegionFilter] = useState<string>('All')
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [subTab, setSubTab] = useState<'directory' | 'rbac' | 'sessions'>('directory')
  const [inspectedUser, setInspectedUser] = useState<AdminUser | null>(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return users.filter((u) => {
      if (roleFilter !== 'All' && u.role !== roleFilter) return false
      if (statusFilter !== 'All' && u.status !== statusFilter) return false
      if (regionFilter !== 'All' && u.region !== regionFilter) return false
      if (!q) return true
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
      )
    })
  }, [users, search, roleFilter, statusFilter, regionFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const mfaCount = users.filter((u) => u.mfa).length
  const mfaPct = users.length ? Math.round((mfaCount / users.length) * 100) : 0

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const toggleSelectAll = () => {
    const pageIds = pageRows.map((u) => u.id)
    const allSelected = pageIds.every((id) => selectedIds.includes(id))
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Identity &amp; Access Management
          </p>
          <h1 className="text-2xl font-extrabold text-ink mt-0.5">
            Users, Roles &amp; <span className="text-brand">Access Control</span>
          </h1>
        </div>

        <div className="floating-pill-capsule p-1 inline-flex items-center gap-1">
          {[
            { id: 'directory', label: 'User Directory' },
            { id: 'rbac', label: 'RBAC & SCIM' },
            { id: 'sessions', label: 'MFA & Sessions' },
          ].map((tab) => {
            const active = subTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id as typeof subTab)}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-pill text-xs font-semibold transition-colors',
                  active ? 'text-white' : 'text-content-muted hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="users-subtab"
                    transition={{ type: 'spring', stiffness: 400, damping: 34, mass: 0.8 }}
                    className="absolute inset-0 rounded-pill active-navy-pill"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {subTab === 'directory' && (
        <>
          {/* Summary KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Users,
                label: 'Total Directory Seats',
                value: String(users.length),
                tag: 'Provisioned',
              },
              {
                icon: ShieldCheck,
                label: 'Active Members',
                value: String(users.filter((u) => u.status === 'Active').length),
                tag: 'Verified',
              },
              {
                icon: Lock,
                label: 'MFA Adoption',
                value: `${mfaPct}%`,
                tag: `${mfaCount}/${users.length}`,
              },
              {
                icon: Mail,
                label: 'Pending Invites',
                value: String(users.filter((u) => u.status === 'Invited').length),
                tag: 'Awaiting SSO',
              },
            ].map((stat) => (
              <GlassSurface
                key={stat.label}
                variant="strong"
                interactive
                className="rounded-xl p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-content-muted">{stat.label}</p>
                  <p className="text-xl font-extrabold font-mono text-ink mt-1">{stat.value}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <div className="h-8 w-8 rounded-lg bg-brand-soft text-brand flex items-center justify-center">
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <Badge variant="brand" size="sm">
                    {stat.tag}
                  </Badge>
                </div>
              </GlassSurface>
            ))}
          </div>

          <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
            {/* Toolbar */}
            <div className="p-4 border-b border-line/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 text-content-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setPage(1)
                    }}
                    placeholder="Search name, email, department..."
                    className="pl-9 h-9 text-xs"
                  />
                </div>
                <GlassSelect
                  ariaLabel="Filter by role"
                  className="w-[156px]"
                  value={roleFilter}
                  onChange={(v) => {
                    setRoleFilter(v)
                    setPage(1)
                  }}
                  options={[
                    { value: 'All', label: 'All Roles' },
                    { value: 'Super Admin', label: 'Super Admin' },
                    { value: 'Engineering Lead', label: 'Engineering Lead' },
                    { value: 'Finance Ops', label: 'Finance Ops' },
                    { value: 'Security Analyst', label: 'Security Analyst' },
                    { value: 'Support Manager', label: 'Support Manager' },
                  ]}
                />
                <GlassSelect
                  ariaLabel="Filter by status"
                  className="w-[136px]"
                  value={statusFilter}
                  onChange={(v) => {
                    setStatusFilter(v)
                    setPage(1)
                  }}
                  options={[
                    { value: 'All', label: 'All Statuses' },
                    { value: 'Active', label: 'Active', dotColor: 'bg-emerald-400' },
                    { value: 'Invited', label: 'Invited', dotColor: 'bg-sky-400' },
                    { value: 'Suspended', label: 'Suspended', dotColor: 'bg-rose-400' },
                  ]}
                />
                <GlassSelect
                  ariaLabel="Filter by region"
                  className="w-[134px]"
                  value={regionFilter}
                  onChange={(v) => {
                    setRegionFilter(v)
                    setPage(1)
                  }}
                  options={[
                    { value: 'All', label: 'All Regions' },
                    { value: 'IN-West', label: 'IN-West' },
                    { value: 'EU-Central', label: 'EU-Central' },
                    { value: 'EU-West', label: 'EU-West' },
                    { value: 'US-East', label: 'US-East' },
                    { value: 'US-West', label: 'US-West' },
                    { value: 'AP-South', label: 'AP-South' },
                  ]}
                />
              </div>

              <div className="flex items-center gap-2">
                {selectedIds.length > 0 && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      onDeleteUsers(selectedIds)
                      setSelectedIds([])
                    }}
                    className="text-danger border-danger/30"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove ({selectedIds.length})
                  </Button>
                )}
                <Button variant="secondary" size="sm" onClick={onExportCsv}>
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </Button>
                <Button variant="primary" size="sm" onClick={onOpenAddUser}>
                  <UserPlus className="w-3.5 h-3.5" /> Invite Member
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto admin-scroll">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line/70 bg-surface-raised/70 text-[11px] uppercase tracking-wider text-content-muted">
                    <th className="py-3 px-4 w-10">
                      <button
                        type="button"
                        onClick={toggleSelectAll}
                        className="text-content-muted hover:text-brand"
                        aria-label="Select page users"
                      >
                        <CheckSquare className="w-4 h-4" />
                      </button>
                    </th>
                    <th className="py-3 px-4 font-semibold">Member</th>
                    <th className="py-3 px-4 font-semibold">Role &amp; Dept</th>
                    <th className="py-3 px-4 font-semibold">Region</th>
                    <th className="py-3 px-4 font-semibold">MFA</th>
                    <th className="py-3 px-4 font-semibold">Last Active</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/50 text-xs">
                  {pageRows.map((u) => {
                    const checked = selectedIds.includes(u.id)
                    return (
                      <tr
                        key={u.id}
                        className={cn(
                          'transition-colors hover:bg-brand-soft/35',
                          checked && 'bg-brand-soft/50',
                        )}
                      >
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSelect(u.id)}
                            className="rounded border-line text-brand focus:ring-brand"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={u.avatar}
                              alt={u.name}
                              loading="lazy"
                              className="h-8 w-8 rounded-lg object-cover ring-1 ring-line/80 shrink-0 bg-surface-raised"
                            />
                            <div>
                              <p className="font-bold text-ink">{u.name}</p>
                              <p className="text-[11px] text-content-muted font-mono">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-ink">{u.role}</p>
                          <p className="text-[11px] text-content-muted">{u.department}</p>
                        </td>
                        <td className="py-3 px-4 font-mono text-content-muted">{u.region}</td>
                        <td className="py-3 px-4">
                          {u.mfa ? (
                            <span className="inline-flex items-center gap-1 text-success font-semibold">
                              <ShieldCheck className="w-3.5 h-3.5" /> Enabled
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-warning font-semibold">
                              <ShieldAlert className="w-3.5 h-3.5" /> Pending
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-content-muted">{u.lastActive}</td>
                        <td className="py-3 px-4">
                          <Badge
                            variant={
                              u.status === 'Active'
                                ? 'success'
                                : u.status === 'Invited'
                                  ? 'brand'
                                  : 'danger'
                            }
                            size="sm"
                            dot
                          >
                            {u.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setInspectedUser(u)}
                              className="p-1.5 rounded-lg border border-line bg-surface hover:border-brand hover:text-brand transition"
                              title="Inspect Member Profile"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleUserStatus(u.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill text-[11px] font-semibold border border-line bg-surface hover:border-brand hover:text-brand transition"
                            >
                              <RefreshCw className="w-3 h-3" />
                              {u.status === 'Suspended' ? 'Activate' : 'Suspend'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                  {pageRows.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-10 text-center text-content-muted">
                        No members match your current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-4 py-3 border-t border-line/70 bg-surface-raised/50 flex flex-wrap items-center justify-between gap-2 text-xs text-content-muted">
              <span>
                Showing <strong className="text-ink">{pageRows.length}</strong> of{' '}
                <strong className="text-ink">{filtered.length}</strong> members
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="h-7 px-2.5 rounded-lg border border-line bg-surface text-ink disabled:opacity-40 inline-flex items-center gap-1 text-[11px] font-semibold"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                <span className="px-2 font-mono text-[11px]">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="h-7 px-2.5 rounded-lg border border-line bg-surface text-ink disabled:opacity-40 inline-flex items-center gap-1 text-[11px] font-semibold"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </GlassSurface>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <HubModule
              source="enterprise"
              componentKey="user-invite-card"
              title="Quick Seat Provisioning"
              subtitle="Provision new department seats & SSO invites"
              actionLabel="Finance & People"
              onAction={() => onNavigate('finance')}
              badge="Seats"
            />
            <HubModule
              source="adminSuite"
              componentKey="license-seat-manager"
              title="Enterprise License Allocator"
              subtitle="Track active vs. reserved seats across departments"
              actionLabel="Billing Plans"
              onAction={() => onNavigate('commerce')}
              badge="Licensing"
              darkHeader
            />
          </div>
        </>
      )}

      {subTab === 'rbac' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <HubModule
              source="enterprise"
              componentKey="rbac-permission-matrix"
              title="RBAC Permission Matrix"
              subtitle="Toggle granular read/write/admin privileges per role"
              actionLabel="Audit Log"
              onAction={() => onNavigate('security')}
              badge="Interactive"
              darkHeader
            />
            <HubModule
              source="adminSuite"
              componentKey="role-hierarchy-builder"
              title="Role Inheritance Hierarchy"
              subtitle="Visual role escalation & policy inheritance"
              badge="Governance"
            />
          </div>
          <HubModule
            source="adminSuite"
            componentKey="scim-directory-sync"
            title="SCIM 2.0 Directory Sync"
            subtitle="Automated provisioning & group sync with Okta and Entra ID"
            badge="Okta Synced"
            badgeVariant="success"
          />
        </div>
      )}

      {subTab === 'sessions' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <HubModule
            source="adminSuite"
            componentKey="mfa-enforcement-panel"
            title="MFA & Passkey Policy"
            subtitle="Enforce WebAuthn, TOTP & hardware keys"
            badge="Zero-Trust"
            darkHeader
          />
          <HubModule
            source="enterprise"
            componentKey="session-manager"
            title="Active Device Sessions"
            subtitle="Inspect and revoke live admin sessions"
            badge="Live"
            badgeVariant="success"
          />
        </div>
      )}

      {/* Member Detail Inspector Drawer */}
      <RecordDetailDrawer
        open={Boolean(inspectedUser)}
        title={inspectedUser?.name ?? ''}
        subtitle={inspectedUser?.email}
        badge={inspectedUser?.status}
        onClose={() => setInspectedUser(null)}
      >
        {inspectedUser && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-raised/70 border border-line/70">
              <img
                src={inspectedUser.avatar}
                alt={inspectedUser.name}
                className="h-12 w-12 rounded-xl object-cover ring-1 ring-line/80 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">{inspectedUser.name}</p>
                <p className="text-[11px] text-content-muted truncate">
                  {inspectedUser.role} · {inspectedUser.department}
                </p>
              </div>
            </div>
            <div className="space-y-2.5 p-3.5 rounded-lg bg-surface-raised/70 border border-line/70">
              <div className="flex justify-between">
                <span className="text-content-muted">Member ID</span>
                <span className="font-mono font-bold text-ink">{inspectedUser.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-content-muted">Role</span>
                <span className="font-semibold text-ink">{inspectedUser.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-content-muted">Department</span>
                <span className="font-semibold text-ink">{inspectedUser.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-content-muted">Primary Region</span>
                <span className="font-mono text-ink">{inspectedUser.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-content-muted">Hardware / TOTP MFA</span>
                <Badge variant={inspectedUser.mfa ? 'success' : 'warning'} size="sm">
                  {inspectedUser.mfa ? 'Enforced' : 'Pending'}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-content-muted">Last Seen</span>
                <span className="font-mono text-ink">{inspectedUser.lastActive}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={() => {
                  onToggleUserStatus(inspectedUser.id)
                  setInspectedUser(null)
                }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {inspectedUser.status === 'Suspended' ? 'Reactivate Member' : 'Suspend Access'}
              </Button>
            </div>
          </div>
        )}
      </RecordDetailDrawer>
    </div>
  )
}
