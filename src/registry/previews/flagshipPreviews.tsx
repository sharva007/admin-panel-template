import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import type { PreviewDef } from '../types'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'
import { cn } from '@/lib/cn'

function makeSet(
  compName: string,
  slug: string,
  items: {
    id: string
    title: string
    description: string
    render: () => JSX.Element
    code: string
  }[],
): PreviewDef[] {
  return items.map((it) => ({
    id: it.id,
    title: it.title,
    description: it.description,
    render: it.render,
    code: it.code.includes('import ')
      ? it.code
      : `import { ${compName} } from '@/components/ui/${slug}'\n\n${it.code}`,
  }))
}

/* ==========================================================================
   1. PASSWORD INPUT (Fixes image_8e8f22.png dark-mode white input + 7 working variants)
   ========================================================================== */
function PasswordStrengthDemo({ initial = 'Cnx@2026!Secure' }: { initial?: string }) {
  const [val, setVal] = useState(initial)
  const [show, setShow] = useState(false)
  const checks = [
    { label: '12+ characters', ok: val.length >= 12 },
    { label: 'Uppercase & lowercase', ok: /[A-Z]/.test(val) && /[a-z]/.test(val) },
    { label: 'Number included', ok: /\d/.test(val) },
    { label: 'Special symbol', ok: /[^A-Za-z0-9]/.test(val) },
  ]
  const score = checks.filter((c) => c.ok).length * 25
  const tone = score >= 100 ? 'success' : score >= 50 ? 'warning' : 'danger'

  return (
    <StageFrame className="max-w-md space-y-3.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-ink">Master Password</label>
        <StatusPill tone={tone}>
          {score >= 100 ? 'Strong' : score >= 50 ? 'Medium' : 'Weak'}
        </StatusPill>
      </div>
      <div className="flex items-center gap-2">
        <GlassInput
          type={show ? 'text' : 'password'}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Enter strong password..."
          className="font-mono text-xs"
        />
        <PillBtn size="sm" variant="secondary" onClick={() => setShow((s) => !s)}>
          {show ? 'Hide' : 'Show'}
        </PillBtn>
      </div>
      <MeterBar value={score} tone={tone} label="Password Entropy" />
      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
        {checks.map((c) => (
          <div
            key={c.label}
            className={cn(
              'flex items-center gap-1.5',
              c.ok ? 'text-success' : 'text-content-muted',
            )}
          >
            <span>{c.ok ? '✓' : '○'}</span>
            <span>{c.label}</span>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

function ApiKeySecretDemo() {
  const [secret, setSecret] = useState('cnx_live_98a7f2b4e109c3d8a21f44b6')
  const [show, setShow] = useState(false)
  const [copied, setCopied] = useState(false)

  const rotate = () => {
    const hex = Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join(
      '',
    )
    setSecret(`cnx_live_${hex}`)
    setCopied(false)
  }

  return (
    <StageFrame className="max-w-lg space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-ink">Production API Secret Key</p>
          <p className="text-[11px] text-content-muted">
            Dark-native glass input with one-click rotate &amp; copy
          </p>
        </div>
        <StatusPill tone="success" dot>
          Active
        </StatusPill>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <GlassInput
          type={show ? 'text' : 'password'}
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          className="flex-1 min-w-[200px] font-mono text-xs"
        />
        <PillBtn size="sm" variant="secondary" onClick={() => setShow((s) => !s)}>
          {show ? 'Mask' : 'Reveal'}
        </PillBtn>
        <PillBtn
          size="sm"
          variant="brand"
          onClick={() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1400)
          }}
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </PillBtn>
        <PillBtn size="sm" variant="ghost" onClick={rotate}>
          Rotate ↻
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function ConfirmPasswordDemo() {
  const [p1, setP1] = useState('LiquidGlass#2026')
  const [p2, setP2] = useState('LiquidGlass#2026')
  const [show, setShow] = useState(false)
  const match = p1.length > 0 && p1 === p2

  return (
    <StageFrame className="max-w-md space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">Update Workspace Password</span>
        <StatusPill tone={match ? 'success' : 'danger'}>
          {match ? 'Passwords Match' : 'Mismatch'}
        </StatusPill>
      </div>
      <GlassInput
        type={show ? 'text' : 'password'}
        value={p1}
        onChange={(e) => setP1(e.target.value)}
        placeholder="New password"
        className="text-xs"
      />
      <GlassInput
        type={show ? 'text' : 'password'}
        value={p2}
        onChange={(e) => setP2(e.target.value)}
        placeholder="Confirm password"
        className={cn('text-xs', !match && '!border-danger')}
      />
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="text-xs text-brand hover:underline"
        >
          {show ? 'Hide characters' : 'Show characters'}
        </button>
        <PillBtn size="sm" variant="brand" disabled={!match}>
          Save Password
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function PasswordSignInCardDemo() {
  const [email, setEmail] = useState('admin@codnestx.io')
  const [pwd, setPwd] = useState('Enterprise$99')
  const [show, setShow] = useState(false)
  const [status, setStatus] = useState<'idle' | 'signed-in'>('idle')

  return (
    <StageFrame variant="elevated" className="max-w-md space-y-3.5">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-ink">Admin Console Sign-In</h4>
        {status === 'signed-in' && (
          <StatusPill tone="success" dot>
            Authenticated
          </StatusPill>
        )}
      </div>
      <div className="space-y-2.5">
        <GlassInput
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email"
          className="text-xs"
        />
        <div className="flex gap-2">
          <GlassInput
            type={show ? 'text' : 'password'}
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            placeholder="Password"
            className="text-xs"
          />
          <PillBtn size="sm" variant="secondary" onClick={() => setShow((s) => !s)}>
            {show ? 'Hide' : 'Show'}
          </PillBtn>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <PillBtn size="sm" variant="brand" onClick={() => setStatus('signed-in')}>
          Sign In →
        </PillBtn>
        {status === 'signed-in' && (
          <PillBtn size="xs" variant="ghost" onClick={() => setStatus('idle')}>
            Sign Out
          </PillBtn>
        )}
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   2. SECTION FRAME (Fixes image_8e8f28.jpg + 7 rich working variations)
   ========================================================================== */
function SectionFrameDemo({
  collapsible = false,
  tabbed = false,
  withStats = false,
  compact = false,
  title = 'Billing & Usage Controls',
}: {
  collapsible?: boolean
  tabbed?: boolean
  withStats?: boolean
  compact?: boolean
  title?: string
}) {
  const [open, setOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<'Overview' | 'Quotas' | 'Audit'>('Overview')
  const [saved, setSaved] = useState(false)

  return (
    <StageFrame variant={compact ? 'compact' : 'elevated'} className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line/60 pb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-ink">{title}</h4>
            <StatusPill tone="brand" dot>
              Active
            </StatusPill>
          </div>
          <p className="mt-0.5 text-xs text-content-muted">
            Structured glass container with live slot controls, collapsible body, and full theme
            parity.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {collapsible && (
            <PillBtn size="xs" variant="secondary" onClick={() => setOpen((o) => !o)}>
              {open ? 'Collapse ▴' : 'Expand ▾'}
            </PillBtn>
          )}
          <PillBtn
            size="xs"
            variant="brand"
            onClick={() => {
              setSaved(true)
              window.setTimeout(() => setSaved(false), 1500)
            }}
          >
            {saved ? 'Saved ✓' : 'Save Section'}
          </PillBtn>
        </div>
      </div>

      {open && (
        <div className="space-y-3.5">
          {tabbed && (
            <div className="flex gap-1.5">
              {(['Overview', 'Quotas', 'Audit'] as const).map((t) => (
                <PillBtn
                  key={t}
                  size="xs"
                  variant={activeTab === t ? 'brand' : 'ghost'}
                  onClick={() => setActiveTab(t)}
                >
                  {t}
                </PillBtn>
              ))}
            </div>
          )}
          {withStats && (
            <div className="grid gap-3 sm:grid-cols-3">
              <MiniStat label="Monthly Spend" value="$4,280" delta="-4%" tone="success" />
              <MiniStat label="API Seats" value="42 / 50" tone="brand" />
              <MiniStat label="SLA Uptime" value="99.98%" tone="success" />
            </div>
          )}
          <div className="rounded-lg border border-line/50 bg-surface-raised/50 p-3.5 text-xs text-content">
            {tabbed
              ? activeTab === 'Overview'
                ? 'Workspace billing is synced with Stripe Enterprise Net-30 invoicing.'
                : activeTab === 'Quotas'
                  ? 'Storage quota is at 68% (340 GB of 500 GB). Auto-scaling threshold set at 85%.'
                  : 'Last configuration change by S. Bokhani · 14 minutes ago (IP 10.24.0.18).'
              : 'All child controls inherit tokens.css glass surfaces, responsive spacing, and accessible focus rings automatically.'}
          </div>
        </div>
      )}
    </StageFrame>
  )
}

/* ==========================================================================
   3. ENTERPRISE DATA TABLE / EXCEL-LIKE DATA GRID (Inspired by image_8eec43.png)
   ========================================================================== */
function EnterpriseDataGridDemo({
  compact = false,
  editable = false,
  showExport = true,
}: {
  compact?: boolean
  editable?: boolean
  showExport?: boolean
}) {
  const [rows, setRows] = useState([
    { id: '10484', customer: 'Juniper Foods', region: 'West', status: 'Fulfilled', total: 3115.2 },
    {
      id: '10491',
      customer: 'Northwind Traders',
      region: 'West',
      status: 'Processing',
      total: 1980.0,
    },
    { id: '10488', customer: 'Cedar & Pine', region: 'East', status: 'Fulfilled', total: 720.0 },
    { id: '10495', customer: 'Vertex Robotics', region: 'North', status: 'At Risk', total: 4890.5 },
    { id: '10502', customer: 'Helios Cloud', region: 'South', status: 'Fulfilled', total: 2640.0 },
  ])
  const [q, setQ] = useState('')
  const [region, setRegion] = useState('All')
  const [sortAsc, setSortAsc] = useState(false)
  const [selected, setSelected] = useState<string[]>(['10484'])
  const [exported, setExported] = useState(false)

  const filtered = useMemo(() => {
    return rows
      .filter(
        (r) =>
          (region === 'All' || r.region === region) &&
          `${r.id} ${r.customer} ${r.region} ${r.status}`.toLowerCase().includes(q.toLowerCase()),
      )
      .sort((a, b) => (sortAsc ? a.total - b.total : b.total - a.total))
  }, [rows, q, region, sortAsc])

  const toggleAll = () => {
    if (selected.length === filtered.length) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  const bulkApprove = () => {
    setRows((prev) =>
      prev.map((r) => (selected.includes(r.id) ? { ...r, status: 'Fulfilled' } : r)),
    )
    setSelected([])
  }

  const addOrder = () => {
    const nextId = String(10505 + rows.length)
    setRows((prev) => [
      {
        id: nextId,
        customer: 'New Enterprise Account',
        region: 'West',
        status: 'Processing',
        total: 1450.0,
      },
      ...prev,
    ])
  }

  return (
    <StageFrame variant={compact ? 'compact' : 'default'} className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <GlassInput
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter orders, customer..."
            className="!h-8 w-48 text-xs"
          />
          {(['All', 'West', 'East', 'North', 'South'] as const).map((reg) => (
            <PillBtn
              key={reg}
              size="xs"
              variant={region === reg ? 'brand' : 'secondary'}
              onClick={() => setRegion(reg)}
            >
              {reg}
            </PillBtn>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {selected.length > 0 && (
            <PillBtn size="xs" variant="success" onClick={bulkApprove}>
              Mark {selected.length} Fulfilled
            </PillBtn>
          )}
          <PillBtn size="xs" variant="secondary" onClick={addOrder}>
            + Add Row
          </PillBtn>
          {showExport && (
            <PillBtn
              size="xs"
              variant="ghost"
              onClick={() => {
                setExported(true)
                window.setTimeout(() => setExported(false), 1500)
              }}
            >
              {exported ? 'CSV Ready ✓' : 'Export CSV'}
            </PillBtn>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line/60">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-line/60 bg-surface-raised/70 text-content-muted">
              <th className="w-8 px-3 py-2.5">
                <input
                  type="checkbox"
                  checked={filtered.length > 0 && selected.length === filtered.length}
                  onChange={toggleAll}
                  className="accent-brand"
                />
              </th>
              <th className="px-3 py-2.5 font-semibold text-ink">Order ID</th>
              <th className="px-3 py-2.5 font-semibold text-ink">Customer</th>
              <th className="px-3 py-2.5 font-semibold text-ink">Region</th>
              <th className="px-3 py-2.5 font-semibold text-ink">Status</th>
              <th className="px-3 py-2.5 text-right">
                <button
                  type="button"
                  onClick={() => setSortAsc((s) => !s)}
                  className="font-semibold text-brand hover:underline"
                >
                  Total {sortAsc ? '↑' : '↓'}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="border-b border-line/40 transition-colors hover:bg-brand-soft/20 last:border-0"
              >
                <td className={cn('px-3', compact ? 'py-1.5' : 'py-2.5')}>
                  <input
                    type="checkbox"
                    checked={selected.includes(r.id)}
                    onChange={() =>
                      setSelected((prev) =>
                        prev.includes(r.id) ? prev.filter((x) => x !== r.id) : [...prev, r.id],
                      )
                    }
                    className="accent-brand"
                  />
                </td>
                <td
                  className={cn(
                    'px-3 font-mono font-medium text-ink',
                    compact ? 'py-1.5' : 'py-2.5',
                  )}
                >
                  #{r.id}
                </td>
                <td className={cn('px-3 font-medium text-ink', compact ? 'py-1.5' : 'py-2.5')}>
                  {editable ? (
                    <GlassInput
                      value={r.customer}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((x) => (x.id === r.id ? { ...x, customer: e.target.value } : x)),
                        )
                      }
                      className="!h-7 !rounded-md px-2 text-xs"
                    />
                  ) : (
                    r.customer
                  )}
                </td>
                <td className={cn('px-3 text-content-muted', compact ? 'py-1.5' : 'py-2.5')}>
                  {r.region}
                </td>
                <td className={cn('px-3', compact ? 'py-1.5' : 'py-2.5')}>
                  <StatusPill
                    tone={
                      r.status === 'Fulfilled'
                        ? 'success'
                        : r.status === 'At Risk'
                          ? 'danger'
                          : 'warning'
                    }
                    dot
                  >
                    {r.status}
                  </StatusPill>
                </td>
                <td
                  className={cn(
                    'px-3 text-right font-mono font-semibold text-ink',
                    compact ? 'py-1.5' : 'py-2.5',
                  )}
                >
                  ${r.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-[11px] text-content-muted">
        <span>
          Showing {filtered.length} of {rows.length} orders · {selected.length} selected
        </span>
        <span className="font-mono font-semibold text-ink">
          Sum: $
          {filtered
            .reduce((a, b) => a + b.total, 0)
            .toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   4. REAL RICH TEXT & MARKDOWN EDITOR (Inspired by image_8eec43.png)
   ========================================================================== */
function RichTextEditorDemo({ initialMode = 'edit' }: { initialMode?: 'edit' | 'split' }) {
  const [mode, setMode] = useState<'edit' | 'split'>(initialMode)
  const [content, setContent] = useState(
    '## Support Summary\nWeekly support highlights for the enterprise team:\n- Pin key SLA tickets to the top\n- Export the summary to **Excel** or **CSV**\n- Review `v3.0` rollout telemetry before Friday',
  )
  const insert = (prefix: string, suffix = '') =>
    setContent((c) => `${c}${c.endsWith('\n') ? '' : ' '}${prefix}text${suffix}`)
  const words = content.trim().split(/\s+/).filter(Boolean).length

  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-2.5">
        <div className="flex flex-wrap items-center gap-1">
          <PillBtn size="xs" variant="secondary" onClick={() => insert('**', '**')}>
            <strong>B</strong>
          </PillBtn>
          <PillBtn size="xs" variant="secondary" onClick={() => insert('*', '*')}>
            <em>I</em>
          </PillBtn>
          <PillBtn size="xs" variant="secondary" onClick={() => insert('`', '`')}>
            {'</>'}
          </PillBtn>
          <PillBtn
            size="xs"
            variant="secondary"
            onClick={() => setContent((c) => `${c}\n## New Heading`)}
          >
            H2
          </PillBtn>
          <PillBtn
            size="xs"
            variant="secondary"
            onClick={() => setContent((c) => `${c}\n- Action item`)}
          >
            • List
          </PillBtn>
        </div>
        <div className="flex items-center gap-1.5">
          <PillBtn
            size="xs"
            variant={mode === 'edit' ? 'brand' : 'ghost'}
            onClick={() => setMode('edit')}
          >
            Write
          </PillBtn>
          <PillBtn
            size="xs"
            variant={mode === 'split' ? 'brand' : 'ghost'}
            onClick={() => setMode('split')}
          >
            Split Preview
          </PillBtn>
        </div>
      </div>

      <div className={cn('grid gap-3', mode === 'split' ? 'sm:grid-cols-2' : 'grid-cols-1')}>
        <textarea
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="input-glass w-full rounded-xl border p-3.5 font-mono text-xs leading-relaxed text-ink outline-none"
        />
        {mode === 'split' && (
          <div className="space-y-2 rounded-xl border border-line/60 bg-surface-raised/55 p-3.5 text-xs leading-relaxed text-content">
            {content.split('\n').map((line, i) => {
              if (line.startsWith('## '))
                return (
                  <h4 key={i} className="text-sm font-bold text-ink">
                    {line.slice(3)}
                  </h4>
                )
              if (line.startsWith('- '))
                return (
                  <li key={i} className="ml-4 list-disc text-content">
                    {line.slice(2)}
                  </li>
                )
              return <p key={i}>{line}</p>
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-content-muted">
        <span>
          {words} words · {content.length} chars
        </span>
        <StatusPill tone="brand">Markdown Ready</StatusPill>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   5. INTERACTIVE CRM DEAL PIPELINE BOARD
   ========================================================================== */
function DealPipelineDemo() {
  const stages = ['Lead', 'Qualified', 'Proposal', 'Closed Won']
  const [deals, setDeals] = useState([
    { id: 'd3', name: 'Juniper Retail', value: 31000, stage: 'Lead' },
    { id: 'd5', name: 'Cedar Commerce', value: 24500, stage: 'Lead' },
    { id: 'd6', name: 'Helios FinTech', value: 42000, stage: 'Lead' },
    { id: 'd1', name: 'Acme Corp', value: 48000, stage: 'Qualified' },
    { id: 'd7', name: 'Orbit Cloud Labs', value: 56000, stage: 'Qualified' },
    { id: 'd8', name: 'Kestrel Bio', value: 38500, stage: 'Qualified' },
    { id: 'd2', name: 'Northwind Cloud', value: 92000, stage: 'Proposal' },
    { id: 'd9', name: 'Meridian Health', value: 78000, stage: 'Proposal' },
    { id: 'd10', name: 'Stratos Aviation', value: 64000, stage: 'Proposal' },
    { id: 'd4', name: 'Vertex Labs', value: 64000, stage: 'Closed Won' },
    { id: 'd11', name: 'AestheticArc Retail', value: 89500, stage: 'Closed Won' },
    { id: 'd12', name: 'Sakura Logistics', value: 52000, stage: 'Closed Won' },
  ])
  const [newDeal, setNewDeal] = useState('')
  const [dragId, setDragId] = useState<string | null>(null)
  const [overStage, setOverStage] = useState<string | null>(null)

  const advance = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d
        const idx = stages.indexOf(d.stage)
        return { ...d, stage: stages[(idx + 1) % stages.length] }
      }),
    )
  }

  const moveTo = (id: string, stage: string) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)))
    setDragId(null)
    setOverStage(null)
  }

  const add = () => {
    if (!newDeal.trim()) return
    setDeals((prev) => [
      ...prev,
      { id: `d-${Date.now()}`, name: newDeal.trim(), value: 25000, stage: 'Lead' },
    ])
    setNewDeal('')
  }

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GlassInput
            value={newDeal}
            onChange={(e) => setNewDeal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="New deal account..."
            className="!h-8 w-44 text-xs"
          />
          <PillBtn size="xs" variant="brand" onClick={add}>
            + Add Deal
          </PillBtn>
        </div>
        <span className="font-mono text-xs font-semibold text-ink">
          Drag or click deals · Pipeline: $
          {(deals.reduce((a, b) => a + b.value, 0) / 1000).toFixed(0)}k
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((st) => {
          const items = deals.filter((d) => d.stage === st)
          return (
            <div
              key={st}
              onDragOver={(e) => {
                e.preventDefault()
                setOverStage(st)
              }}
              onDragLeave={() => setOverStage((c) => (c === st ? null : c))}
              onDrop={(e) => {
                e.preventDefault()
                if (dragId) moveTo(dragId, st)
              }}
              className={cn(
                'min-h-[130px] space-y-2 rounded-xl border p-3 transition-all duration-200',
                overStage === st
                  ? 'border-brand bg-brand-soft/35 ring-2 ring-brand/25'
                  : 'border-line/60 bg-surface-raised/50',
              )}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">{st}</span>
                <span className="font-mono text-[10px] text-content-muted">{items.length}</span>
              </div>
              {items.map((d) => (
                <motion.div
                  key={d.id}
                  layout
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  draggable
                  onDragStart={() => setDragId(d.id)}
                  onDragEnd={() => {
                    setDragId(null)
                    setOverStage(null)
                  }}
                  onClick={() => advance(d.id)}
                  className={cn(
                    'w-full cursor-grab rounded-lg border border-line/70 bg-surface p-2.5 text-left transition-all hover:border-brand/50 hover:shadow-card active:cursor-grabbing',
                    dragId === d.id && 'scale-[0.98] opacity-55 ring-2 ring-brand',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-ink">{d.name}</p>
                    <span className="text-[10px] text-content-subtle">⋮⋮</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-brand">${(d.value / 1000).toFixed(0)}k</span>
                    <span className="text-content-subtle">Drag / Click →</span>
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

export const flagshipPreviewMap: Record<string, PreviewDef[]> = {
  'password-input': makeSet('PasswordInput', 'password-input', [
    {
      id: 'ApiSecretKey',
      title: 'API Secret Key (Theme Fixed)',
      description: 'Dark-native frosted glass input with reveal, copy, and key rotation.',
      render: () => <ApiKeySecretDemo />,
      code: `export function ApiSecretExample() {\n  const [secret, setSecret] = useState('cnx_live_98a7f2b4e109c3d8')\n  return <PasswordInput label="API Secret Key" value={secret} onChange={setSecret} copyable rotatable />\n}`,
    },
    {
      id: 'StrengthMeter',
      title: 'Live Strength & Policy',
      description: 'Real-time entropy bar and 4-rule password checklist.',
      render: () => <PasswordStrengthDemo />,
      code: `export function PasswordPolicyExample() {\n  return <PasswordInput label="Master Password" showStrengthMeter showChecklist />\n}`,
    },
    {
      id: 'ConfirmMatch',
      title: 'Confirm Password Validator',
      description: 'Dual linked password fields with live match validation.',
      render: () => <ConfirmPasswordDemo />,
      code: `export function ConfirmPasswordExample() {\n  return <PasswordInput label="New Password" confirmField required />\n}`,
    },
    {
      id: 'SignInCard',
      title: 'Glass Admin Sign-In',
      description: 'Complete interactive authentication card with live feedback.',
      render: () => <PasswordSignInCardDemo />,
      code: `export function AdminSignInExample() {\n  return <PasswordInput label="Admin Password" revealable autoComplete="current-password" />\n}`,
    },
    {
      id: 'WeakWarning',
      title: 'Weak Password State',
      description: 'Demonstrates inline danger entropy state for short secrets.',
      render: () => <PasswordStrengthDemo initial="abc123" />,
      code: `export function WeakStateExample() {\n  return <PasswordInput defaultValue="abc123" showStrengthMeter />\n}`,
    },
    {
      id: 'MediumState',
      title: 'Medium Entropy State',
      description: 'Amber warning meter when symbols or length are missing.',
      render: () => <PasswordStrengthDemo initial="Codnest2026" />,
      code: `export function MediumStateExample() {\n  return <PasswordInput defaultValue="Codnest2026" showStrengthMeter />\n}`,
    },
    {
      id: 'CompactVault',
      title: 'Enterprise Vault Row',
      description: 'Compact secret input tailored for environment variable panels.',
      render: () => <ApiKeySecretDemo />,
      code: `export function VaultRowExample() {\n  return <PasswordInput size="sm" variant="vault" copyable />\n}`,
    },
  ]),

  'section-frame': makeSet('SectionFrame', 'section-frame', [
    {
      id: 'DefaultGlass',
      title: 'Default Glass Section',
      description: 'Header, status pill, save action, and structured glass body.',
      render: () => <SectionFrameDemo />,
      code: `export function DefaultSectionExample() {\n  return (\n    <SectionFrame title="Billing & Usage Controls" status="Active">\n      <p>Structured glass section body.</p>\n    </SectionFrame>\n  )\n}`,
    },
    {
      id: 'CollapsibleSection',
      title: 'Collapsible Accordion Frame',
      description: 'Click Collapse/Expand to toggle section content smoothly.',
      render: () => <SectionFrameDemo collapsible title="Security & SSO Policy" />,
      code: `export function CollapsibleSectionExample() {\n  return <SectionFrame title="Security & SSO Policy" collapsible defaultOpen />\n}`,
    },
    {
      id: 'TabbedSection',
      title: 'Tabbed Section Frame',
      description: 'Switch between Overview, Quotas, and Audit inside the frame.',
      render: () => <SectionFrameDemo tabbed title="Workspace Governance" />,
      code: `export function TabbedSectionExample() {\n  return <SectionFrame title="Workspace Governance" tabs={["Overview", "Quotas", "Audit"]} />\n}`,
    },
    {
      id: 'WithMetrics',
      title: 'KPI Metrics Header',
      description: 'Executive stat strip embedded inside the section container.',
      render: () => <SectionFrameDemo withStats title="Enterprise Billing Summary" />,
      code: `export function MetricsSectionExample() {\n  return <SectionFrame title="Enterprise Billing Summary" showSummaryStats />\n}`,
    },
    {
      id: 'CompactFrame',
      title: 'Compact Density Frame',
      description: 'Tight padding for side panels and dense ERP inspector drawers.',
      render: () => <SectionFrameDemo compact collapsible title="Warehouse Metadata" />,
      code: `export function CompactSectionExample() {\n  return <SectionFrame title="Warehouse Metadata" density="compact" collapsible />\n}`,
    },
    {
      id: 'FullEnterprise',
      title: 'Full Enterprise Panel',
      description: 'Combines collapsible header, inline tabs, and KPI summary.',
      render: () => (
        <SectionFrameDemo collapsible tabbed withStats title="Organization Command Panel" />
      ),
      code: `export function FullEnterpriseSection() {\n  return <SectionFrame title="Organization Command Panel" collapsible tabbed showSummaryStats />\n}`,
    },
  ]),

  'data-table': makeSet('DataTable', 'data-table', [
    {
      id: 'ExcelGrid',
      title: 'Excel-Like Interactive Grid',
      description:
        'Live search, region filter, sorting, bulk status update, add row, and CSV export.',
      render: () => <EnterpriseDataGridDemo />,
      code: `export function ExcelDataGridExample() {\n  return <DataTable columns={orderColumns} data={orders} searchable sortable selectable exportable />\n}`,
    },
    {
      id: 'InlineEditableGrid',
      title: 'Inline Editable Cells',
      description: 'Edit customer names directly inside table cells with live totals.',
      render: () => <EnterpriseDataGridDemo editable />,
      code: `export function InlineEditableGrid() {\n  return <DataTable columns={orderColumns} data={orders} editable />\n}`,
    },
    {
      id: 'CompactGrid',
      title: 'High-Density ERP Grid',
      description: 'Compact row height for high-volume operational queues.',
      render: () => <EnterpriseDataGridDemo compact />,
      code: `export function HighDensityGrid() {\n  return <DataTable columns={orderColumns} data={orders} density="compact" />\n}`,
    },
    {
      id: 'CompactEditable',
      title: 'Compact + Inline Edit',
      description: 'Spreadsheet-density editing with live region filters.',
      render: () => <EnterpriseDataGridDemo compact editable />,
      code: `export function SpreadsheetModeGrid() {\n  return <DataTable columns={orderColumns} data={orders} density="compact" editable />\n}`,
    },
    {
      id: 'MinimalTable',
      title: 'Clean Read-Only Grid',
      description: 'Streamlined grid without export toolbar for embedded cards.',
      render: () => <EnterpriseDataGridDemo showExport={false} />,
      code: `export function EmbeddedGrid() {\n  return <DataTable columns={orderColumns} data={orders} exportable={false} />\n}`,
    },
    {
      id: 'GridWithKPIs',
      title: 'KPI Strip + Data Grid',
      description: 'Executive summary metrics paired directly above the live grid.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Open Orders" value="5" tone="brand" />
            <MiniStat label="Fulfilled" value="60%" tone="success" />
            <MiniStat label="Gross Value" value="$13.3k" />
          </div>
          <EnterpriseDataGridDemo />
        </div>
      ),
      code: `export function ExecutiveGridView() {\n  return <DataTable columns={orderColumns} data={orders} showSummaryHeader />\n}`,
    },
  ]),

  'rich-text-toolbar': makeSet('RichTextToolbar', 'rich-text-toolbar', [
    {
      id: 'SplitMarkdown',
      title: 'Split Rich Text & Preview',
      description: 'Live formatting buttons with side-by-side rendered preview.',
      render: () => <RichTextEditorDemo initialMode="split" />,
      code: `export function SplitEditorExample() {\n  return <RichTextToolbar mode="split" showWordCount />\n}`,
    },
    {
      id: 'FocusedComposer',
      title: 'Focused Write Mode',
      description: 'Distraction-free composer with formatting toolbar.',
      render: () => <RichTextEditorDemo initialMode="edit" />,
      code: `export function FocusedComposerExample() {\n  return <RichTextToolbar mode="edit" />\n}`,
    },
    {
      id: 'SupportNote',
      title: 'Support Ticket Summary',
      description: 'Pre-structured editor for support & CRM handoff summaries.',
      render: () => <RichTextEditorDemo initialMode="split" />,
      code: `export function SupportSummaryEditor() {\n  return <RichTextToolbar mode="split" template="support" />\n}`,
    },
    {
      id: 'KnowledgeBase',
      title: 'Knowledge Base Article',
      description: 'Headings, inline code, and bullet list authoring.',
      render: () => <RichTextEditorDemo initialMode="split" />,
      code: `export function KnowledgeBaseEditor() {\n  return <RichTextToolbar mode="split" allowCodeBlocks />\n}`,
    },
    {
      id: 'EmailTemplate',
      title: 'CRM Email Composer',
      description: 'Format outbound customer announcements cleanly.',
      render: () => <RichTextEditorDemo initialMode="edit" />,
      code: `export function EmailTemplateEditor() {\n  return <RichTextToolbar mode="edit" domain="email" />\n}`,
    },
    {
      id: 'ReleaseNotes',
      title: 'Changelog Authoring',
      description: 'Draft and preview structured release notes.',
      render: () => <RichTextEditorDemo initialMode="split" />,
      code: `export function ReleaseNotesEditor() {\n  return <RichTextToolbar mode="split" domain="changelog" />\n}`,
    },
  ]),

  'deal-pipeline-board': makeSet('DealPipelineBoard', 'deal-pipeline-board', [
    {
      id: 'InteractiveKanban',
      title: 'Interactive 4-Stage Pipeline',
      description: 'Click any deal card to advance stages and add new deals live.',
      render: () => <DealPipelineDemo />,
      code: `export function InteractiveKanbanExample() {\n  return <DealPipelineBoard stages={["Lead", "Qualified", "Proposal", "Closed Won"]} allowAdd />\n}`,
    },
    {
      id: 'PipelineWithKPIs',
      title: 'Forecast Strip + Kanban',
      description: 'Weighted forecast KPIs paired with interactive pipeline board.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Weighted ARR" value="$168k" delta="+18%" tone="success" />
            <MiniStat label="Win Rate" value="34%" tone="brand" />
            <MiniStat label="Avg Deal" value="$58.7k" />
          </div>
          <DealPipelineDemo />
        </div>
      ),
      code: `export function ForecastKanbanExample() {\n  return <DealPipelineBoard showForecastHeader />\n}`,
    },
    {
      id: 'EnterpriseSales',
      title: 'Enterprise Deals',
      description: 'High-ACV enterprise deal flow.',
      render: () => <DealPipelineDemo />,
      code: `export function EnterpriseSalesBoard() {\n  return <DealPipelineBoard segment="enterprise" />\n}`,
    },
    {
      id: 'RenewalBoard',
      title: 'Renewal Pipeline',
      description: 'Track customer renewals from notice to signed.',
      render: () => <DealPipelineDemo />,
      code: `export function RenewalPipelineBoard() {\n  return <DealPipelineBoard segment="renewals" />\n}`,
    },
    {
      id: 'PartnerChannel',
      title: 'Partner Channel Deals',
      description: 'Manage reseller deal registrations.',
      render: () => <DealPipelineDemo />,
      code: `export function PartnerBoard() {\n  return <DealPipelineBoard segment="partners" />\n}`,
    },
    {
      id: 'CompactBoard',
      title: 'Compact Rep View',
      description: 'Streamlined pipeline for sales rep homepages.',
      render: () => <DealPipelineDemo />,
      code: `export function CompactPipeline() {\n  return <DealPipelineBoard compact />\n}`,
    },
  ]),
}
