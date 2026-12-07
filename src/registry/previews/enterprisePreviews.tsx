import { useState, type ComponentType } from 'react'
import { cn } from '@/lib/cn'
import { MeterBar, PillBtn, StageFrame, StatusPill } from './uiKit'

/* ===================== 11. ADMIN & GOVERNANCE (12) ===================== */

function RbacMatrixDemo() {
  const roles = ['Admin', 'Manager', 'Analyst']
  const perms = ['View Accounts', 'Approve POs', 'Manage RBAC', 'Export Audit']
  const [matrix, setMatrix] = useState<Record<string, boolean>>({
    'Admin:View Accounts': true,
    'Admin:Approve POs': true,
    'Admin:Manage RBAC': true,
    'Admin:Export Audit': true,
    'Manager:View Accounts': true,
    'Manager:Approve POs': true,
    'Analyst:View Accounts': true,
    'Analyst:Export Audit': true,
  })
  return (
    <StageFrame className="overflow-x-auto p-0">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-line/60 bg-surface-raised/60 text-content-muted">
            <th className="px-4 py-2.5 font-medium">Permission</th>
            {roles.map((r) => (
              <th key={r} className="px-4 py-2.5 text-center font-medium">
                {r}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {perms.map((p) => (
            <tr key={p} className="border-b border-line/40 last:border-0">
              <td className="px-4 py-2.5 font-medium text-ink">{p}</td>
              {roles.map((r) => {
                const key = `${r}:${p}`
                const on = Boolean(matrix[key])
                return (
                  <td key={r} className="px-4 py-2.5 text-center">
                    <button
                      type="button"
                      onClick={() => setMatrix((m) => ({ ...m, [key]: !on }))}
                      className={cn(
                        'hub-press h-6 w-6 rounded-md text-xs font-bold',
                        on
                          ? 'bg-brand text-white'
                          : 'border border-line bg-surface-raised text-content-subtle',
                      )}
                    >
                      {on ? '✓' : ''}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </StageFrame>
  )
}

function AdminOpsDemo({ kind }: { kind: string }) {
  const [flags, setFlags] = useState({ aiScoring: true, autoReorder: true, betaSync: false })
  const [keys, setKeys] = useState(['pk_live_982a...f41c', 'pk_live_310d...a92e'])

  if (kind === 'flags') {
    return (
      <StageFrame className="space-y-3">
        {(Object.keys(flags) as Array<keyof typeof flags>).map((k) => (
          <div
            key={k}
            className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3.5 py-2.5"
          >
            <div>
              <div className="text-xs font-semibold text-ink">{k}</div>
              <div className="text-[11px] text-content-muted">Environment: Production</div>
            </div>
            <PillBtn
              size="sm"
              variant={flags[k] ? 'brand' : 'secondary'}
              onClick={() => setFlags((f) => ({ ...f, [k]: !f[k] }))}
            >
              {flags[k] ? 'Enabled' : 'Disabled'}
            </PillBtn>
          </div>
        ))}
      </StageFrame>
    )
  }
  if (kind === 'apikeys') {
    return (
      <StageFrame className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-ink">Active API Keys ({keys.length})</span>
          <PillBtn
            size="sm"
            variant="brand"
            onClick={() =>
              setKeys((p) => [...p, `pk_live_${Math.floor(1000 + Math.random() * 9000)}...x8b`])
            }
          >
            + Generate Key
          </PillBtn>
        </div>
        <div className="space-y-2">
          {keys.map((k) => (
            <div
              key={k}
              className="flex items-center justify-between rounded-lg border border-line/60 px-3 py-2 font-mono text-xs text-ink"
            >
              <span>{k}</span>
              <StatusPill tone="success" dot>
                Active
              </StatusPill>
            </div>
          ))}
        </div>
      </StageFrame>
    )
  }
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">Governance & System Telemetry</span>
        <StatusPill tone="success" dot>
          All Systems Operational
        </StatusPill>
      </div>
      <MeterBar value={72} label="API Quota (720k / 1M requests)" tone="brand" />
      <MeterBar value={44} label="Storage Utilization (440 GB / 1 TB)" tone="success" />
    </StageFrame>
  )
}

/* ===================== 12. CRM & SALES (12) ===================== */

function DealPipelineDemo() {
  const [deals, setDeals] = useState([
    { id: '1', name: 'Apex Industrial', value: '$148k', stage: 'Proposal' },
    { id: '2', name: 'Meridian Logistics', value: '$96k', stage: 'Negotiation' },
    { id: '3', name: 'Vertex Mfg', value: '$64k', stage: 'Qualified' },
  ])
  const stages = ['Qualified', 'Proposal', 'Negotiation', 'Closed Won']

  const advance = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d
        const nextIdx = (stages.indexOf(d.stage) + 1) % stages.length
        return { ...d, stage: stages[nextIdx] }
      }),
    )
  }

  return (
    <div className="hub-enter grid gap-3 sm:grid-cols-4">
      {stages.map((st) => (
        <div key={st} className="rounded-xl border border-line/70 bg-surface-raised/60 p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-ink">
            <span>{st}</span>
            <span className="text-content-muted">{deals.filter((d) => d.stage === st).length}</span>
          </div>
          <div className="space-y-2">
            {deals
              .filter((d) => d.stage === st)
              .map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => advance(d.id)}
                  className="hub-press glass-card block w-full rounded-lg p-2.5 text-left"
                >
                  <div className="text-xs font-semibold text-ink">{d.name}</div>
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="font-mono font-semibold text-brand">{d.value}</span>
                    <span className="text-content-muted">Move →</span>
                  </div>
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function CrmWidgetDemo({ kind }: { kind: string }) {
  const [score, setScore] = useState(84)
  if (kind === 'score') {
    return (
      <StageFrame className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-ink">Vertex Manufacturing — Lead Score</div>
            <div className="text-[11px] text-content-muted">
              Intent signals: Pricing page + Demo requested
            </div>
          </div>
          <span className="text-2xl font-bold text-brand">{score}</span>
        </div>
        <MeterBar value={score} tone={score >= 75 ? 'success' : 'warning'} />
        <div className="flex gap-2">
          <PillBtn
            size="sm"
            variant="secondary"
            onClick={() => setScore((s) => Math.max(20, s - 10))}
          >
            −10 pts
          </PillBtn>
          <PillBtn size="sm" variant="brand" onClick={() => setScore((s) => Math.min(100, s + 8))}>
            +8 Engagement
          </PillBtn>
        </div>
      </StageFrame>
    )
  }
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">
            AI
          </span>
          <div>
            <div className="text-sm font-bold text-ink">Apex Industrial Corp</div>
            <div className="text-xs text-content-muted">
              Enterprise · $148,000 ARR · Owner: Priya Patel
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <StatusPill tone="success" dot>
            Healthy (92)
          </StatusPill>
          <PillBtn size="sm" variant="brand">
            Log Activity
          </PillBtn>
        </div>
      </div>
    </StageFrame>
  )
}

/* ===================== 13. ERP & OPERATIONS (12) ===================== */

function ErpOpsDemo({ kind }: { kind: string }) {
  const [stock, setStock] = useState(28)
  const [approved, setApproved] = useState(1)
  const approvers = ['Warehouse Lead', 'Procurement Mgr', 'Finance CFO']

  if (kind === 'stock') {
    const tone = stock > 30 ? 'success' : stock > 15 ? 'warning' : 'danger'
    return (
      <StageFrame className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono text-brand">SKU-2088</div>
            <div className="text-sm font-bold text-ink">Hydraulic Pressure Valve Kit</div>
          </div>
          <StatusPill tone={tone} dot>
            {stock > 30 ? 'In Stock' : stock > 15 ? 'Low Stock' : 'Critical'}
          </StatusPill>
        </div>
        <MeterBar
          value={Math.min(100, stock)}
          label={`On-hand: ${stock} units (Reorder @ 25)`}
          tone={tone}
        />
        <div className="flex gap-2">
          <PillBtn
            size="sm"
            variant="secondary"
            onClick={() => setStock((s) => Math.max(0, s - 10))}
          >
            Dispatch −10
          </PillBtn>
          <PillBtn size="sm" variant="brand" onClick={() => setStock((s) => s + 25)}>
            Restock +25
          </PillBtn>
        </div>
      </StageFrame>
    )
  }

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-mono text-brand">PO-2026-0842</div>
          <div className="text-sm font-bold text-ink">Approval Chain & Fulfillment</div>
        </div>
        <StatusPill tone={approved === approvers.length ? 'success' : 'brand'}>
          {approved}/{approvers.length} Approved
        </StatusPill>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {approvers.map((role, i) => (
          <div
            key={role}
            className={cn(
              'rounded-lg border p-3 text-xs',
              i < approved ? 'border-success/30 bg-success/10' : 'border-line bg-surface-raised/60',
            )}
          >
            <div className="font-semibold text-ink">{role}</div>
            <div className="mt-1 text-[11px] text-content-muted">
              {i < approved ? '✓ Signed off' : 'Pending review'}
            </div>
          </div>
        ))}
      </div>
      <PillBtn
        size="sm"
        variant="brand"
        onClick={() => setApproved((a) => (a >= approvers.length ? 1 : a + 1))}
      >
        {approved >= approvers.length ? 'Reset Chain' : 'Approve Next Stage →'}
      </PillBtn>
    </StageFrame>
  )
}

export const enterprisePreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'rbac-permission-matrix': [RbacMatrixDemo, () => <AdminOpsDemo kind="flags" />],
  'audit-log-viewer': [() => <AdminOpsDemo kind="telemetry" />, RbacMatrixDemo],
  'api-key-manager': [
    () => <AdminOpsDemo kind="apikeys" />,
    () => <AdminOpsDemo kind="telemetry" />,
  ],
  'webhook-monitor': [
    () => <AdminOpsDemo kind="telemetry" />,
    () => <AdminOpsDemo kind="apikeys" />,
  ],
  'tenant-switcher': [() => <AdminOpsDemo kind="flags" />, () => <AdminOpsDemo kind="telemetry" />],
  'feature-flag-panel': [
    () => <AdminOpsDemo kind="flags" />,
    () => <AdminOpsDemo kind="apikeys" />,
  ],
  'system-health-grid': [
    () => <AdminOpsDemo kind="telemetry" />,
    () => <AdminOpsDemo kind="flags" />,
  ],
  'user-invite-card': [() => <AdminOpsDemo kind="apikeys" />, RbacMatrixDemo],
  'session-manager': [() => <AdminOpsDemo kind="telemetry" />, () => <AdminOpsDemo kind="flags" />],
  'quota-usage-meter': [
    () => <AdminOpsDemo kind="telemetry" />,
    () => <AdminOpsDemo kind="apikeys" />,
  ],
  'env-config-editor': [() => <AdminOpsDemo kind="flags" />, () => <AdminOpsDemo kind="apikeys" />],
  'ip-allowlist-manager': [() => <AdminOpsDemo kind="apikeys" />, RbacMatrixDemo],

  'deal-pipeline-board': [DealPipelineDemo, () => <CrmWidgetDemo kind="score" />],
  'lead-score-card': [() => <CrmWidgetDemo kind="score" />, DealPipelineDemo],
  'customer-profile-header': [
    () => <CrmWidgetDemo kind="profile" />,
    () => <CrmWidgetDemo kind="score" />,
  ],
  'contact-directory-card': [() => <CrmWidgetDemo kind="profile" />, DealPipelineDemo],
  'sales-funnel-stage': [DealPipelineDemo, () => <CrmWidgetDemo kind="profile" />],
  'activity-composer': [
    () => <CrmWidgetDemo kind="profile" />,
    () => <CrmWidgetDemo kind="score" />,
  ],
  'email-thread-preview': [() => <CrmWidgetDemo kind="profile" />, DealPipelineDemo],
  'call-logger-widget': [
    () => <CrmWidgetDemo kind="score" />,
    () => <CrmWidgetDemo kind="profile" />,
  ],
  'renewal-tracker': [() => <CrmWidgetDemo kind="score" />, () => <CrmWidgetDemo kind="profile" />],
  'account-health-score': [() => <CrmWidgetDemo kind="score" />, DealPipelineDemo],
  'quote-line-items': [() => <CrmWidgetDemo kind="profile" />, DealPipelineDemo],
  'territory-selector': [DealPipelineDemo, () => <CrmWidgetDemo kind="score" />],

  'inventory-stock-card': [() => <ErpOpsDemo kind="stock" />, () => <ErpOpsDemo kind="approval" />],
  'purchase-order-header': [
    () => <ErpOpsDemo kind="approval" />,
    () => <ErpOpsDemo kind="stock" />,
  ],
  'warehouse-bin-map': [() => <ErpOpsDemo kind="stock" />, () => <ErpOpsDemo kind="approval" />],
  'bom-hierarchy-tree': [() => <ErpOpsDemo kind="approval" />, () => <ErpOpsDemo kind="stock" />],
  'shipment-tracker': [() => <ErpOpsDemo kind="approval" />, () => <ErpOpsDemo kind="stock" />],
  'invoice-summary-card': [() => <ErpOpsDemo kind="approval" />, () => <ErpOpsDemo kind="stock" />],
  'approval-workflow-chain': [
    () => <ErpOpsDemo kind="approval" />,
    () => <ErpOpsDemo kind="stock" />,
  ],
  'goods-receipt-checklist': [
    () => <ErpOpsDemo kind="stock" />,
    () => <ErpOpsDemo kind="approval" />,
  ],
  'vendor-scorecard': [() => <ErpOpsDemo kind="stock" />, () => <ErpOpsDemo kind="approval" />],
  'batch-lot-tracker': [() => <ErpOpsDemo kind="stock" />, () => <ErpOpsDemo kind="approval" />],
  'cost-center-allocator': [
    () => <ErpOpsDemo kind="approval" />,
    () => <ErpOpsDemo kind="stock" />,
  ],
  'shift-roster-grid': [() => <ErpOpsDemo kind="approval" />, () => <ErpOpsDemo kind="stock" />],
}
