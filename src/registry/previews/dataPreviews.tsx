import { useState, type ComponentType } from 'react'
import { cn } from '@/lib/cn'
import { MeterBar, PillBtn, StageFrame, StatusPill } from './uiKit'

/* ===================== 7. DATA TABLES & GRIDS (12) ===================== */

function DataTableDemo({ editable, expandable }: { editable?: boolean; expandable?: boolean }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string[]>(['CUS-101'])
  const [expanded, setExpanded] = useState<string | null>('CUS-101')
  const [rows, setRows] = useState([
    {
      id: 'CUS-101',
      name: 'Apex Industrial Corp',
      owner: 'Priya Patel',
      status: 'Active',
      arr: 148000,
    },
    {
      id: 'CUS-102',
      name: 'Meridian Logistics',
      owner: 'Arjun Nair',
      status: 'Onboarding',
      arr: 96500,
    },
    {
      id: 'CUS-103',
      name: 'Solstice Retail Group',
      owner: 'Elena Rostova',
      status: 'At Risk',
      arr: 54000,
    },
  ])

  const filtered = rows.filter((r) =>
    (r.name + r.owner + r.status).toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <StageFrame className="space-y-3 p-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-4 py-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter accounts..."
          className="input-glass h-8 w-52 rounded-pill border border-line px-3 text-xs text-ink outline-none focus:border-brand"
        />
        <div className="flex items-center gap-2">
          {selected.length > 0 && <StatusPill tone="brand">{selected.length} selected</StatusPill>}
          {editable && (
            <PillBtn
              size="sm"
              variant="brand"
              onClick={() =>
                setRows((p) => [
                  ...p,
                  {
                    id: `CUS-${104 + p.length}`,
                    name: 'New Enterprise Account',
                    owner: 'Unassigned',
                    status: 'Onboarding',
                    arr: 60000,
                  },
                ])
              }
            >
              + Add Row
            </PillBtn>
          )}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-line/60 bg-surface-raised/60 text-content-muted">
              <th className="px-4 py-2.5 w-8" />
              <th className="px-4 py-2.5 font-medium">Account</th>
              <th className="px-4 py-2.5 font-medium">Owner</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
              <th className="px-4 py-2.5 font-medium text-right">ARR</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="border-b border-line/40 transition-colors hover:bg-brand-soft/25 last:border-0"
              >
                <td className="px-4 py-2.5">
                  <input
                    type="checkbox"
                    checked={selected.includes(r.id)}
                    onChange={() =>
                      setSelected((p) =>
                        p.includes(r.id) ? p.filter((x) => x !== r.id) : [...p, r.id],
                      )
                    }
                    className="accent-brand"
                  />
                </td>
                <td className="px-4 py-2.5 font-medium text-ink">
                  {expandable && (
                    <button
                      type="button"
                      onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                      className="mr-2 text-brand"
                    >
                      {expanded === r.id ? '▾' : '▸'}
                    </button>
                  )}
                  {r.name}
                  {expandable && expanded === r.id && (
                    <div className="mt-1 text-[11px] font-normal text-content-muted">
                      ID: {r.id} · Net 30 Billing · 99.9% SLA
                    </div>
                  )}
                </td>
                <td className="px-4 py-2.5 text-content-muted">{r.owner}</td>
                <td className="px-4 py-2.5">
                  <StatusPill
                    tone={
                      r.status === 'Active'
                        ? 'success'
                        : r.status === 'Onboarding'
                          ? 'brand'
                          : 'danger'
                    }
                    dot
                  >
                    {r.status}
                  </StatusPill>
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-medium text-ink">
                  {editable ? (
                    <input
                      type="number"
                      value={r.arr}
                      onChange={(e) =>
                        setRows((p) =>
                          p.map((x) => (x.id === r.id ? { ...x, arr: Number(e.target.value) } : x)),
                        )
                      }
                      className="w-24 rounded border border-line bg-surface px-2 py-0.5 text-right font-mono text-xs text-ink"
                    />
                  ) : (
                    `$${r.arr.toLocaleString()}`
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StageFrame>
  )
}

/* ===================== 8. DATA DISPLAY & CARDS (12) ===================== */

function DataDisplayDemo({ kind, alt }: { kind: string; alt?: boolean }) {
  const [openAcc, setOpenAcc] = useState(0)
  if (kind === 'stat-card') {
    return (
      <div className="hub-enter grid gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Monthly Recurring Revenue',
            val: '$482,900',
            delta: '+14.2%',
            tone: 'success' as const,
          },
          {
            label: 'Active Enterprise Accounts',
            val: '184',
            delta: '+9 this month',
            tone: 'brand' as const,
          },
          { label: 'Open SLA Escalations', val: '3', delta: '-40% YoY', tone: 'warning' as const },
        ].map((k) => (
          <div key={k.label} className="glass-card rounded-xl p-4">
            <div className="text-xs text-content-muted">{k.label}</div>
            <div className="mt-2 text-2xl font-bold text-ink">{k.val}</div>
            <div className="mt-2">
              <StatusPill tone={k.tone}>{k.delta}</StatusPill>
            </div>
          </div>
        ))}
      </div>
    )
  }
  if (kind === 'timeline') {
    return (
      <StageFrame>
        <ol className="space-y-3 border-l-2 border-brand/30 pl-4">
          {[
            { t: 'Dec 01', text: 'Proposal approved by Apex Industrial CFO', done: true },
            { t: 'Dec 03', text: 'ERP warehouse SKUs synced (1,420 items)', done: true },
            { t: 'Dec 06', text: 'Scheduled enterprise go-live kickoff', done: false },
          ].map((e) => (
            <li key={e.t} className="relative text-xs">
              <span
                className={cn(
                  'absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full',
                  e.done ? 'bg-brand' : 'bg-line-strong',
                )}
              />
              <span className="font-mono text-[11px] text-content-muted">{e.t}</span>
              <p className="font-medium text-ink">{e.text}</p>
            </li>
          ))}
        </ol>
      </StageFrame>
    )
  }
  if (kind === 'accordion') {
    const items = [
      {
        q: 'Enterprise SLA & Uptime',
        a: '99.95% guaranteed uptime with 2-hour incident response.',
      },
      {
        q: 'Billing & Net-30 Terms',
        a: 'Automated multi-currency invoicing with GST/VAT support.',
      },
      { q: 'Webhook Security', a: 'HMAC-SHA256 signed payloads with exponential retry.' },
    ]
    return (
      <StageFrame className="divide-y divide-line/60 p-0">
        {items.map((item, i) => (
          <div key={item.q} className="px-4 py-3">
            <button
              type="button"
              onClick={() => setOpenAcc(openAcc === i ? -1 : i)}
              className="flex w-full items-center justify-between text-left text-xs font-semibold text-ink"
            >
              <span>{item.q}</span>
              <span className="text-brand">{openAcc === i ? '−' : '+'}</span>
            </button>
            {openAcc === i && <p className="hub-enter mt-2 text-xs text-content-muted">{item.a}</p>}
          </div>
        ))}
      </StageFrame>
    )
  }
  if (kind === 'avatar') {
    return (
      <StageFrame className="flex flex-wrap items-center gap-4">
        <div className="flex -space-x-2">
          {['PP', 'RM', 'AN', 'ER'].map((init, i) => (
            <span
              key={init}
              className={cn(
                'grid h-9 w-9 place-items-center rounded-full border-2 border-surface text-xs font-bold text-white shadow-card',
                i % 2 === 0 ? 'bg-brand-gradient' : 'bg-ink',
              )}
            >
              {init}
            </span>
          ))}
        </div>
        <span className="text-xs text-content-muted">4 account owners assigned</span>
      </StageFrame>
    )
  }
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-ink">
            {alt ? 'ERP Fulfillment Tile' : 'Glassmorphic Surface Card'}
          </h4>
          <p className="text-xs text-content-muted">
            Blends natively with light & dark Hub tokens.
          </p>
        </div>
        <StatusPill tone="brand" dot>
          Active
        </StatusPill>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg bg-surface-raised/70 p-2.5">
          <span className="text-content-muted">Region:</span>{' '}
          <strong className="text-ink">APAC</strong>
        </div>
        <div className="rounded-lg bg-surface-raised/70 p-2.5">
          <span className="text-content-muted">Owner:</span>{' '}
          <strong className="text-ink">Priya Patel</strong>
        </div>
      </div>
    </StageFrame>
  )
}

/* ===================== 9. FEEDBACK & STATUS (12) ===================== */

function FeedbackDemo({ kind, alt }: { kind: string; alt?: boolean }) {
  const [toast, setToast] = useState(Boolean(alt))
  const [pct, setPct] = useState(alt ? 86 : 68)

  if (kind === 'toast') {
    return (
      <StageFrame className="space-y-3">
        <PillBtn variant="brand" size="sm" onClick={() => setToast(true)}>
          Trigger Toast Notification
        </PillBtn>
        {toast && (
          <div className="hub-enter flex items-center justify-between rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-xs">
            <span className="font-medium text-success">
              ✓ Purchase Order PO-2026-0842 saved and queued for approval.
            </span>
            <button
              type="button"
              onClick={() => setToast(false)}
              className="text-success hover:opacity-70"
            >
              ×
            </button>
          </div>
        )}
      </StageFrame>
    )
  }
  if (kind === 'progress') {
    return (
      <StageFrame className="space-y-4">
        <MeterBar
          value={pct}
          label="Q4 Enterprise Quota Attainment"
          tone={pct >= 80 ? 'success' : 'brand'}
        />
        <div className="flex gap-2">
          <PillBtn
            size="sm"
            variant="secondary"
            onClick={() => setPct((p) => Math.max(10, p - 15))}
          >
            −15%
          </PillBtn>
          <PillBtn size="sm" variant="brand" onClick={() => setPct((p) => Math.min(100, p + 15))}>
            +15%
          </PillBtn>
        </div>
      </StageFrame>
    )
  }
  if (kind === 'skeleton') {
    return (
      <StageFrame className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="hub-shimmer h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="hub-shimmer h-3 w-1/3 rounded-pill" />
            <div className="hub-shimmer h-2.5 w-2/3 rounded-pill" />
          </div>
        </div>
        <div className="hub-shimmer h-16 w-full rounded-lg" />
      </StageFrame>
    )
  }
  if (kind === 'empty') {
    return (
      <StageFrame className="py-8 text-center">
        <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">
          ◎
        </div>
        <div className="text-sm font-semibold text-ink">No matching records yet</div>
        <p className="mt-1 text-xs text-content-muted">
          Adjust your filters or create your first enterprise record.
        </p>
        <div className="mt-4">
          <PillBtn size="sm" variant="brand">
            + Create Record
          </PillBtn>
        </div>
      </StageFrame>
    )
  }
  return (
    <StageFrame className="space-y-2.5">
      <div className="flex items-center justify-between rounded-xl border border-brand/25 bg-brand-soft/60 px-4 py-3 text-xs text-ink">
        <span>
          <strong>System Notice:</strong> ERP inventory sync completed in 140ms.
        </span>
        <StatusPill tone="brand">Info</StatusPill>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-xs text-ink">
        <span>
          <strong>Attention:</strong> 3 purchase orders require CFO sign-off.
        </span>
        <StatusPill tone="warning">Pending</StatusPill>
      </div>
    </StageFrame>
  )
}

/* ===================== 10. OVERLAYS & DIALOGS (12) ===================== */

function OverlayDemo({ kind, alt }: { kind: string; alt?: boolean }) {
  const [open, setOpen] = useState(Boolean(alt))
  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <PillBtn variant="brand" size="sm" onClick={() => setOpen((v) => !v)}>
          {open ? `Close ${kind}` : `Open ${kind}`}
        </PillBtn>
        <span className="text-xs text-content-muted">
          Interactive glass overlay with smooth entrance
        </span>
      </div>
      {open && (
        <div className="hub-enter rounded-xl border border-brand/30 bg-surface p-5 shadow-float">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-ink">Approve Purchase Order #PO-2026-0842</h4>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-content-muted hover:text-ink"
            >
              ✕
            </button>
          </div>
          <p className="mt-2 text-xs text-content-muted">
            Vendor: <strong className="text-ink">Apex Industrial Corp</strong> · Total:{' '}
            <strong className="text-brand">$24,800.00</strong>
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <PillBtn size="sm" variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </PillBtn>
            <PillBtn size="sm" variant="brand" onClick={() => setOpen(false)}>
              Confirm Approval
            </PillBtn>
          </div>
        </div>
      )}
    </StageFrame>
  )
}

export const dataPreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'data-table': [() => <DataTableDemo />, () => <DataTableDemo expandable />],
  'editable-data-grid': [
    () => <DataTableDemo editable />,
    () => <DataTableDemo editable expandable />,
  ],
  'tree-table': [() => <DataTableDemo expandable />, () => <DataTableDemo />],
  'expandable-table': [() => <DataTableDemo expandable />, () => <DataTableDemo editable />],
  'column-customizer': [() => <DataTableDemo />, () => <DataTableDemo editable />],
  'bulk-action-bar': [() => <DataTableDemo />, () => <DataTableDemo editable />],
  'saved-views-bar': [() => <DataTableDemo />, () => <DataTableDemo expandable />],
  'filter-bar': [() => <DataTableDemo />, () => <DataTableDemo expandable />],
  'pivot-summary-table': [() => <DataTableDemo expandable />, () => <DataTableDemo />],
  'comparison-matrix': [() => <DataTableDemo />, () => <DataTableDemo editable />],
  'virtual-list': [() => <DataTableDemo />, () => <DataTableDemo expandable />],
  'export-toolbar': [() => <DataTableDemo />, () => <DataTableDemo editable />],

  card: [() => <DataDisplayDemo kind="card" />, () => <DataDisplayDemo kind="card" alt />],
  'stat-card': [
    () => <DataDisplayDemo kind="stat-card" />,
    () => <DataDisplayDemo kind="card" alt />,
  ],
  badge: [() => <DataDisplayDemo kind="card" />, () => <DataDisplayDemo kind="stat-card" />],
  'tag-chip': [() => <DataDisplayDemo kind="card" alt />, () => <DataDisplayDemo kind="card" />],
  avatar: [() => <DataDisplayDemo kind="avatar" />, () => <DataDisplayDemo kind="card" />],
  'avatar-group': [
    () => <DataDisplayDemo kind="avatar" />,
    () => <DataDisplayDemo kind="avatar" alt />,
  ],
  typography: [() => <DataDisplayDemo kind="card" />, () => <DataDisplayDemo kind="timeline" />],
  'key-value-list': [
    () => <DataDisplayDemo kind="card" alt />,
    () => <DataDisplayDemo kind="card" />,
  ],
  timeline: [
    () => <DataDisplayDemo kind="timeline" />,
    () => <DataDisplayDemo kind="timeline" alt />,
  ],
  'tree-view': [
    () => <DataDisplayDemo kind="accordion" />,
    () => <DataDisplayDemo kind="timeline" />,
  ],
  accordion: [
    () => <DataDisplayDemo kind="accordion" />,
    () => <DataDisplayDemo kind="accordion" alt />,
  ],
  'calendar-view': [
    () => <DataDisplayDemo kind="timeline" />,
    () => <DataDisplayDemo kind="stat-card" />,
  ],

  'alert-banner': [() => <FeedbackDemo kind="alert" />, () => <FeedbackDemo kind="toast" alt />],
  'toast-notification': [
    () => <FeedbackDemo kind="toast" />,
    () => <FeedbackDemo kind="toast" alt />,
  ],
  'notification-center': [
    () => <FeedbackDemo kind="toast" alt />,
    () => <FeedbackDemo kind="alert" />,
  ],
  'progress-bar': [
    () => <FeedbackDemo kind="progress" />,
    () => <FeedbackDemo kind="progress" alt />,
  ],
  'circular-progress': [
    () => <FeedbackDemo kind="progress" alt />,
    () => <FeedbackDemo kind="progress" />,
  ],
  'loading-spinner': [
    () => <FeedbackDemo kind="skeleton" />,
    () => <FeedbackDemo kind="progress" />,
  ],
  'skeleton-loader': [
    () => <FeedbackDemo kind="skeleton" />,
    () => <FeedbackDemo kind="skeleton" alt />,
  ],
  'empty-state': [() => <FeedbackDemo kind="empty" />, () => <FeedbackDemo kind="alert" />],
  'result-page': [() => <FeedbackDemo kind="empty" />, () => <FeedbackDemo kind="toast" alt />],
  'status-indicator': [() => <FeedbackDemo kind="alert" />, () => <FeedbackDemo kind="progress" />],
  'watermark-overlay': [
    () => <DataDisplayDemo kind="card" alt />,
    () => <FeedbackDemo kind="alert" />,
  ],
  'connection-banner': [() => <FeedbackDemo kind="alert" />, () => <FeedbackDemo kind="toast" />],

  'modal-dialog': [
    () => <OverlayDemo kind="Modal Dialog" />,
    () => <OverlayDemo kind="Modal Dialog" alt />,
  ],
  'slide-drawer': [
    () => <OverlayDemo kind="Slide Drawer" alt />,
    () => <OverlayDemo kind="Slide Drawer" />,
  ],
  'popover-card': [
    () => <OverlayDemo kind="Popover Card" />,
    () => <OverlayDemo kind="Popover Card" alt />,
  ],
  tooltip: [() => <OverlayDemo kind="Tooltip" />, () => <OverlayDemo kind="Popover Card" alt />],
  popconfirm: [
    () => <OverlayDemo kind="Popconfirm" alt />,
    () => <OverlayDemo kind="Popconfirm" />,
  ],
  'guided-tour': [
    () => <OverlayDemo kind="Guided Tour" alt />,
    () => <OverlayDemo kind="Guided Tour" />,
  ],
  'lightbox-viewer': [
    () => <OverlayDemo kind="Lightbox" />,
    () => <OverlayDemo kind="Lightbox" alt />,
  ],
  'bottom-sheet': [
    () => <OverlayDemo kind="Bottom Sheet" alt />,
    () => <OverlayDemo kind="Bottom Sheet" />,
  ],
  'hover-card': [
    () => <OverlayDemo kind="Hover Card" />,
    () => <OverlayDemo kind="Hover Card" alt />,
  ],
  'quick-inspector': [
    () => <OverlayDemo kind="Quick Inspector" alt />,
    () => <OverlayDemo kind="Quick Inspector" />,
  ],
  'spotlight-search': [
    () => <OverlayDemo kind="Spotlight" alt />,
    () => <OverlayDemo kind="Spotlight" />,
  ],
  'announcement-modal': [
    () => <OverlayDemo kind="Announcement" alt />,
    () => <OverlayDemo kind="Announcement" />,
  ],
}
