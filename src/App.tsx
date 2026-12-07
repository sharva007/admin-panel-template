import { USER_AVATARS, getAvatarForUser } from '@/data/avatars'
import { Suspense, lazy, useState, useEffect, useCallback, useRef } from 'react'
import { flushSync } from 'react-dom'
import { motion, AnimatePresence, LayoutGroup, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import {
  LayoutDashboard,
  BarChart3,
  ShoppingBag,
  Briefcase,
  MessageSquare,
  Users,
  Landmark,
  Kanban,
  Terminal,
  Shield,
  Search,
  Bell,
  Sun,
  Moon,
  Sparkles,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  Keyboard,
  Building2,
} from 'lucide-react'
import { AmbientBackdrop, type AdminTheme } from '@/components/layout/AmbientBackdrop'
import { Badge } from '@/components/ui'
import { GlassSelect } from '@/components/GlassSelect'
import { SPRING_SNAPPY } from '@/components/MotionPrimitives'
import {
  CommandPaletteModal,
  NotificationsDrawer,
  AddUserModal,
  ShortcutsModal,
  LockScreenOverlay,
  ToastStack,
  type ToastItem,
} from '@/components/AdminOverlays'
import { OverviewPage } from '@/pages/OverviewPage'

const UsersPage = lazy(() => import('@/pages/UsersPage').then((m) => ({ default: m.UsersPage })))
const CommerceBillingPage = lazy(() =>
  import('@/pages/CommercePages').then((m) => ({ default: m.CommerceBillingPage })),
)
const InboxPage = lazy(() =>
  import('@/pages/WorkspacePages').then((m) => ({ default: m.InboxPage })),
)
const ProjectsPage = lazy(() =>
  import('@/pages/WorkspacePages').then((m) => ({ default: m.ProjectsPage })),
)
const FinancePeoplePage = lazy(() =>
  import('@/pages/WorkspacePages').then((m) => ({ default: m.FinancePeoplePage })),
)
const AnalyticsPage = lazy(() =>
  import('@/pages/EnterprisePages').then((m) => ({ default: m.AnalyticsPage })),
)
const CrmPage = lazy(() => import('@/pages/EnterprisePages').then((m) => ({ default: m.CrmPage })))
const DevOpsPage = lazy(() =>
  import('@/pages/EnterprisePages').then((m) => ({ default: m.DevOpsPage })),
)
const SecuritySettingsPage = lazy(() =>
  import('@/pages/EnterprisePages').then((m) => ({ default: m.SecuritySettingsPage })),
)
import {
  NAV_ITEMS,
  TENANT_WORKSPACES,
  filterUsersForTenant,
  filterOrdersForTenant,
  filterInvoicesForTenant,
  INITIAL_USERS,
  INITIAL_ORDERS,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  type AdminPageId,
  type NavGroup,
  type AdminUser,
  type OrderRecord,
  type InvoiceRecord,
  type AdminNotification,
  type EnvironmentName,
  type TimeRange,
  type CommandEntry,
} from '@/data/adminData'
import { cn } from '@/lib/cn'

const PAGE_ICONS: Record<AdminPageId, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  analytics: BarChart3,
  crm: Briefcase,
  commerce: ShoppingBag,
  inbox: MessageSquare,
  projects: Kanban,
  users: Users,
  finance: Landmark,
  devops: Terminal,
  security: Shield,
}

const GROUPS: NavGroup[] = [
  'Core',
  'Revenue & Customers',
  'Operations & Team',
  'Engineering & Governance',
]

const ALT_SHORTCUT_PAGES: Record<string, AdminPageId> = {
  '1': 'overview',
  '2': 'analytics',
  '3': 'crm',
  '4': 'commerce',
  '5': 'inbox',
  '6': 'projects',
  '7': 'users',
  '8': 'finance',
  '9': 'devops',
}

export default function App() {
  const [activePage, setActivePage] = useState<AdminPageId>('overview')
  const [theme, setTheme] = useState<AdminTheme>('light')

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [environment, setEnvironment] = useState<EnvironmentName>('Production')
  const [tenantId, setTenantId] = useState<string>(TENANT_WORKSPACES[0].id)
  const [timeRange, setTimeRange] = useState<TimeRange>('30D')

  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS)
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS)
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES)
  const [notifications, setNotifications] = useState<AdminNotification[]>(INITIAL_NOTIFICATIONS)
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const [cmdOpen, setCmdOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [addUserOpen, setAddUserOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const [locked, setLocked] = useState(false)

  const lenisRef = useRef<Lenis | null>(null)
  const activeTenant = TENANT_WORKSPACES.find((t) => t.id === tenantId) ?? TENANT_WORKSPACES[0]
  const scopedUsers = filterUsersForTenant(tenantId, users)
  const scopedOrders = filterOrdersForTenant(tenantId, orders, users)
  const scopedInvoices = filterInvoicesForTenant(tenantId, invoices, scopedOrders)

  const pushToast = useCallback(
    (title: string, detail?: string, tone: ToastItem['tone'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      setToasts((prev) => [...prev.slice(-3), { id, title, detail, tone }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 4200)
    },
    [],
  )

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.072,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
      smoothWheel: true,
      autoRaf: true,
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const navigateTo = useCallback((page: AdminPageId) => {
    setActivePage(page)
    setMobileMenuOpen(false)
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 0.45,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-backdrop', 'silk')
  }, [])

  const applyThemeWithTransition = useCallback(
    (next: AdminTheme, ev?: React.MouseEvent<HTMLButtonElement>) => {
      const cx = ev ? ev.clientX : Math.round(window.innerWidth * 0.9)
      const cy = ev ? ev.clientY : 40
      const endRadius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy),
      )

      const commit = () => {
        document.documentElement.setAttribute('data-theme', next)
        flushSync(() => setTheme(next))
      }

      const docAny = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> }
      }
      if (
        typeof docAny.startViewTransition === 'function' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const vt = docAny.startViewTransition(commit)
        vt.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${cx}px ${cy}px)`,
                  `circle(${Math.ceil(endRadius)}px at ${cx}px ${cy}px)`,
                ],
              },
              {
                duration: 850,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              },
            )
          })
          .catch(() => {})
      } else {
        document.documentElement.classList.add('theme-transitioning')
        commit()
        window.setTimeout(
          () => document.documentElement.classList.remove('theme-transitioning'),
          550,
        )
      }
    },
    [],
  )

  const handleToggleTheme = useCallback(
    (ev?: React.MouseEvent<HTMLButtonElement>) => {
      const next: AdminTheme = theme === 'light' ? 'dark' : theme === 'dark' ? 'cirrel' : 'light'
      applyThemeWithTransition(next, ev)
    },
    [theme, applyThemeWithTransition],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement

      if (e.ctrlKey && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((v) => !v)
      } else if (e.ctrlKey && !e.altKey && !e.shiftKey && e.key === '/') {
        e.preventDefault()
        setShortcutsOpen((v) => !v)
      } else if (e.ctrlKey && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'b' && !isInput) {
        e.preventDefault()
        setSidebarCollapsed((v) => !v)
      } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault()
        handleToggleTheme()
      } else if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'l') {
        e.preventDefault()
        setLocked((v) => !v)
      } else if (e.altKey && !e.ctrlKey && ALT_SHORTCUT_PAGES[e.key]) {
        e.preventDefault()
        navigateTo(ALT_SHORTCUT_PAGES[e.key])
      } else if (e.key === 'Escape') {
        setCmdOpen(false)
        setNotifOpen(false)
        setAddUserOpen(false)
        setShortcutsOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleToggleTheme, navigateTo])

  const handleExportUsers = () => {
    const header = 'ID,Name,Email,Role,Department,Region,MFA,Status'
    const rows = users.map((u) =>
      [u.id, u.name, u.email, u.role, u.department, u.region, u.mfa ? 'Yes' : 'No', u.status]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(','),
    )
    const csv = [header, ...rows].join('\n')
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `codnestx-users-${environment.toLowerCase()}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      // Safe fallback
    }
    pushToast(
      'Exported Users CSV',
      `${users.length} enterprise member records exported.`,
      'success',
    )
  }

  const handleTriggerDeploy = () => {
    const ver = `v4.18.${Math.floor(3 + Math.random() * 6)}`
    pushToast(
      `Deployed ${ver} to ${environment}`,
      'Zero-downtime rollout verified across 38 edge nodes.',
      'success',
    )
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `Release ${ver} deployed to ${environment}`,
        detail: 'All health checks passed in 4.2s with 0% error rate.',
        time: 'Just now',
        type: 'success',
        read: false,
        targetPage: 'devops',
      },
      ...prev,
    ])
  }

  const handleAddUser = (draft: Omit<AdminUser, 'id' | 'lastActive' | 'avatar'>) => {
    const nextId = `USR-${101 + users.length}`
    setUsers((prev) => [
      {
        ...draft,
        id: nextId,
        lastActive: 'Just invited',
        avatar: getAvatarForUser(draft.email || draft.name),
      },
      ...prev,
    ])
    pushToast(
      'Enterprise Member Invited',
      `${draft.name} (${draft.role}) added to roster.`,
      'success',
    )
  }

  const handleToggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Suspended' ? 'Active' : 'Suspended' } : u,
      ),
    )
    pushToast('Updated Member Status', `Access permissions synced for ${id}.`, 'info')
  }

  const handleDeleteUsers = (ids: string[]) => {
    setUsers((prev) => prev.filter((u) => !ids.includes(u.id)))
    pushToast(
      'Removed Selected Members',
      `${ids.length} seat(s) revoked and returned to pool.`,
      'warning',
    )
  }

  const handleAdvanceOrderStatus = (id: string) => {
    const cycle: OrderRecord['status'][] = ['Processing', 'Shipped', 'Fulfilled', 'Refunded']
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o
        const next = cycle[(cycle.indexOf(o.status) + 1) % cycle.length]
        return { ...o, status: next }
      }),
    )
    pushToast('Order Stage Updated', `Fulfillment workflow updated for ${id}.`, 'info')
  }

  const handleMarkInvoicePaid = (id: string) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status: 'Paid' } : inv)))
    pushToast('Invoice Settled', `${id} marked as Paid and posted to ledger.`, 'success')
  }

  const handleCreateInvoice = () => {
    const num = 427 + invoices.length
    const next: InvoiceRecord = {
      id: `INV-2026-${num}`,
      client: 'Apex Cloud Systems',
      plan: 'Enterprise Scale · Annual',
      amount: 19500,
      dueDate: 'Dec 30, 2026',
      status: 'Pending',
      method: 'Wire / ACH',
    }
    setInvoices((prev) => [next, ...prev])
    pushToast('Invoice Generated', `${next.id} ($19,500) added to active ledger.`, 'success')
  }

  const handleCommandExecute = (entry: CommandEntry) => {
    if (entry.page) {
      navigateTo(entry.page)
      return
    }
    switch (entry.action) {
      case 'toggle-theme':
        handleToggleTheme()
        break
      case 'toggle-sidebar':
        setSidebarCollapsed((v) => !v)
        break
      case 'add-user':
        navigateTo('users')
        setAddUserOpen(true)
        break
      case 'export-csv':
        handleExportUsers()
        break
      case 'lock-screen':
        setLocked(true)
        break
      case 'shortcuts':
        setShortcutsOpen(true)
        break
      case 'deploy':
        handleTriggerDeploy()
        break
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const renderSidebarNav = (isMobile = false) => (
    <div className="flex flex-col h-full">
      {/* Brand Header (Stacks cleanly when collapsed so logo & toggle never overlap) */}
      <div
        className={cn(
          'border-b border-white/10 flex',
          sidebarCollapsed && !isMobile
            ? 'flex-col items-center gap-2.5 py-3.5 px-2'
            : 'px-4 py-4 items-center justify-between gap-2',
        )}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <motion.div
            whileHover={{ rotate: -5, scale: 1.08 }}
            transition={SPRING_SNAPPY}
            className="h-9 w-9 rounded-xl liquid-orb-badge text-white flex items-center justify-center font-extrabold text-xs shrink-0"
          >
            CX
          </motion.div>
          {(!sidebarCollapsed || isMobile) && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
                  CodnestX
                </span>
              </div>
              <p className="text-[10px] text-slate-400 whitespace-nowrap">Enterprise Console</p>
            </div>
          )}
        </div>
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-pill text-content-muted hover:text-ink"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            transition={SPRING_SNAPPY}
            type="button"
            onClick={() => setSidebarCollapsed((v) => !v)}
            className="h-7 w-7 rounded-pill border border-white/15 bg-white/10 text-slate-300 hover:text-white inline-flex items-center justify-center transition shrink-0"
            title={sidebarCollapsed ? 'Expand Sidebar (Ctrl+B)' : 'Collapse Sidebar (Ctrl+B)'}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.2} />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" strokeWidth={2.2} />
            )}
          </motion.button>
        )}
      </div>

      {/* Tenant Switcher */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="px-3 pt-3 pb-1">
          <div className="p-2 rounded-xl bg-white/[0.06] border border-white/10 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-1">
              <span className="inline-flex items-center gap-1">
                <Building2 className="w-3 h-3 text-brand" /> Workspace
              </span>
              <span className="font-mono text-white font-bold">{activeTenant.mrr}</span>
            </div>
            <GlassSelect
              ariaLabel="Switch tenant workspace"
              className="w-full"
              size="sm"
              value={tenantId}
              onChange={setTenantId}
              options={TENANT_WORKSPACES.map((t) => ({
                value: t.id,
                label: t.name,
                dotColor: 'bg-brand',
              }))}
            />
          </div>
        </div>
      )}

      {/* Grouped Navigation */}
      <LayoutGroup id={isMobile ? 'mobile-sidebar' : 'desktop-sidebar'}>
        <nav
          data-lenis-prevent
          className="flex-1 overflow-y-auto sidebar-scroll px-3 py-3 space-y-4"
        >
          {GROUPS.map((group) => {
            const items = NAV_ITEMS.filter((i) => i.group === group)
            return (
              <div key={group}>
                {(!sidebarCollapsed || isMobile) && (
                  <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {group}
                  </p>
                )}
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = PAGE_ICONS[item.id]
                    const active = activePage === item.id
                    const dynamicBadge =
                      item.id === 'users'
                        ? String(scopedUsers.length)
                        : item.id === 'commerce'
                          ? String(scopedOrders.length)
                          : item.badge
                    return (
                      <motion.button
                        key={item.id}
                        whileHover={{ x: active ? 0 : 2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.14 }}
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        title={
                          sidebarCollapsed && !isMobile
                            ? `${item.label}${item.shortcut ? ` (${item.shortcut})` : ''}`
                            : undefined
                        }
                        className={cn(
                          'relative w-full flex items-center gap-2.5 px-3 py-2 rounded-pill text-xs font-semibold transition-colors duration-150',
                          active
                            ? 'sidebar-nav-active text-white'
                            : 'text-slate-300 hover:text-white hover:bg-white/10',
                          sidebarCollapsed && !isMobile && 'justify-center px-0',
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId={isMobile ? 'mobile-nav-pill' : 'sidebar-active-pill'}
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-pill sidebar-active-pill"
                          />
                        )}
                        <Icon
                          className={cn(
                            'relative z-10 w-4 h-4 shrink-0 transition-colors duration-150',
                            active ? 'sidebar-nav-active-icon text-white' : 'text-slate-400',
                          )}
                        />
                        {(!sidebarCollapsed || isMobile) && (
                          <>
                            <span className="relative z-10 truncate flex-1 text-left">
                              {item.label}
                            </span>
                            {dynamicBadge && (
                              <span
                                className={cn(
                                  'relative z-10 px-1.5 py-0.5 rounded-pill text-[10px] font-mono transition-colors duration-150',
                                  active
                                    ? 'sidebar-nav-active-badge bg-white/15 text-white'
                                    : 'bg-white/10 text-slate-300',
                                )}
                              >
                                {dynamicBadge}
                              </span>
                            )}
                          </>
                        )}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </nav>
      </LayoutGroup>

      {/* Compact Cluster Status */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="p-3 border-t border-white/10">
          <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-200">{environment}</span>
            <span className="text-[11px] text-slate-400">Operational</span>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-content relative flex">
        {/* Calm static architectural wash so frosted glassmorphism components shine */}
        <AmbientBackdrop theme={theme} />

        {/* Desktop Frosted Glass Sidebar */}
        <aside
          className={cn(
            'hidden lg:block shrink-0 p-3 sticky top-0 h-screen z-20 transition-[width] duration-300 ease-out',
            sidebarCollapsed ? 'w-[108px]' : 'w-[292px]',
          )}
        >
          <div className="dark-chrome-surface h-full rounded-xl overflow-hidden">
            {renderSidebarNav(false)}
          </div>
        </aside>

        {/* Mobile Slide-Over Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 lg:hidden modal-scrim flex"
              onClick={() => setMobileMenuOpen(false)}
            >
              <motion.div
                initial={{ x: -276 }}
                animate={{ x: 0 }}
                exit={{ x: -276 }}
                transition={SPRING_SNAPPY}
                className="w-[272px] h-full p-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="dark-chrome-surface h-full rounded-xl overflow-hidden">
                  {renderSidebarNav(true)}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 flex flex-col relative z-10">
          {/* Clean Floating Frosted Top Navbar */}
          <header className="sticky top-0 z-30 px-4 sm:px-6 pt-3 pb-2">
            <div className="floating-pill-capsule px-3 sm:px-4 py-2 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden h-9 w-9 rounded-pill bg-surface/80 border border-line/70 flex items-center justify-center text-ink"
                  aria-label="Open menu"
                >
                  <Menu className="w-4 h-4" />
                </button>

                <motion.button
                  whileHover={{ scale: 1.005 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={() => setCmdOpen(true)}
                  className="group flex items-center gap-2.5 h-9 px-3.5 rounded-pill bg-surface/75 hover:bg-surface border border-line/70 text-xs text-content-muted transition min-w-[165px] sm:min-w-[280px]"
                >
                  <Search className="w-3.5 h-3.5 text-brand shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12" />
                  <span className="truncate flex-1 text-left">
                    Search workspaces, modules, actions...
                  </span>
                  <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-canvas border border-line text-[10px] font-mono text-content-subtle">
                    Ctrl+K
                  </kbd>
                </motion.button>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <GlassSelect
                  ariaLabel="Select environment"
                  className="hidden md:block min-w-[164px]"
                  value={environment}
                  onChange={(val) => {
                    const env = val as EnvironmentName
                    setEnvironment(env)
                    void env
                  }}
                  options={[
                    { value: 'Production', label: 'Production', dotColor: 'bg-emerald-500' },
                    { value: 'Staging', label: 'Staging', dotColor: 'bg-amber-500' },
                    { value: 'EU-West', label: 'EU-West', dotColor: 'bg-sky-500' },
                  ]}
                />

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => setShortcutsOpen(true)}
                  title="Windows Keyboard Shortcuts (Ctrl+/)"
                  className="hidden sm:inline-flex h-9 w-9 rounded-pill bg-surface/75 hover:bg-surface border border-line/70 items-center justify-center text-content-muted hover:text-ink transition"
                >
                  <Keyboard className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={(e) => handleToggleTheme(e)}
                  title={`Theme: ${theme === 'cirrel' ? 'Cirrel Glass' : theme === 'dark' ? 'Dark' : 'Light'} · Click to switch (Ctrl+Shift+L)`}
                  className="h-9 w-9 rounded-pill bg-surface/75 hover:bg-surface border border-line/70 inline-flex items-center justify-center text-content-muted hover:text-brand transition overflow-hidden"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={theme}
                      initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.18 }}
                    >
                      {theme === 'light' ? (
                        <Moon className="w-4 h-4" />
                      ) : theme === 'dark' ? (
                        <Sparkles className="w-4 h-4" />
                      ) : (
                        <Sun className="w-4 h-4" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => setNotifOpen(true)}
                  title="Notifications"
                  className="relative h-9 w-9 rounded-pill bg-surface/75 hover:bg-surface border border-line/70 inline-flex items-center justify-center text-content-muted hover:text-ink transition"
                >
                  <Bell className={cn('w-4 h-4', unreadCount > 0 && 'bell-wiggle')} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-pill cyan-pill-tag text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => setLocked(true)}
                  title="Lock Console (Ctrl+Alt+L)"
                  className="group h-9 px-3 rounded-pill active-navy-pill text-xs font-semibold inline-flex items-center gap-2 transition hover:brightness-110"
                >
                  <img
                    src={USER_AVATARS['USR-101']}
                    alt="Aarav Patel"
                    className="h-5 w-5 rounded-full object-cover ring-1 ring-white/30"
                  />
                  <span className="hidden sm:inline">Aarav</span>
                  <Lock className="w-3 h-3 opacity-80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6" />
                </motion.button>
              </div>
            </div>
          </header>

          {/* Active Page Canvas with generous breathing room */}
          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1520px] w-full mx-auto">
            <LayoutGroup id={`page-${activePage}`}>
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 112, damping: 19, mass: 1.05 }}
              >
                <Suspense
                  fallback={
                    <div className="min-h-[320px] flex items-center justify-center text-xs text-content-muted">
                      Loading workspace…
                    </div>
                  }
                >
                  {activePage === 'overview' && (
                    <OverviewPage
                      timeRange={timeRange}
                      onTimeRangeChange={setTimeRange}
                      environment={environment}
                      tenant={activeTenant}
                      orders={scopedOrders}
                      invoices={scopedInvoices}
                      onNavigate={navigateTo}
                      onOpenCommand={() => setCmdOpen(true)}
                      onTriggerDeploy={handleTriggerDeploy}
                      onExportUsers={handleExportUsers}
                    />
                  )}
                  {activePage === 'analytics' && <AnalyticsPage onNavigate={navigateTo} />}
                  {activePage === 'crm' && <CrmPage onNavigate={navigateTo} />}
                  {activePage === 'commerce' && (
                    <CommerceBillingPage
                      orders={scopedOrders}
                      invoices={scopedInvoices}
                      onAdvanceOrderStatus={handleAdvanceOrderStatus}
                      onMarkInvoicePaid={handleMarkInvoicePaid}
                      onCreateInvoice={handleCreateInvoice}
                      onNavigate={navigateTo}
                    />
                  )}
                  {activePage === 'inbox' && <InboxPage onNavigate={navigateTo} />}
                  {activePage === 'projects' && <ProjectsPage onNavigate={navigateTo} />}
                  {activePage === 'users' && (
                    <UsersPage
                      users={scopedUsers}
                      onOpenAddUser={() => setAddUserOpen(true)}
                      onToggleUserStatus={handleToggleUserStatus}
                      onDeleteUsers={handleDeleteUsers}
                      onExportCsv={handleExportUsers}
                      onNavigate={navigateTo}
                    />
                  )}
                  {activePage === 'finance' && <FinancePeoplePage onNavigate={navigateTo} />}
                  {activePage === 'devops' && <DevOpsPage onNavigate={navigateTo} />}
                  {activePage === 'security' && (
                    <SecuritySettingsPage
                      onNavigate={navigateTo}
                      theme={theme}
                      onSelectTheme={applyThemeWithTransition}
                    />
                  )}
                </Suspense>
              </motion.div>
            </LayoutGroup>

            <footer className="mt-12 pt-4 pb-6 border-t border-line/50 flex flex-wrap items-center justify-between gap-2 text-xs text-content-subtle">
              <div className="flex items-center gap-2">
                <span className="font-bold text-ink">CodnestX</span>
                <span>·</span>
                <span>Enterprise Operations Console · v4.18.2</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="brand" size="sm" dot>
                  {environment}
                </Badge>
                <span className="font-mono text-[11px]">Ctrl+K Command · Ctrl+/ Shortcuts</span>
              </div>
            </footer>
          </main>
        </div>

        {/* Global Interactive Overlays */}
        <CommandPaletteModal
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onExecute={handleCommandExecute}
        />
        <NotificationsDrawer
          open={notifOpen}
          onClose={() => setNotifOpen(false)}
          notifications={notifications}
          onMarkAllRead={() => {
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            void 0
          }}
          onSelectNotification={(n) => {
            setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)))
            navigateTo(n.targetPage)
          }}
        />
        <AddUserModal
          open={addUserOpen}
          onClose={() => setAddUserOpen(false)}
          onCreate={handleAddUser}
        />
        <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
        <LockScreenOverlay locked={locked} onUnlock={() => setLocked(false)} />
        <ToastStack
          toasts={toasts}
          onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
        />
      </div>
    </MotionConfig>
  )
}
