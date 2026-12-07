import { USER_AVATARS } from '@/data/avatars'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState, type ComponentType, type DragEvent } from 'react'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'
import { cn } from '@/lib/cn'

/* ==========================================================================
   PART 1: 6 REAL HTML5 DRAG-AND-DROP COMPONENTS
   ========================================================================== */
function DndKanbanBoardDemo() {
  const cols = ['Backlog', 'In Progress', 'Review', 'Done'] as const
  const [cards, setCards] = useState([
    { id: 'c1', title: 'Acme Corp SSO Rollout', val: '$48k · P1', col: 'Backlog' },
    { id: 'c5', title: 'EU-West GDPR Data Residency', val: '$32k · P1', col: 'Backlog' },
    { id: 'c6', title: 'Webhook Retry Backoff Policy', val: '$18k · P2', col: 'Backlog' },
    { id: 'c7', title: 'Tenant Billing PDF Export', val: '$14k · P3', col: 'Backlog' },
    { id: 'c2', title: 'ERP Ledger Auto-Sync v2', val: '$92k · P1', col: 'In Progress' },
    { id: 'c8', title: 'SCIM 2.0 Okta Group Mapping', val: '$54k · P1', col: 'In Progress' },
    { id: 'c9', title: 'Edge Rate Limiter Telemetry', val: '$29k · P2', col: 'In Progress' },
    { id: 'c10', title: 'AestheticArc Dedicated VPC', val: '$76k · P1', col: 'In Progress' },
    { id: 'c3', title: 'Q4 SOC 2 Security Audit', val: '$35k · P1', col: 'Review' },
    { id: 'c11', title: 'Multi-Currency FX Settlement', val: '$44k · P2', col: 'Review' },
    { id: 'c12', title: 'API Trace Waterfall Sampler', val: '$22k · P2', col: 'Review' },
    { id: 'c4', title: 'Northwind Cloud Expansion', val: '$64k · Done', col: 'Done' },
    { id: 'c13', title: 'Zero-Downtime Canary Rollout', val: '$51k · Done', col: 'Done' },
    { id: 'c14', title: 'Vertex Global Annual Renewal', val: '$48k · Done', col: 'Done' },
  ])
  const [dragId, setDragId] = useState<string | null>(null)
  const [overCol, setOverCol] = useState<string | null>(null)

  const onDropCol = (col: string) => {
    if (dragId) {
      setCards((prev) => prev.map((c) => (c.id === dragId ? { ...c, col } : c)))
    }
    setDragId(null)
    setOverCol(null)
  }

  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">
          Drag &amp; Drop Deal Kanban (Drag any card across columns)
        </span>
        <StatusPill tone="brand">{dragId ? 'Dragging card…' : 'HTML5 DnD Ready'}</StatusPill>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {cols.map((col) => {
          const items = cards.filter((c) => c.col === col)
          return (
            <div
              key={col}
              onDragOver={(e: DragEvent) => {
                e.preventDefault()
                setOverCol(col)
              }}
              onDragLeave={() => setOverCol((cur) => (cur === col ? null : cur))}
              onDrop={(e: DragEvent) => {
                e.preventDefault()
                onDropCol(col)
              }}
              className={cn(
                'min-h-[140px] space-y-2 rounded-xl border p-2.5 transition-all',
                overCol === col
                  ? 'border-brand bg-brand-soft/35 ring-2 ring-brand/25'
                  : 'border-line/60 bg-surface-raised/45',
              )}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-ink">
                <span>{col}</span>
                <span className="font-mono text-content-muted">{items.length}</span>
              </div>
              {items.map((card) => (
                <motion.div
                  key={card.id}
                  layout
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  draggable
                  onDragStart={() => setDragId(card.id)}
                  onDragEnd={() => {
                    setDragId(null)
                    setOverCol(null)
                  }}
                  className={cn(
                    'cursor-grab rounded-lg border border-line/70 bg-surface p-2.5 text-xs shadow-sm active:cursor-grabbing',
                    dragId === card.id && 'opacity-50 ring-2 ring-brand',
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-medium text-ink">{card.title}</span>
                    <span className="text-content-subtle">⋮⋮</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] font-semibold text-brand">
                    {card.val}
                  </div>
                </motion.div>
              ))}
            </div>
          )
        })}
      </div>
    </StageFrame>
  )
}

function DndSortableListDemo() {
  const [items, setItems] = useState([
    { id: '1', label: 'P1 · Enable SAML SSO Enforcement', tag: 'Security' },
    { id: '2', label: 'P2 · Migrate Warehouse Inventory Bins', tag: 'ERP' },
    { id: '3', label: 'P3 · Launch Q4 Enterprise Renewal Sequence', tag: 'CRM' },
    { id: '4', label: 'P4 · Audit Webhook Retry Latency', tag: 'Admin' },
  ])
  const [dragIdx, setDragIdx] = useState<number | null>(null)

  const move = (from: number, to: number) => {
    if (from === to) return
    setItems((prev) => {
      const next = [...prev]
      const [item] = next.splice(from, 1)
      next.splice(to, 0, item)
      return next
    })
  }

  return (
    <StageFrame className="space-y-2.5">
      <p className="text-xs text-content-muted">
        Drag rows by handle (⋮⋮) to reprioritize backlog order
      </p>
      {items.map((it, i) => (
        <motion.div
          key={it.id}
          layout
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          draggable
          onDragStart={() => setDragIdx(i)}
          onDragOver={(e) => {
            e.preventDefault()
          }}
          onDrop={(e) => {
            e.preventDefault()
            if (dragIdx !== null) move(dragIdx, i)
            setDragIdx(null)
          }}
          className={cn(
            'flex cursor-grab items-center justify-between gap-3 rounded-xl border border-line/65 bg-surface-raised/60 px-3.5 py-2.5 text-xs transition-all hover:border-brand/45 active:cursor-grabbing',
            dragIdx === i && 'opacity-50 ring-2 ring-brand',
          )}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-content-subtle">⋮⋮</span>
            <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-soft font-mono text-[10px] font-bold text-brand">
              {i + 1}
            </span>
            <span className="font-medium text-ink">{it.label}</span>
          </div>
          <StatusPill tone="brand">{it.tag}</StatusPill>
        </motion.div>
      ))}
    </StageFrame>
  )
}

function DndDashboardBuilderDemo() {
  const [widgets, setWidgets] = useState([
    { id: 'w1', title: 'Monthly ARR', val: '$482k', delta: '+14%' },
    { id: 'w2', title: 'Active Tenants', val: '1,248', delta: '+8%' },
    { id: 'w3', title: 'Open PO Value', val: '$118k', delta: '12 POs' },
    { id: 'w4', title: 'API Uptime', val: '99.98%', delta: 'Healthy' },
  ])
  const [dragIdx, setDragIdx] = useState<number | null>(null)

  const swap = (from: number, to: number) => {
    if (from === to) return
    setWidgets((prev) => {
      const copy = [...prev]
      const [moved] = copy.splice(from, 1)
      copy.splice(to, 0, moved)
      return copy
    })
  }

  return (
    <StageFrame className="space-y-3">
      <p className="text-xs text-content-muted">
        Drag any KPI widget onto another slot to customize your admin dashboard layout
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {widgets.map((w, i) => (
          <motion.div
            key={w.id}
            layout
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            draggable
            onDragStart={() => setDragIdx(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (dragIdx !== null) swap(dragIdx, i)
              setDragIdx(null)
            }}
            className={cn(
              'cursor-grab rounded-xl border border-line/65 bg-surface-raised/60 p-4 transition-all hover:border-brand/50 active:cursor-grabbing',
              dragIdx === i && 'opacity-50 ring-2 ring-brand',
            )}
          >
            <div className="flex items-center justify-between text-xs text-content-muted">
              <span>{w.title}</span>
              <span className="font-mono">⋮⋮</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-xl font-bold text-ink">{w.val}</span>
              <StatusPill tone="success">{w.delta}</StatusPill>
            </div>
          </motion.div>
        ))}
      </div>
    </StageFrame>
  )
}

function DndColumnTableDemo() {
  const [cols, setCols] = useState<('order' | 'customer' | 'region' | 'amount')[]>([
    'order',
    'customer',
    'region',
    'amount',
  ])
  const [dragCol, setDragCol] = useState<number | null>(null)
  const labels = { order: 'Order #', customer: 'Customer', region: 'Region', amount: 'Amount' }
  const rows = [
    { order: '#10484', customer: 'Juniper Foods', region: 'West', amount: '$3,115' },
    { order: '#10491', customer: 'Northwind', region: 'East', amount: '$1,980' },
  ]

  const reorder = (from: number, to: number) => {
    if (from === to) return
    setCols((prev) => {
      const next = [...prev]
      const [c] = next.splice(from, 1)
      next.splice(to, 0, c)
      return next
    })
  }

  return (
    <StageFrame className="space-y-3">
      <p className="text-xs text-content-muted">
        Drag any table column header left or right to reorder columns dynamically
      </p>
      <div className="overflow-x-auto rounded-xl border border-line/60">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-line/60 bg-surface-raised/70">
              {cols.map((c, i) => (
                <th
                  key={c}
                  draggable
                  onDragStart={() => setDragCol(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault()
                    if (dragCol !== null) reorder(dragCol, i)
                    setDragCol(null)
                  }}
                  className="cursor-grab px-4 py-2.5 font-semibold text-ink hover:bg-brand-soft/35 active:cursor-grabbing"
                >
                  ⋮⋮ {labels[c]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.order} className="border-b border-line/40 last:border-0">
                {cols.map((c) => (
                  <td key={c} className="px-4 py-2.5 font-mono text-content">
                    {r[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StageFrame>
  )
}

function DndWorkflowCanvasDemo() {
  const palette = ['Webhook Trigger', 'Enrich CRM Lead', 'Send Slack Alert', 'Create ERP Invoice']
  const [steps, setSteps] = useState(['Webhook Trigger', 'Enrich CRM Lead'])
  const [dragLabel, setDragLabel] = useState<string | null>(null)

  return (
    <StageFrame className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-content-muted">Drag node into flow:</span>
        {palette.map((node) => (
          <span
            key={node}
            draggable
            onDragStart={() => setDragLabel(node)}
            className="cursor-grab rounded-pill border border-brand/35 bg-brand-soft/60 px-3 py-1 text-xs font-medium text-brand active:cursor-grabbing"
          >
            + {node}
          </span>
        ))}
      </div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          if (dragLabel) setSteps((p) => [...p, dragLabel])
          setDragLabel(null)
        }}
        className="min-h-[96px] rounded-xl border-2 border-dashed border-brand/40 bg-surface-raised/40 p-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((s, i) => (
            <div key={`${s}-${i}`} className="flex items-center gap-2">
              <div className="flex items-center gap-2 rounded-lg border border-line/70 bg-surface px-3 py-1.5 text-xs font-semibold text-ink shadow-sm">
                <span className="font-mono text-brand">{i + 1}.</span> {s}
                <button
                  type="button"
                  onClick={() => setSteps((p) => p.filter((_, idx) => idx !== i))}
                  className="text-content-subtle hover:text-danger"
                >
                  ✕
                </button>
              </div>
              {i < steps.length - 1 && <span className="font-mono text-brand">→</span>}
            </div>
          ))}
        </div>
      </div>
    </StageFrame>
  )
}

function DndShiftAllocatorDemo() {
  const shifts = ['Morning', 'Afternoon', 'Night'] as const
  const [staff, setStaff] = useState([
    { id: 's1', name: 'Aarav P.', shift: 'Morning' },
    { id: 's2', name: 'Maya S.', shift: 'Afternoon' },
    { id: 's3', name: 'Kabir M.', shift: 'Night' },
    { id: 's4', name: 'Priya D.', shift: 'Morning' },
  ])
  const [dragId, setDragId] = useState<string | null>(null)

  return (
    <StageFrame className="space-y-3">
      <p className="text-xs text-content-muted">Drag staff badges between warehouse shifts</p>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {shifts.map((sh) => (
          <div
            key={sh}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (dragId) setStaff((p) => p.map((x) => (x.id === dragId ? { ...x, shift: sh } : x)))
              setDragId(null)
            }}
            className="min-h-[100px] space-y-2 rounded-xl border border-line/60 bg-surface-raised/50 p-3"
          >
            <div className="text-xs font-semibold text-ink">{sh} Shift</div>
            {staff
              .filter((x) => x.shift === sh)
              .map((person) => (
                <motion.div
                  key={person.id}
                  layout
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  draggable
                  onDragStart={() => setDragId(person.id)}
                  className="cursor-grab rounded-pill border border-brand/35 bg-surface px-3 py-1 text-xs font-medium text-ink shadow-sm active:cursor-grabbing"
                >
                  ⋮⋮ {person.name}
                </motion.div>
              ))}
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   PART 2: 9 NEW UNIMPLEMENTED CRM COMPONENTS
   ========================================================================== */
function AbmTargetBoardDemo() {
  const [tier, setTier] = useState<'All' | 'Tier 1' | 'Tier 2'>('All')
  const accounts = [
    { name: 'GlobalBank FinTech', tier: 'Tier 1', heat: 94, arr: '$280k' },
    { name: 'Apex BioLabs', tier: 'Tier 1', heat: 86, arr: '$195k' },
    { name: 'Velo Logistics', tier: 'Tier 2', heat: 72, arr: '$90k' },
  ]
  const vis = tier === 'All' ? accounts : accounts.filter((a) => a.tier === tier)
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-1.5">
        {(['All', 'Tier 1', 'Tier 2'] as const).map((t) => (
          <PillBtn
            key={t}
            size="xs"
            variant={tier === t ? 'brand' : 'secondary'}
            onClick={() => setTier(t)}
          >
            {t}
          </PillBtn>
        ))}
      </div>
      {vis.map((a) => (
        <div
          key={a.name}
          className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="text-ink">{a.name}</strong> ·{' '}
            <span className="text-brand">{a.tier}</span>
          </span>
          <span className="font-mono text-ink">
            Intent {a.heat}% · <strong>{a.arr}</strong>
          </span>
        </div>
      ))}
    </StageFrame>
  )
}

function LeadDeduplicationDemo() {
  const [pick, setPick] = useState<{ email: 'A' | 'B'; phone: 'A' | 'B' }>({
    email: 'A',
    phone: 'B',
  })
  const [merged, setMerged] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        <button
          type="button"
          onClick={() => setPick((p) => ({ ...p, email: 'A' }))}
          className={cn(
            'rounded-lg border p-2.5 text-left',
            pick.email === 'A' ? 'border-brand bg-brand-soft/30' : 'border-line/60',
          )}
        >
          <div className="text-[10px] text-content-muted">Record A · Email</div>
          <div className="font-mono text-ink">priya@acme.io</div>
        </button>
        <button
          type="button"
          onClick={() => setPick((p) => ({ ...p, email: 'B' }))}
          className={cn(
            'rounded-lg border p-2.5 text-left',
            pick.email === 'B' ? 'border-brand bg-brand-soft/30' : 'border-line/60',
          )}
        >
          <div className="text-[10px] text-content-muted">Record B · Email</div>
          <div className="font-mono text-ink">priya.shah@acme.com</div>
        </button>
      </div>
      <div className="flex items-center justify-between">
        <StatusPill tone={merged ? 'success' : 'warning'}>
          {merged ? 'Merged Cleanly ✓' : '2 Duplicate Contacts Found'}
        </StatusPill>
        <PillBtn size="xs" variant="brand" onClick={() => setMerged(true)}>
          Merge Selected Fields
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function CampaignAttributionDemo() {
  const [model, setModel] = useState<'First Touch' | 'Last Touch' | 'Linear'>('Linear')
  const data = {
    'First Touch': [55, 25, 20],
    'Last Touch': [20, 35, 45],
    Linear: [34, 33, 33],
  }[model]
  const ch = ['Organic Search', 'LinkedIn ABM', 'Executive Webinar']
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-1.5">
        {(['First Touch', 'Last Touch', 'Linear'] as const).map((m) => (
          <PillBtn
            key={m}
            size="xs"
            variant={model === m ? 'brand' : 'secondary'}
            onClick={() => setModel(m)}
          >
            {m}
          </PillBtn>
        ))}
      </div>
      <div className="space-y-2">
        {ch.map((c, i) => (
          <MeterBar key={c} label={c} value={data[i]} tone="brand" />
        ))}
      </div>
    </StageFrame>
  )
}

function SalesPlaybookRunnerDemo() {
  const [meddpicc, setMeddpicc] = useState([
    { k: 'Metrics Quantified', ok: true },
    { k: 'Economic Buyer Engaged', ok: true },
    { k: 'Decision Criteria Locked', ok: false },
    { k: 'Champion Confirmed', ok: true },
  ])
  const pct = Math.round((meddpicc.filter((m) => m.ok).length / meddpicc.length) * 100)
  return (
    <StageFrame className="space-y-3">
      <MeterBar
        label="MEDDPICC Deal Qualification"
        value={pct}
        tone={pct >= 75 ? 'success' : 'warning'}
      />
      <div className="grid gap-1.5 sm:grid-cols-2">
        {meddpicc.map((m, i) => (
          <button
            key={m.k}
            type="button"
            onClick={() =>
              setMeddpicc((p) => p.map((x, idx) => (idx === i ? { ...x, ok: !x.ok } : x)))
            }
            className="rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-left text-xs text-ink"
          >
            <span className="mr-2 text-brand">{m.ok ? '☑' : '☐'}</span>
            {m.k}
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

function QbrBuilderDemo() {
  const [sections, setSections] = useState([
    { name: 'Executive Usage Highlights', on: true },
    { name: 'ROI & Cost Savings Summary', on: true },
    { name: 'Upcoming Roadmap & Renewal', on: true },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {sections.map((s, i) => (
        <button
          key={s.name}
          type="button"
          onClick={() =>
            setSections((p) => p.map((x, idx) => (idx === i ? { ...x, on: !x.on } : x)))
          }
          className="flex w-full items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs text-ink"
        >
          <span>
            {s.on ? '✓' : '○'} {s.name}
          </span>
          <StatusPill tone={s.on ? 'success' : 'neutral'}>
            {s.on ? 'Included' : 'Hidden'}
          </StatusPill>
        </button>
      ))}
    </StageFrame>
  )
}

interface InboxMessage {
  id: string
  from: 'customer' | 'agent'
  text: string
  time: string
  channel: 'WhatsApp' | 'SMS'
  read?: boolean
}

interface InboxThread {
  id: string
  name: string
  company: string
  avatar: string
  channel: 'WhatsApp' | 'SMS'
  online: boolean
  unread: number
  autoReply: string
  messages: InboxMessage[]
}

const INITIAL_INBOX_THREADS: InboxThread[] = [
  {
    id: 'th-1',
    name: 'Meera Joshi',
    company: 'AestheticArc',
    avatar: USER_AVATARS['USR-104'],
    channel: 'WhatsApp',
    online: true,
    unread: 2,
    autoReply: 'Got it, reviewing the prorated quote with finance right now. Thanks!',
    messages: [
      {
        id: 'm-1',
        from: 'customer',
        text: 'Hi team — can we upgrade our dedicated VPC cluster to 100 seats before Friday?',
        time: '10:42 AM',
        channel: 'WhatsApp',
      },
      {
        id: 'm-2',
        from: 'agent',
        text: 'Yes, capacity is reserved on IN-West. Sending the prorated Enterprise quote link now.',
        time: '10:44 AM',
        channel: 'WhatsApp',
        read: true,
      },
    ],
  },
  {
    id: 'th-2',
    name: 'Kenji Sato',
    company: 'Sakura Logistics',
    avatar: USER_AVATARS['USR-103'],
    channel: 'WhatsApp',
    online: true,
    unread: 1,
    autoReply:
      'Confirmed on our end — webhook retries dropped to 0%. Appreciate the fast turnaround.',
    messages: [
      {
        id: 'm-3',
        from: 'customer',
        text: 'Order #ORD-8846 webhook returned 202 — can you confirm the batch settled?',
        time: '10:18 AM',
        channel: 'WhatsApp',
      },
      {
        id: 'm-4',
        from: 'agent',
        text: 'Verified: all 28 shipments synced cleanly with 99.98% edge SLA.',
        time: '10:21 AM',
        channel: 'WhatsApp',
        read: true,
      },
    ],
  },
  {
    id: 'th-3',
    name: 'Claire Dupont',
    company: 'Lumiere Studio',
    avatar: USER_AVATARS['USR-102'],
    channel: 'SMS',
    online: false,
    unread: 0,
    autoReply: 'Thank you! Received the receipt PDF via SMS link.',
    messages: [
      {
        id: 'm-5',
        from: 'customer',
        text: 'Wire transfer for Invoice INV-2026-419 just cleared from BNP Paribas.',
        time: '09:50 AM',
        channel: 'SMS',
      },
      {
        id: 'm-6',
        from: 'agent',
        text: 'Marked as Paid in Billing. Your PDF receipt link has been dispatched.',
        time: '09:54 AM',
        channel: 'SMS',
        read: true,
      },
    ],
  },
]

const QUICK_REPLIES = [
  'Sending prorated quote link now.',
  'SLA verified at 99.98% — all clear.',
  'Booked a 15-min call for 4:00 PM IST.',
]

function OmnichannelInboxDemo() {
  const [threads, setThreads] = useState<InboxThread[]>(INITIAL_INBOX_THREADS)
  const [activeId, setActiveId] = useState<string>('th-1')
  const [channel, setChannel] = useState<'WhatsApp' | 'SMS'>('WhatsApp')
  const [draft, setDraft] = useState('')
  const [typingThreadId, setTypingThreadId] = useState<string | null>(null)

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0]

  const selectThread = (t: InboxThread) => {
    setActiveId(t.id)
    setChannel(t.channel)
    setThreads((prev) => prev.map((x) => (x.id === t.id ? { ...x, unread: 0 } : x)))
  }

  const sendText = (raw: string) => {
    const text = raw.trim()
    if (!text) return
    const targetId = activeThread.id
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const outMsg: InboxMessage = {
      id: `out-${Date.now()}`,
      from: 'agent',
      text,
      time: now,
      channel,
      read: true,
    }
    setThreads((prev) =>
      prev.map((t) =>
        t.id === targetId ? { ...t, unread: 0, messages: [...t.messages, outMsg] } : t,
      ),
    )
    setDraft('')
    setTypingThreadId(targetId)

    window.setTimeout(() => {
      setTypingThreadId((cur) => (cur === targetId ? null : cur))
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `in-${Date.now()}`,
                    from: 'customer',
                    text: t.autoReply,
                    time: new Date().toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    }),
                    channel: t.channel,
                  },
                ],
              }
            : t,
        ),
      )
    }, 950)
  }

  return (
    <StageFrame className="space-y-3.5 !p-4">
      {/* Thread Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {threads.map((t) => {
          const isAct = t.id === activeThread.id
          return (
            <motion.button
              key={t.id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => selectThread(t)}
              className={cn(
                'relative flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors',
                isAct
                  ? 'border-brand/50 bg-brand-soft/45'
                  : 'border-line/60 bg-surface-raised/50 hover:border-line-strong',
              )}
            >
              <div className="relative shrink-0">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-8 w-8 rounded-full object-cover ring-1 ring-line/80"
                />
                {t.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-surface" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-[11.5px] font-semibold text-ink">{t.name}</span>
                  {t.unread > 0 && (
                    <span className="rounded-full bg-brand px-1.5 py-[1px] font-mono text-[9.5px] font-bold text-white">
                      {t.unread}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-content-muted">
                  <span className="truncate">{t.company}</span>
                  <span>·</span>
                  <span className="font-medium text-ink/80">{t.channel}</span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Active Conversation Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/60 bg-surface-raised/55 px-3 py-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={activeThread.avatar}
            alt={activeThread.name}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-line/80 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink truncate">
              {activeThread.name}{' '}
              <span className="font-normal text-content-muted">· {activeThread.company}</span>
            </p>
            <p className="text-[10.5px] text-content-muted">
              {activeThread.online ? 'Active now' : 'Last seen 18m ago'} · Encrypted{' '}
              {activeThread.channel} Business
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1 rounded-pill border border-line/70 bg-surface/70 p-0.5">
          {(['WhatsApp', 'SMS'] as const).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChannel(ch)}
              className={cn(
                'px-2.5 py-0.5 rounded-pill text-[10.5px] font-semibold transition-colors',
                channel === ch ? 'bg-brand text-white' : 'text-content-muted hover:text-ink',
              )}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      {/* Animated Message Stream */}
      <div className="space-y-2.5 max-h-56 overflow-y-auto admin-scroll rounded-xl border border-line/50 bg-surface/40 p-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeThread.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-2.5"
          >
            <AnimatePresence initial={false}>
              {activeThread.messages.map((m) => {
                const isAgent = m.from === 'agent'
                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className={cn('flex flex-col', isAgent ? 'items-end' : 'items-start')}
                  >
                    <div
                      className={cn(
                        'max-w-[85%] px-3 py-2 text-xs leading-relaxed shadow-sm',
                        isAgent
                          ? 'rounded-2xl rounded-br-sm bg-brand text-white'
                          : 'rounded-2xl rounded-bl-sm border border-line/70 bg-surface-raised/90 text-ink',
                      )}
                    >
                      <p>{m.text}</p>
                      <div
                        className={cn(
                          'mt-1 flex items-center justify-end gap-1.5 text-[9.5px] font-mono',
                          isAgent ? 'text-white/75' : 'text-content-subtle',
                        )}
                      >
                        <span>{m.channel}</span>
                        <span>·</span>
                        <span>{m.time}</span>
                        {isAgent && m.read && <span aria-label="Read">✓✓</span>}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>

            {typingThreadId === activeThread.id && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-line/70 bg-surface-raised/90 px-3 py-2"
              >
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    animate={{ y: [0, -3.5, 0], opacity: [0.45, 1, 0.45] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.85,
                      delay: dot * 0.16,
                      ease: 'easeInOut',
                    }}
                    className="h-1.5 w-1.5 rounded-full bg-content-muted"
                  />
                ))}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick Reply Chips */}
      <div className="flex flex-wrap gap-1.5">
        {QUICK_REPLIES.map((qr) => (
          <motion.button
            key={qr}
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => sendText(qr)}
            className="rounded-pill border border-line/70 bg-surface-raised/60 px-2.5 py-1 text-[10.5px] font-medium text-content-muted hover:border-brand/50 hover:text-ink transition-colors"
          >
            {qr}
          </motion.button>
        ))}
      </div>

      {/* Reply Composer */}
      <div className="flex items-center gap-2">
        <GlassInput
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendText(draft)}
          placeholder={`Reply to ${activeThread.name} via ${channel}...`}
          className="!h-9 text-xs"
        />
        <PillBtn size="sm" variant="brand" onClick={() => sendText(draft)}>
          Send
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function VoipDialerDemo() {
  const [num, setNum] = useState('+91 98765 43210')
  const [inCall, setInCall] = useState(false)
  const [sec, setSec] = useState(0)
  useEffect(() => {
    if (!inCall) {
      setSec(0)
      return
    }
    const id = window.setInterval(() => setSec((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [inCall])
  return (
    <StageFrame className="max-w-sm space-y-3">
      <GlassInput
        value={num}
        onChange={(e) => setNum(e.target.value)}
        className="text-center font-mono text-sm"
      />
      <div className="flex items-center justify-between">
        <StatusPill tone={inCall ? 'success' : 'neutral'} dot pulse={inCall}>
          {inCall ? `Live Call · 00:${String(sec).padStart(2, '0')}` : 'VoIP Ready'}
        </StatusPill>
        <PillBtn
          size="sm"
          variant={inCall ? 'danger' : 'success'}
          onClick={() => setInCall((v) => !v)}
        >
          {inCall ? 'End Call' : 'Dial Now'}
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function PartnerMdfTrackerDemo() {
  const [balance, setBalance] = useState(18000)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h4 className="text-sm font-semibold text-ink">Q4 Co-Marketing MDF Balance</h4>
        <p className="font-mono text-lg font-bold text-brand">${balance.toLocaleString()}</p>
      </div>
      <PillBtn
        size="xs"
        variant="brand"
        disabled={balance < 2500}
        onClick={() => setBalance((b) => Math.max(0, b - 2500))}
      >
        Claim $2,500 Event Grant
      </PillBtn>
    </StageFrame>
  )
}

function WinLossAnalyzerDemo() {
  const [mode, setMode] = useState<'Won' | 'Lost'>('Won')
  const rows =
    mode === 'Won'
      ? [
          { r: 'Superior Liquid UI & Speed', v: 48 },
          { r: 'Native ERP Integration', v: 34 },
          { r: 'Transparent Pricing', v: 18 },
        ]
      : [
          { r: 'Budget Freeze', v: 44 },
          { r: 'Missing Legacy Connector', v: 32 },
          { r: 'Procurement Delay', v: 24 },
        ]
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-1.5">
        <PillBtn
          size="xs"
          variant={mode === 'Won' ? 'success' : 'secondary'}
          onClick={() => setMode('Won')}
        >
          Won Reasons
        </PillBtn>
        <PillBtn
          size="xs"
          variant={mode === 'Lost' ? 'danger' : 'secondary'}
          onClick={() => setMode('Lost')}
        >
          Lost Reasons
        </PillBtn>
      </div>
      <div className="space-y-2">
        {rows.map((x) => (
          <MeterBar
            key={x.r}
            label={x.r}
            value={x.v}
            tone={mode === 'Won' ? 'success' : 'danger'}
          />
        ))}
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   PART 3: 9 NEW UNIMPLEMENTED ERP COMPONENTS
   ========================================================================== */
function BankReconciliationDemo() {
  const [matched, setMatched] = useState([true, false])
  return (
    <StageFrame className="space-y-2">
      {[
        { bank: 'ACH Deposit · Acme Corp (+$18,400)', gl: 'INV-902' },
        { bank: 'Wire Payout · AWS Cloud (-$8,400)', gl: 'AP-104' },
      ].map((row, i) => (
        <div
          key={row.gl}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span className="text-ink">
            {row.bank} ↔ <strong className="font-mono text-brand">{row.gl}</strong>
          </span>
          <PillBtn
            size="xs"
            variant={matched[i] ? 'success' : 'brand'}
            onClick={() => setMatched((p) => p.map((v, idx) => (idx === i ? !v : v)))}
          >
            {matched[i] ? 'Reconciled ✓' : 'Match Entry'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

function CreditLimitControllerDemo() {
  const exposure = 42000
  const [limit, setLimit] = useState(50000)
  const [hold, setHold] = useState(false)
  const pct = Math.min(100, Math.round((exposure / limit) * 100))
  return (
    <StageFrame className="space-y-3">
      <MeterBar
        label={`Credit Exposure ($${exposure.toLocaleString()} / $${limit.toLocaleString()})`}
        value={pct}
        tone={hold || pct > 90 ? 'danger' : 'brand'}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <input
          type="range"
          min={30000}
          max={100000}
          step={5000}
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="w-40 accent-brand"
        />
        <PillBtn
          size="xs"
          variant={hold ? 'danger' : 'secondary'}
          onClick={() => setHold((h) => !h)}
        >
          {hold ? 'Credit Hold ACTIVE' : 'Place Credit Hold'}
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function LandedCostAllocatorDemo() {
  const base = 12000
  const [freight, setFreight] = useState(1450)
  const [duty, setDuty] = useState(850)
  const units = 200
  const landedUnit = ((base + freight + duty) / units).toFixed(2)
  return (
    <StageFrame className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        <label className="space-y-1">
          <span className="text-content-muted">Freight ($)</span>
          <GlassInput
            type="number"
            value={freight}
            onChange={(e) => setFreight(Number(e.target.value))}
            className="!h-8 font-mono text-xs"
          />
        </label>
        <label className="space-y-1">
          <span className="text-content-muted">Customs Duty ($)</span>
          <GlassInput
            type="number"
            value={duty}
            onChange={(e) => setDuty(Number(e.target.value))}
            className="!h-8 font-mono text-xs"
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <MiniStat
          label="Total Landed Cost"
          value={`$${(base + freight + duty).toLocaleString()}`}
        />
        <MiniStat label="Landed Unit Cost" value={`$${landedUnit}`} tone="brand" />
      </div>
    </StageFrame>
  )
}

function DemandForecastDemo() {
  const [uplift, setUplift] = useState(15)
  const base = [420, 480, 510]
  return (
    <StageFrame className="space-y-3">
      <label className="flex items-center justify-between gap-3 text-xs">
        <span className="text-content-muted">
          Seasonal Promo Uplift: <strong className="font-mono text-brand">+{uplift}%</strong>
        </span>
        <input
          type="range"
          min={0}
          max={60}
          step={5}
          value={uplift}
          onChange={(e) => setUplift(Number(e.target.value))}
          className="w-36 accent-brand"
        />
      </label>
      <div className="grid grid-cols-3 gap-2">
        {['Jan', 'Feb', 'Mar'].map((m, i) => (
          <MiniStat
            key={m}
            label={m}
            value={`${Math.round(base[i] * (1 + uplift / 100))} u`}
            tone="brand"
          />
        ))}
      </div>
    </StageFrame>
  )
}

function PreventiveMaintenanceDemo() {
  const [hours, setHours] = useState(460)
  const interval = 500
  return (
    <StageFrame className="space-y-3">
      <MeterBar
        label={`Hydraulic Press #M-12 (${hours}/${interval} hrs)`}
        value={Math.min(100, Math.round((hours / interval) * 100))}
        tone={hours >= 450 ? 'warning' : 'success'}
      />
      <div className="flex gap-2">
        <PillBtn
          size="xs"
          variant="secondary"
          onClick={() => setHours((h) => Math.min(interval, h + 25))}
        >
          +25 Runtime Hrs
        </PillBtn>
        <PillBtn size="xs" variant="success" onClick={() => setHours(0)}>
          Log Service &amp; Reset
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function SupplierKycDemo() {
  const [docs, setDocs] = useState([
    { name: 'GST / Tax Registration', ok: true },
    { name: 'Verified Bank Mandate', ok: true },
    { name: 'ISO Quality Certificate', ok: false },
  ])
  const ready = docs.every((d) => d.ok)
  return (
    <StageFrame className="space-y-2.5">
      {docs.map((d, i) => (
        <button
          key={d.name}
          type="button"
          onClick={() => setDocs((p) => p.map((x, idx) => (idx === i ? { ...x, ok: !x.ok } : x)))}
          className="flex w-full items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs text-ink"
        >
          <span>
            {d.ok ? '✓' : '○'} {d.name}
          </span>
          <StatusPill tone={d.ok ? 'success' : 'warning'}>
            {d.ok ? 'Verified' : 'Pending'}
          </StatusPill>
        </button>
      ))}
      <StatusPill tone={ready ? 'success' : 'neutral'}>
        {ready ? 'Vendor Approved for POs ✓' : 'Complete KYC checks to approve'}
      </StatusPill>
    </StageFrame>
  )
}

function FreightRateComparatorDemo() {
  const [picked, setPicked] = useState('Air Priority')
  const carriers = [
    { name: 'Ocean Standard', cost: '$1,420', days: '18 days' },
    { name: 'Air Priority', cost: '$3,180', days: '3 days' },
    { name: 'Express Courier', cost: '$4,250', days: '1 day' },
  ]
  return (
    <StageFrame className="grid gap-2.5 sm:grid-cols-3">
      {carriers.map((c) => (
        <button
          key={c.name}
          type="button"
          onClick={() => setPicked(c.name)}
          className={cn(
            'rounded-xl border p-3 text-left text-xs transition-all',
            picked === c.name
              ? 'border-brand bg-brand-soft/35'
              : 'border-line/60 bg-surface-raised/50',
          )}
        >
          <div className="font-semibold text-ink">{c.name}</div>
          <div className="mt-1 font-mono text-sm font-bold text-brand">{c.cost}</div>
          <div className="mt-0.5 text-[11px] text-content-muted">
            {c.days} {picked === c.name && '· Selected'}
          </div>
        </button>
      ))}
    </StageFrame>
  )
}

function IntercompanyEliminationDemo() {
  const [eliminated, setEliminated] = useState(false)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3 text-xs">
      <div>
        <p className="font-semibold text-ink">CodnestX India ↔ CodnestX US · $45,000 Transfer</p>
        <p className="text-content-muted">
          Consolidated Net Impact:{' '}
          <strong className="font-mono text-ink">
            {eliminated ? '$0.00 (Eliminated)' : '$45,000 (Pending)'}
          </strong>
        </p>
      </div>
      <PillBtn
        size="xs"
        variant={eliminated ? 'success' : 'brand'}
        onClick={() => setEliminated((v) => !v)}
      >
        {eliminated ? 'Eliminated ✓' : 'Post Elimination'}
      </PillBtn>
    </StageFrame>
  )
}

function BarcodeScannerPanelDemo() {
  const [code, setCode] = useState('SKU-4012-IND')
  const [packed, setPacked] = useState(14)
  const scan = () => {
    if (!code.trim()) return
    setPacked((p) => p + 1)
  }
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-2">
        <GlassInput
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && scan()}
          placeholder="Scan or enter SKU barcode..."
          className="!h-8 font-mono text-xs"
        />
        <PillBtn size="xs" variant="brand" onClick={scan}>
          Scan +1
        </PillBtn>
      </div>
      <MeterBar
        label={`Carton Dispatch Progress (${packed} / 20 scanned)`}
        value={Math.min(100, Math.round((packed / 20) * 100))}
        tone={packed >= 20 ? 'success' : 'brand'}
      />
    </StageFrame>
  )
}

export const dndAndEnterprisePreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'dnd-kanban-board': [DndKanbanBoardDemo, DndKanbanBoardDemo],
  'dnd-sortable-list': [DndSortableListDemo, DndSortableListDemo],
  'dnd-dashboard-builder': [DndDashboardBuilderDemo, DndDashboardBuilderDemo],
  'dnd-column-reorder-table': [DndColumnTableDemo, DndColumnTableDemo],
  'dnd-workflow-canvas': [DndWorkflowCanvasDemo, DndWorkflowCanvasDemo],
  'dnd-shift-allocator': [DndShiftAllocatorDemo, DndShiftAllocatorDemo],

  'abm-target-account-board': [AbmTargetBoardDemo, AbmTargetBoardDemo],
  'lead-deduplication-merger': [LeadDeduplicationDemo, LeadDeduplicationDemo],
  'campaign-attribution-panel': [CampaignAttributionDemo, CampaignAttributionDemo],
  'sales-playbook-runner': [SalesPlaybookRunnerDemo, SalesPlaybookRunnerDemo],
  'customer-health-playbook': [QbrBuilderDemo, QbrBuilderDemo],
  'whatsapp-sms-inbox': [OmnichannelInboxDemo, OmnichannelInboxDemo],
  'voice-dialer-softphone': [VoipDialerDemo, VoipDialerDemo],
  'partner-mdf-fund-tracker': [PartnerMdfTrackerDemo, PartnerMdfTrackerDemo],
  'win-loss-reason-analyzer': [WinLossAnalyzerDemo, WinLossAnalyzerDemo],

  'bank-reconciliation-matcher': [BankReconciliationDemo, BankReconciliationDemo],
  'credit-limit-controller': [CreditLimitControllerDemo, CreditLimitControllerDemo],
  'landed-cost-allocator': [LandedCostAllocatorDemo, LandedCostAllocatorDemo],
  'demand-forecast-planner': [DemandForecastDemo, DemandForecastDemo],
  'preventive-maintenance-cmms': [PreventiveMaintenanceDemo, PreventiveMaintenanceDemo],
  'supplier-onboarding-kyc': [SupplierKycDemo, SupplierKycDemo],
  'freight-rate-comparator': [FreightRateComparatorDemo, FreightRateComparatorDemo],
  'intercompany-elimination': [IntercompanyEliminationDemo, IntercompanyEliminationDemo],
  'barcode-qr-scanner-panel': [BarcodeScannerPanelDemo, BarcodeScannerPanelDemo],
}
