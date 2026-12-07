import { useState, useEffect, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  X,
  Terminal,
  ArrowRight,
  Bell,
  CheckCheck,
  UserPlus,
  ShieldCheck,
  Keyboard,
  CheckCircle2,
  AlertTriangle,
  Info,
  Lock,
} from 'lucide-react'
import { GlassSurface, Button, Input, Badge } from '@/components/ui'
import { GlassSelect } from '@/components/GlassSelect'
import {
  COMMAND_ENTRIES,
  type AdminNotification,
  type AdminUser,
  type CommandEntry,
} from '@/data/adminData'
import { flagshipAdmin20PreviewMap } from '@/registry/previews/flagshipAdmin20Previews'

export interface ToastItem {
  id: string
  title: string
  detail?: string
  tone: 'success' | 'info' | 'warning'
}

const MODAL_SPRING = { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.85 }

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[]
  onDismiss: (id: string) => void
}) {
  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.96 }}
            transition={MODAL_SPRING}
            className="pointer-events-auto"
          >
            <GlassSurface variant="strong" className="rounded-xl p-3.5 flex items-start gap-3">
              {t.tone === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
              ) : t.tone === 'warning' ? (
                <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 text-brand shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-ink">{t.title}</p>
                {t.detail && <p className="text-[11px] text-content-muted mt-0.5">{t.detail}</p>}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(t.id)}
                className="text-content-subtle hover:text-ink p-0.5"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </GlassSurface>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function RecordDetailDrawer({
  open,
  title,
  subtitle,
  badge,
  onClose,
  children,
}: {
  open: boolean
  title: string
  subtitle?: string
  badge?: string
  onClose: () => void
  children: ReactNode
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 modal-scrim flex justify-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={MODAL_SPRING}
            className="w-full max-w-md h-full p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassSurface
              variant="strong"
              className="h-full rounded-xl flex flex-col overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-line/70 bg-surface/65 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-ink truncate">{title}</h3>
                    {badge && (
                      <Badge variant="brand" size="sm">
                        {badge}
                      </Badge>
                    )}
                  </div>
                  {subtitle && (
                    <p className="text-xs text-content-muted mt-0.5 truncate">{subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-pill text-content-muted hover:text-ink hover:bg-white/10"
                  aria-label="Close inspector"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div data-lenis-prevent className="flex-1 overflow-y-auto admin-scroll p-5 space-y-4">
                {children}
              </div>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function CommandPaletteModal({
  open,
  onClose,
  onExecute,
}: {
  open: boolean
  onClose: () => void
  onExecute: (entry: CommandEntry) => void
}) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (open) setQuery('')
  }, [open])

  const filtered = COMMAND_ENTRIES.filter((entry) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.subtitle.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q)
    )
  })

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 modal-scrim flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={MODAL_SPRING}
            className="w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line/70">
                <Search className="w-4 h-4 text-brand shrink-0" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to any workspace, module, or action..."
                  className="flex-1 bg-transparent text-sm text-ink placeholder:text-content-subtle focus:outline-none"
                />
                <kbd className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-surface-raised border border-line text-content-muted">
                  Esc
                </kbd>
              </div>
              <div
                data-lenis-prevent
                className="max-h-[58vh] overflow-y-auto admin-scroll p-2 space-y-1"
              >
                {filtered.length === 0 ? (
                  <div className="py-10 text-center text-xs text-content-muted">
                    No matching workspaces or actions for "{query}".
                  </div>
                ) : (
                  filtered.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => {
                        onExecute(entry)
                        onClose()
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-brand-soft/65 transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-ink group-hover:text-brand-strong truncate">
                            {entry.title}
                          </span>
                          <Badge
                            variant={
                              entry.category === 'Action'
                                ? 'dark'
                                : entry.category === 'Module'
                                  ? 'brand'
                                  : 'neutral'
                            }
                            size="sm"
                          >
                            {entry.category}
                          </Badge>
                        </div>
                        <p className="text-xs text-content-muted truncate mt-0.5">
                          {entry.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {entry.shortcut && (
                          <kbd className="px-1.5 py-0.5 rounded bg-surface-raised border border-line text-[10px] font-mono text-content-muted">
                            {entry.shortcut}
                          </kbd>
                        )}
                        <ArrowRight className="w-4 h-4 text-content-subtle group-hover:text-brand" />
                      </div>
                    </button>
                  ))
                )}
              </div>
              <div className="px-4 py-2.5 border-t border-line/70 flex items-center justify-between text-[11px] text-content-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-brand" /> CodnestX Command (Ctrl+K)
                </span>
                <span>{filtered.length} results</span>
              </div>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function NotificationsDrawer({
  open,
  onClose,
  notifications,
  onMarkAllRead,
  onSelectNotification,
}: {
  open: boolean
  onClose: () => void
  notifications: AdminNotification[]
  onMarkAllRead: () => void
  onSelectNotification: (n: AdminNotification) => void
}) {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 modal-scrim flex justify-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: 380 }}
            animate={{ x: 0 }}
            exit={{ x: 380 }}
            transition={MODAL_SPRING}
            className="w-full max-w-md h-full p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassSurface
              variant="strong"
              className="h-full rounded-xl flex flex-col overflow-hidden"
            >
              <div className="px-4 py-3.5 border-b border-line/70 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-brand" />
                  <h3 className="text-sm font-bold text-ink">Notifications</h3>
                  {unreadCount > 0 && (
                    <Badge variant="brand" size="sm">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-xs font-medium text-brand hover:underline inline-flex items-center gap-1 px-2 py-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-1.5 rounded-pill hover:bg-surface-raised text-content-muted"
                    aria-label="Close notifications"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto admin-scroll p-3 space-y-2.5"
              >
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      onSelectNotification(n)
                      onClose()
                    }}
                    className={`w-full text-left p-3.5 rounded-lg border transition-all ${
                      n.read
                        ? 'bg-surface/60 border-line/70 hover:bg-surface-raised'
                        : 'bg-brand-soft/55 border-brand/35 hover:bg-brand-soft/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-ink">{n.title}</span>
                      <span className="text-[11px] font-mono text-content-subtle shrink-0">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-xs text-content-muted mt-1">{n.detail}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge
                        variant={
                          n.type === 'success'
                            ? 'success'
                            : n.type === 'warning'
                              ? 'warning'
                              : 'brand'
                        }
                        size="sm"
                        dot
                      >
                        Open {n.targetPage}
                      </Badge>
                      {!n.read && <span className="h-2 w-2 rounded-full bg-brand" />}
                    </div>
                  </button>
                ))}
              </div>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function AddUserModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean
  onClose: () => void
  onCreate: (user: Omit<AdminUser, 'id' | 'lastActive' | 'avatar'>) => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<AdminUser['role']>('Engineering Lead')
  const [department, setDepartment] = useState('Platform Core')
  const [region, setRegion] = useState('IN-West')
  const [mfa, setMfa] = useState(true)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    onCreate({
      name: name.trim(),
      email: email.trim(),
      role,
      department: department.trim() || 'Platform Core',
      status: 'Invited',
      mfa,
      region,
    })
    setName('')
    setEmail('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 modal-scrim flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={MODAL_SPRING}
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassSurface variant="strong" className="rounded-xl overflow-visible">
              <div className="px-5 py-4 rounded-t-xl border-b border-line/70 bg-surface/65 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-pill cyan-pill-tag flex items-center justify-center">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink">Invite Enterprise Member</h3>
                    <p className="text-[11px] text-content-muted">
                      Provisions RBAC seat &amp; SSO invitation
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-content-muted hover:text-ink p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={submit} className="p-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Full Name</label>
                  <Input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Work Email</label>
                  <Input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rohan.mehta@codnestx.io"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1">Role</label>
                    <GlassSelect
                      size="md"
                      className="w-full"
                      ariaLabel="Member role"
                      value={role}
                      onChange={(v) => setRole(v as AdminUser['role'])}
                      options={[
                        { value: 'Super Admin', label: 'Super Admin' },
                        { value: 'Engineering Lead', label: 'Engineering Lead' },
                        { value: 'Finance Ops', label: 'Finance Ops' },
                        { value: 'Security Analyst', label: 'Security Analyst' },
                        { value: 'Support Manager', label: 'Support Manager' },
                      ]}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1">Region</label>
                    <GlassSelect
                      size="md"
                      className="w-full"
                      ariaLabel="Member region"
                      value={region}
                      onChange={setRegion}
                      options={[
                        { value: 'IN-West', label: 'IN-West' },
                        { value: 'US-East', label: 'US-East' },
                        { value: 'EU-Central', label: 'EU-Central' },
                        { value: 'AP-South', label: 'AP-South' },
                      ]}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Department</label>
                  <Input
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Cloud Infra"
                  />
                </div>
                <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={mfa}
                    onChange={(e) => setMfa(e.target.checked)}
                    className="rounded border-line text-brand focus:ring-brand"
                  />
                  <span className="text-xs text-content flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" /> Enforce Hardware / TOTP MFA
                  </span>
                </label>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button type="button" variant="secondary" size="sm" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Send Enterprise Invite
                  </Button>
                </div>
              </form>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const WINDOWS_SHORTCUTS = [
  {
    group: 'Global Controls',
    items: [
      { keys: ['Ctrl', 'K'], label: 'Open Command Palette' },
      { keys: ['Ctrl', '/'], label: 'Open Keyboard Shortcuts' },
      { keys: ['Ctrl', 'B'], label: 'Toggle Sidebar Collapse' },
      { keys: ['Ctrl', 'Shift', 'L'], label: 'Switch Light / Dark Theme' },
      { keys: ['Ctrl', 'Alt', 'L'], label: 'Lock Console (Auth Flow)' },
      { keys: ['Esc'], label: 'Close Modal or Drawer' },
    ],
  },
  {
    group: 'Quick Workspace Navigation',
    items: [
      { keys: ['Alt', '1'], label: 'Executive Overview' },
      { keys: ['Alt', '2'], label: 'Analytics & BI' },
      { keys: ['Alt', '3'], label: 'CRM & Pipeline' },
      { keys: ['Alt', '4'], label: 'Orders & Billing' },
      { keys: ['Alt', '5'], label: 'Support & Inbox' },
      { keys: ['Alt', '6'], label: 'Projects & Schedule' },
      { keys: ['Alt', '7'], label: 'Users & Access' },
      { keys: ['Alt', '8'], label: 'Finance & People' },
      { keys: ['Alt', '9'], label: 'DevOps & APIs' },
    ],
  },
]

export function ShortcutsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 modal-scrim flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={MODAL_SPRING}
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-line/70 bg-surface/65 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-pill cyan-pill-tag flex items-center justify-center">
                    <Keyboard className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink">Windows Keyboard Shortcuts</h3>
                    <p className="text-[11px] text-content-muted">
                      All shortcuts active across CodnestX
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1 text-content-muted hover:text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div
                data-lenis-prevent
                className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[70vh] overflow-y-auto admin-scroll"
              >
                {WINDOWS_SHORTCUTS.map((section) => (
                  <div key={section.group} className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                      {section.group}
                    </p>
                    <div className="space-y-1.5">
                      {section.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-surface-raised/70 border border-line/70"
                        >
                          <span className="text-xs font-medium text-ink">{item.label}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            {item.keys.map((k) => (
                              <kbd
                                key={k}
                                className="px-1.5 py-0.5 rounded bg-canvas border border-line text-[10px] font-mono font-semibold text-ink"
                              >
                                {k}
                              </kbd>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function LockScreenOverlay({ locked, onUnlock }: { locked: boolean; onUnlock: () => void }) {
  const AuthFlow = flagshipAdmin20PreviewMap['auth-flow-screens']?.[0]

  return (
    <AnimatePresence>
      {locked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onUnlock}
          className="fixed inset-0 z-[65] modal-scrim flex flex-col items-center justify-center p-4 overflow-y-auto cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={MODAL_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl space-y-4 cursor-default"
          >
            <div className="glass-strong rounded-xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-pill cyan-pill-tag flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">CodnestX Session Locked</p>
                  <p className="text-xs text-content-muted">
                    Click outside, press Esc, or resume · Ctrl+Alt+L
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onUnlock}
                  className="px-4 py-2 rounded-pill cyan-pill-tag text-xs font-semibold hover:brightness-110 transition"
                >
                  Resume Admin Session →
                </button>
                <button
                  type="button"
                  onClick={onUnlock}
                  aria-label="Close lock screen"
                  className="h-8 w-8 rounded-pill border border-line bg-surface-raised/80 text-content-muted hover:text-ink inline-flex items-center justify-center transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <GlassSurface variant="strong" className="rounded-xl p-5">
              {AuthFlow ? <AuthFlow /> : null}
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
