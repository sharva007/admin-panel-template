import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, Flame, Layers } from 'lucide-react'
import { GlassSurface, Badge } from '@/components/ui'
import { HubModule } from '@/components/HubModule'
import {
  AnimatedMetricValue,
  AnimatedProgressBar,
  MotionCard,
  SPRING_SNAPPY,
} from '@/components/MotionPrimitives'
import type { AdminPageId } from '@/data/adminData'
import { cn } from '@/lib/cn'

function WorkspaceSubTabs({
  groupId,
  tabs,
  active,
  onChange,
}: {
  groupId: string
  tabs: { id: string; label: string }[]
  active: string
  onChange: (id: string) => void
}) {
  return (
    <div className="floating-pill-capsule p-1 inline-flex flex-wrap items-center gap-1">
      {tabs.map((tab) => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative px-3.5 py-1.5 rounded-pill text-xs font-semibold transition-colors',
              isActive ? 'text-white' : 'text-content-muted hover:text-ink',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`ws-tab-${groupId}`}
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-pill active-navy-pill"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function InboxPage({ onNavigate }: { onNavigate: (page: AdminPageId) => void }) {
  const [tab, setTab] = useState<'messaging' | 'approvals'>('messaging')
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Customer &amp; Internal Communications
          </p>
          <h1 className="text-2xl font-extrabold text-ink mt-0.5">
            Support Inbox &amp; <span className="text-brand">Approvals</span>
          </h1>
        </div>
        <WorkspaceSubTabs
          groupId="inbox"
          tabs={[
            { id: 'messaging', label: 'Customer Threads' },
            { id: 'approvals', label: 'Notes & Approval Chains' },
          ]}
          active={tab}
          onChange={(v) => setTab(v as typeof tab)}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {tab === 'messaging' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <HubModule
                source="dndEnterprise"
                componentKey="whatsapp-sms-inbox"
                title="WhatsApp & SMS Business Inbox"
                subtitle="Real-time enterprise customer threads with quick replies"
                actionLabel="CRM Accounts"
                onAction={() => onNavigate('crm')}
                badge="9 Unread"
              />
              <HubModule
                source="enterprise"
                componentKey="email-thread-preview"
                title="Enterprise Email Thread Console"
                subtitle="Contextual customer support and executive correspondence"
                badge="Mail Sync"
              />
            </div>
          )}

          {tab === 'approvals' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <HubModule
                source="enterprise"
                componentKey="approval-workflow-chain"
                title="Executive Approval Workflow Chain"
                subtitle="Multi-stage sign-off routing for discounts, POs & access"
                actionLabel="Finance Queue"
                onAction={() => onNavigate('finance')}
                badge="Multi-Step"
              />
              <HubModule
                source="enterprise"
                componentKey="activity-composer"
                title="Unified Activity & Note Composer"
                subtitle="Log updates, @mention teammates & schedule follow-ups"
                badge="Timeline"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function ProjectsPage({ onNavigate }: { onNavigate: (page: AdminPageId) => void }) {
  const [tab, setTab] = useState<'kanban' | 'roadmap' | 'capacity'>('kanban')

  const sprintMetrics = [
    {
      icon: Layers,
      label: 'Active Sprint Cards',
      value: '14',
      sub: '4 backlog · 4 active · 3 review · 3 done',
      pct: 74,
      badge: 'Sprint 42',
    },
    {
      icon: Flame,
      label: 'Sprint Velocity',
      value: '86 pts',
      sub: '+12% vs. Sprint 41 average',
      pct: 86,
      badge: 'On Track',
    },
    {
      icon: CheckCircle2,
      label: 'Completion Rate',
      value: '78.5%',
      sub: '3 milestones verified this week',
      pct: 79,
      badge: 'Healthy',
    },
    {
      icon: Clock,
      label: 'Avg Cycle Time',
      value: '2.4 days',
      sub: 'Down from 3.1 days last month',
      pct: 68,
      badge: '-22%',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Delivery &amp; Resource Planning
          </p>
          <h1 className="text-2xl font-extrabold text-ink mt-0.5">
            Projects, Roadmap &amp; <span className="text-brand">Schedule</span>
          </h1>
        </div>
        <WorkspaceSubTabs
          groupId="projects"
          tabs={[
            { id: 'kanban', label: 'Sprint Kanban' },
            { id: 'roadmap', label: 'Gantt & Meetings' },
            { id: 'capacity', label: 'Resource Capacity' },
          ]}
          active={tab}
          onChange={(v) => setTab(v as typeof tab)}
        />
      </div>

      {/* Animated Sprint KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {sprintMetrics.map((m, idx) => (
          <MotionCard key={m.label} delay={idx * 0.04}>
            <GlassSurface variant="strong" interactive className="rounded-xl p-4 space-y-3 h-full">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-content-muted">{m.label}</p>
                  <p className="text-xl font-extrabold font-mono text-ink mt-0.5">
                    <AnimatedMetricValue value={m.value} />
                  </p>
                </div>
                <Badge variant="brand" size="sm">
                  {m.badge}
                </Badge>
              </div>
              <AnimatedProgressBar pct={m.pct} delay={0.1 + idx * 0.06} />
              <p className="text-[11px] text-content-subtle">{m.sub}</p>
            </GlassSurface>
          </MotionCard>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {tab === 'kanban' && (
            <HubModule
              source="dndEnterprise"
              componentKey="dnd-kanban-board"
              title="Sprint & Delivery Kanban Board"
              subtitle="Drag any of the 14 active engineering & enterprise tasks across stages"
              actionLabel="DevOps Releases"
              onAction={() => onNavigate('devops')}
              badge="14 Cards"
            />
          )}

          {tab === 'roadmap' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <HubModule
                  source="dataViz"
                  componentKey="gantt-chart"
                  title="Release Roadmap Gantt"
                  subtitle="Cross-team delivery milestones & quarterly dependencies"
                  badge="Q4 Roadmap"
                />
                <HubModule
                  source="dataViz"
                  componentKey="bar-column-chart"
                  title="Sprint Velocity & Throughput"
                  subtitle="Completed story points vs. committed scope"
                  badge="Velocity"
                />
              </div>
              <HubModule
                source="crmSuite"
                componentKey="meeting-scheduler-embed"
                title="Executive & Sprint Meeting Scheduler"
                subtitle="Timezone-aware booking slots & calendar availability"
                badge="Calendar Sync"
              />
            </div>
          )}

          {tab === 'capacity' && (
            <div className="space-y-5">
              <HubModule
                source="dataViz"
                componentKey="resource-scheduler"
                title="Team Resource & Capacity Scheduler"
                subtitle="Allocate engineers, designers & sprint blocks across days"
                badge="Capacity"
              />
              <HubModule
                source="dndEnterprise"
                componentKey="dnd-shift-allocator"
                title="24/7 SRE On-Call Shift Allocator"
                subtitle="Drag-and-drop team coverage across global time zones"
                badge="On-Call"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function FinancePeoplePage({ onNavigate }: { onNavigate: (page: AdminPageId) => void }) {
  const [tab, setTab] = useState<'finance' | 'people'>('finance')
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Corporate Back-Office
          </p>
          <h1 className="text-2xl font-extrabold text-ink mt-0.5">
            Finance, Budgets &amp; <span className="text-brand">People Ops</span>
          </h1>
        </div>
        <WorkspaceSubTabs
          groupId="finance"
          tabs={[
            { id: 'finance', label: 'AP / AR & Ledgers' },
            { id: 'people', label: 'Payroll, Leave & Staff' },
          ]}
          active={tab}
          onChange={(v) => setTab(v as typeof tab)}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {tab === 'finance' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="erpSuite"
                  componentKey="accounts-payable-queue"
                  title="Accounts Payable Approval Queue"
                  subtitle="Review and approve pending vendor bills & POs"
                  actionLabel="Invoices Center"
                  onAction={() => onNavigate('commerce')}
                  badge="AP Queue"
                />
                <HubModule
                  source="erpSuite"
                  componentKey="accounts-receivable-aging"
                  title="Accounts Receivable Aging"
                  subtitle="30 / 60 / 90-day collection breakdown"
                  badge="AR Aging"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="erpSuite"
                  componentKey="general-ledger-journal"
                  title="General Ledger Journal"
                  subtitle="Double-entry accounting postings & audit trail"
                  badge="GAAP"
                />
                <HubModule
                  source="erpSuite"
                  componentKey="procurement-budget-guard"
                  title="Department Budget Guard"
                  subtitle="Track department spend caps & PO approval thresholds"
                  badge="Controls"
                />
              </div>
            </>
          )}

          {tab === 'people' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="erpSuite"
                  componentKey="payroll-run-summary"
                  title="Global Payroll Run Summary"
                  subtitle="Review gross pay, withholdings & net disbursement"
                  badge="Dec Cycle"
                  badgeVariant="success"
                />
                <HubModule
                  source="erpSuite"
                  componentKey="employee-leave-approver"
                  title="Employee Leave & PTO Approver"
                  subtitle="Approve or decline time-off requests with overlap check"
                  actionLabel="User Directory"
                  onAction={() => onNavigate('users')}
                  badge="6 Pending"
                  badgeVariant="warning"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="erpSuite"
                  componentKey="expense-claim-approver"
                  title="Team Expense Claim Queue"
                  subtitle="Audit travel & software receipts before reimbursement"
                  badge="Expenses"
                />
                <HubModule
                  source="enterprise"
                  componentKey="contact-directory-card"
                  title="Organization Leadership Directory"
                  subtitle="Department heads, direct contacts & availability"
                  badge="148 Staff"
                />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
