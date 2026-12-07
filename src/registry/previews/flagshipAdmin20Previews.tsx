import { useRef, useState, type ChangeEvent, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'
import { cn } from '@/lib/cn'

/* 1. COMPLETE AUTH FLOWS (Login / MFA / Passkey / Reset) */
function AuthFlowScreensDemo() {
  const [flow, setFlow] = useState<'login' | 'mfa' | 'passkey' | 'reset'>('login')
  const [email, setEmail] = useState('admin@codnestx.io')
  const [otp, setOtp] = useState('482910')
  const [status, setStatus] = useState('')

  return (
    <StageFrame className="max-w-md space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(['login', 'mfa', 'passkey', 'reset'] as const).map((f) => (
          <PillBtn
            key={f}
            size="xs"
            variant={flow === f ? 'brand' : 'secondary'}
            onClick={() => {
              setFlow(f)
              setStatus('')
            }}
          >
            {f.toUpperCase()}
          </PillBtn>
        ))}
      </div>
      {flow === 'login' && (
        <div className="space-y-2.5">
          <GlassInput
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work email"
            className="text-xs"
          />
          <GlassInput
            type="password"
            defaultValue="Enterprise#2026"
            placeholder="Password"
            className="text-xs"
          />
          <PillBtn size="sm" variant="brand" className="w-full" onClick={() => setFlow('mfa')}>
            Continue to MFA →
          </PillBtn>
        </div>
      )}
      {flow === 'mfa' && (
        <div className="space-y-2.5">
          <p className="text-xs text-content-muted">
            Enter 6-digit authenticator code for <strong className="text-ink">{email}</strong>
          </p>
          <GlassInput
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="text-center font-mono text-sm tracking-[0.4em]"
          />
          <PillBtn
            size="sm"
            variant="success"
            className="w-full"
            onClick={() => setStatus('Authenticated · Session Active ✓')}
          >
            Verify Code
          </PillBtn>
        </div>
      )}
      {flow === 'passkey' && (
        <div className="space-y-3 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-brand/40 bg-brand-soft text-xl text-brand">
            ⌘
          </div>
          <p className="text-xs text-content-muted">Touch ID / Hardware Security Key ready</p>
          <PillBtn
            size="sm"
            variant="brand"
            onClick={() => setStatus('WebAuthn Passkey Verified ✓')}
          >
            Sign in with Passkey
          </PillBtn>
        </div>
      )}
      {flow === 'reset' && (
        <div className="space-y-2.5">
          <GlassInput
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Account email"
            className="text-xs"
          />
          <PillBtn
            size="sm"
            variant="brand"
            className="w-full"
            onClick={() => setStatus(`Recovery link sent to ${email}`)}
          >
            Send Magic Reset Link
          </PillBtn>
        </div>
      )}
      {status && (
        <StatusPill tone="success" dot>
          {status}
        </StatusPill>
      )}
    </StageFrame>
  )
}

/* 2. OAUTH & INTEGRATIONS HUB */
function OAuthIntegrationsDemo() {
  const [apps, setApps] = useState([
    { name: 'Slack Enterprise', scopes: 'chat:write, alerts', connected: true },
    { name: 'GitHub Org', scopes: 'repo:status, deploy', connected: true },
    { name: 'Stripe Billing', scopes: 'invoices:read, webhooks', connected: false },
    { name: 'Jira Cloud', scopes: 'issues:write', connected: false },
  ])
  return (
    <StageFrame className="grid gap-2.5 sm:grid-cols-2">
      {apps.map((a, i) => (
        <div
          key={a.name}
          className="flex flex-col justify-between gap-2 rounded-xl border border-line/60 bg-surface-raised/50 p-3.5 text-xs"
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-ink">{a.name}</span>
            <StatusPill tone={a.connected ? 'success' : 'neutral'} dot>
              {a.connected ? 'Connected' : 'Off'}
            </StatusPill>
          </div>
          <p className="font-mono text-[10px] text-content-muted">Scopes: {a.scopes}</p>
          <PillBtn
            size="xs"
            variant={a.connected ? 'danger' : 'brand'}
            onClick={() =>
              setApps((p) => p.map((x, idx) => (idx === i ? { ...x, connected: !x.connected } : x)))
            }
          >
            {a.connected ? 'Revoke Access' : 'Connect OAuth →'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

/* 3. SSL / CERTIFICATE EXPIRY VAULT */
function SslCertVaultDemo() {
  const [certs, setCerts] = useState([
    { domain: '*.codnestx.io', issuer: 'Let’s Encrypt', days: 74 },
    { domain: 'api.eu.codnestx.io', issuer: 'DigiCert EV', days: 11 },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {certs.map((c, i) => (
        <div
          key={c.domain}
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/60 bg-surface-raised/50 px-3.5 py-2.5 text-xs"
        >
          <div>
            <span className="font-mono font-semibold text-ink">{c.domain}</span>
            <span className="ml-2 text-content-muted">({c.issuer})</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusPill tone={c.days < 20 ? 'danger' : 'success'}>{c.days}d remaining</StatusPill>
            <PillBtn
              size="xs"
              variant="brand"
              onClick={() =>
                setCerts((p) => p.map((x, idx) => (idx === i ? { ...x, days: 90 } : x)))
              }
            >
              Renew ↻
            </PillBtn>
          </div>
        </div>
      ))}
    </StageFrame>
  )
}

/* 4. THREAT & SUSPICIOUS LOGIN MONITOR */
function ThreatLoginMonitorDemo() {
  const [events, setEvents] = useState([
    { id: 1, ip: '185.220.101.4', loc: 'Frankfurt · Tor Exit', risk: 'High', blocked: false },
    { id: 2, ip: '49.36.88.142', loc: 'Ahmedabad · New Device', risk: 'Medium', blocked: false },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {events.map((ev) => (
        <div
          key={ev.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/60 bg-surface-raised/50 px-3.5 py-2.5 text-xs"
        >
          <div>
            <span className="font-mono font-semibold text-ink">{ev.ip}</span>
            <span className="ml-2 text-content-muted">{ev.loc}</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusPill tone={ev.blocked ? 'neutral' : ev.risk === 'High' ? 'danger' : 'warning'}>
              {ev.blocked ? 'Blocked' : `${ev.risk} Risk`}
            </StatusPill>
            <PillBtn
              size="xs"
              variant={ev.blocked ? 'secondary' : 'danger'}
              onClick={() =>
                setEvents((p) => p.map((x) => (x.id === ev.id ? { ...x, blocked: !x.blocked } : x)))
              }
            >
              {ev.blocked ? 'Unblock' : 'Block IP'}
            </PillBtn>
          </div>
        </div>
      ))}
    </StageFrame>
  )
}

/* 5. REAL CSV BULK IMPORT & COLUMN-MAPPING WIZARD */
function CsvBulkImportDemo() {
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [headers, setHeaders] = useState<string[]>(['full_name', 'work_email', 'role'])
  const [rows, setRows] = useState<string[][]>([
    ['Aarav Patel', 'aarav@acme.io', 'Admin'],
    ['Maya Shah', 'maya@northwind.io', 'Manager'],
  ])
  const [mapping, setMapping] = useState<Record<string, string>>({
    full_name: 'Name',
    work_email: 'Email',
    role: 'Role',
  })
  const [imported, setImported] = useState(false)

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = String(reader.result || '').trim()
      const lines = text.split(/\r?\n/).map((l) => l.split(',').map((c) => c.trim()))
      if (lines.length >= 2) {
        setHeaders(lines[0])
        setRows(lines.slice(1, 6))
        const nextMap: Record<string, string> = {}
        lines[0].forEach((h) => {
          nextMap[h] = h
        })
        setMapping(nextMap)
        setImported(false)
      }
    }
    reader.readAsText(f)
    e.target.value = ''
  }

  return (
    <StageFrame className="space-y-3.5">
      <input ref={fileRef} type="file" accept=".csv,.txt" onChange={onFile} className="hidden" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink">
          CSV Bulk Import ({rows.length} rows parsed)
        </span>
        <div className="flex gap-1.5">
          <PillBtn size="xs" variant="secondary" onClick={() => fileRef.current?.click()}>
            Upload .CSV
          </PillBtn>
          <PillBtn
            size="xs"
            variant={imported ? 'success' : 'brand'}
            onClick={() => setImported(true)}
          >
            {imported ? `Imported ${rows.length} Records ✓` : 'Commit Import →'}
          </PillBtn>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {headers.slice(0, 3).map((h) => (
          <div
            key={h}
            className="rounded-lg border border-line/60 bg-surface-raised/50 p-2 text-xs"
          >
            <div className="font-mono text-[10px] text-content-muted">CSV: {h}</div>
            <select
              value={mapping[h] ?? 'Ignore'}
              onChange={(e) => setMapping((m) => ({ ...m, [h]: e.target.value }))}
              className="input-glass mt-1 h-7 w-full rounded-md border px-2 text-xs text-ink outline-none"
            >
              <option value="Name">→ User Name</option>
              <option value="Email">→ Email Address</option>
              <option value="Role">→ RBAC Role</option>
              <option value="Ignore">Skip Column</option>
            </select>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

/* 6. SIDE-BY-SIDE JSON / CONFIG DIFF VIEWER */
function JsonDiffViewerDemo() {
  const [rolledBack, setRolledBack] = useState(false)
  const diffs = [
    { line: '  "rateLimitRpm": 1000,', type: 'del' },
    { line: '  "rateLimitRpm": 2500,', type: 'add' },
    { line: '  "enforceMfa": false,', type: 'del' },
    { line: '  "enforceMfa": true,', type: 'add' },
    { line: '  "region": "ap-south-1"', type: 'same' },
  ]
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <StatusPill tone={rolledBack ? 'warning' : 'brand'}>
          {rolledBack ? 'Reverted to v2.9 Config' : 'Audit Diff · v2.9 → v3.0'}
        </StatusPill>
        <PillBtn
          size="xs"
          variant={rolledBack ? 'secondary' : 'danger'}
          onClick={() => setRolledBack((v) => !v)}
        >
          {rolledBack ? 'Re-apply v3.0' : 'Rollback Change ↺'}
        </PillBtn>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#1e2f5e] bg-[#070d20] p-3 font-mono text-[11px] space-y-0.5">
        {diffs.map((d, i) => (
          <div
            key={i}
            className={cn(
              'rounded px-2 py-0.5',
              d.type === 'add'
                ? 'bg-emerald-500/15 text-emerald-300'
                : d.type === 'del'
                  ? 'bg-rose-500/15 text-rose-300'
                  : 'text-slate-300',
            )}
          >
            <span className="mr-2 select-none opacity-70">
              {d.type === 'add' ? '+' : d.type === 'del' ? '−' : ' '}
            </span>
            {d.line}
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

/* 7. SQL / DATA QUERY CONSOLE */
function SqlQueryConsoleDemo() {
  const dataset = [
    { tenant: 'acme_global', plan: 'enterprise', mrr: 12400 },
    { tenant: 'northwind_hq', plan: 'enterprise', mrr: 8900 },
    { tenant: 'juniper_foods', plan: 'pro', mrr: 3200 },
    { tenant: 'cedar_pine', plan: 'pro', mrr: 1850 },
    { tenant: 'vertex_labs', plan: 'starter', mrr: 490 },
  ]
  const [sql, setSql] = useState(
    'SELECT tenant, plan, mrr FROM workspaces WHERE mrr > 2000 ORDER BY mrr DESC;',
  )
  const [results, setResults] = useState(dataset.filter((r) => r.mrr > 2000))
  const [ms, setMs] = useState(11)

  const runQuery = () => {
    const t0 = performance.now()
    let rows = [...dataset]
    const gt = sql.match(/mrr\s*>\s*(\d+)/i)
    const lt = sql.match(/mrr\s*<\s*(\d+)/i)
    const planEq = sql.match(/plan\s*=\s*['"]([a-z]+)['"]/i)
    if (gt) rows = rows.filter((r) => r.mrr > Number(gt[1]))
    if (lt) rows = rows.filter((r) => r.mrr < Number(lt[1]))
    if (planEq) rows = rows.filter((r) => r.plan === planEq[1].toLowerCase())
    if (/ORDER BY\s+mrr\s+ASC/i.test(sql)) rows.sort((a, b) => a.mrr - b.mrr)
    else if (/ORDER BY\s+mrr\s+DESC/i.test(sql)) rows.sort((a, b) => b.mrr - a.mrr)
    const lim = sql.match(/LIMIT\s+(\d+)/i)
    if (lim) rows = rows.slice(0, Number(lim[1]))
    setResults(rows)
    setMs(Math.max(1, Math.round((performance.now() - t0) * 10) / 10))
  }

  return (
    <StageFrame className="space-y-3">
      <textarea
        rows={2}
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        className="input-glass w-full rounded-xl border p-3 font-mono text-xs text-ink outline-none"
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-content-muted">
          {results.length} rows executed in {ms}ms
        </span>
        <div className="flex gap-1.5">
          <PillBtn
            size="xs"
            variant="secondary"
            onClick={() => setSql("SELECT * FROM workspaces WHERE plan = 'pro' ORDER BY mrr ASC;")}
          >
            Preset: Pro
          </PillBtn>
          <PillBtn size="xs" variant="brand" onClick={runQuery}>
            ▶ Run SQL
          </PillBtn>
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg border border-line/60 text-xs">
        <table className="w-full text-left font-mono">
          <thead>
            <tr className="border-b border-line/60 bg-surface-raised/70 text-content-muted">
              <th className="px-3 py-1.5">tenant</th>
              <th className="px-3 py-1.5">plan</th>
              <th className="px-3 py-1.5 text-right">mrr</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.tenant} className="border-b border-line/40 last:border-0">
                <td className="px-3 py-1.5 text-ink">{r.tenant}</td>
                <td className="px-3 py-1.5 text-brand">{r.plan}</td>
                <td className="px-3 py-1.5 text-right text-ink">${r.mrr.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StageFrame>
  )
}

/* 8. MASTER-DETAIL RECORD WORKSPACE */
function MasterDetailWorkspaceDemo() {
  const [records, setRecords] = useState([
    { id: 'USR-101', name: 'Aarav Patel', role: 'Super Admin', active: true },
    { id: 'USR-102', name: 'Maya Shah', role: 'Finance Ops', active: true },
    { id: 'USR-103', name: 'Kabir Mehta', role: 'Support Lead', active: false },
  ])
  const [selId, setSelId] = useState('USR-101')
  const cur = records.find((r) => r.id === selId) ?? records[0]

  return (
    <StageFrame className="grid gap-3 sm:grid-cols-12">
      <div className="space-y-1.5 sm:col-span-5">
        {records.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelId(r.id)}
            className={cn(
              'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-all',
              selId === r.id
                ? 'border-brand bg-brand-soft/35 text-ink'
                : 'border-line/60 bg-surface-raised/45 text-content-muted',
            )}
          >
            <span className="font-medium text-ink">{r.name}</span>
            <span className="font-mono text-[10px]">{r.id}</span>
          </button>
        ))}
      </div>
      <div className="space-y-2.5 rounded-xl border border-line/60 bg-surface-raised/45 p-3.5 sm:col-span-7">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-brand">{cur.id}</span>
          <StatusPill tone={cur.active ? 'success' : 'danger'}>
            {cur.active ? 'Active' : 'Suspended'}
          </StatusPill>
        </div>
        <GlassInput
          value={cur.name}
          onChange={(e) =>
            setRecords((p) => p.map((x) => (x.id === cur.id ? { ...x, name: e.target.value } : x)))
          }
          className="!h-8 text-xs"
        />
        <PillBtn
          size="xs"
          variant={cur.active ? 'danger' : 'success'}
          onClick={() =>
            setRecords((p) => p.map((x) => (x.id === cur.id ? { ...x, active: !x.active } : x)))
          }
        >
          {cur.active ? 'Suspend User' : 'Reactivate User'}
        </PillBtn>
      </div>
    </StageFrame>
  )
}

/* 9. DISTRIBUTED API TRACE WATERFALL */
function ApiTraceWaterfallDemo() {
  const spans = [
    { name: 'Edge Gateway', start: 0, dur: 14, ms: '14ms', tone: 'bg-brand' },
    { name: 'JWT Auth Verify', start: 14, dur: 18, ms: '18ms', tone: 'bg-sky-400' },
    { name: 'Postgres Query', start: 32, dur: 48, ms: '48ms', tone: 'bg-purple-500' },
    { name: 'JSON Serialize', start: 80, dur: 20, ms: '20ms', tone: 'bg-success' },
  ]
  const [selected, setSelected] = useState(spans[2])
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono font-semibold text-ink">
          TRACE #9f2a · GET /api/v3/invoices (100ms)
        </span>
        <StatusPill tone="brand">
          {selected.name}: {selected.ms}
        </StatusPill>
      </div>
      <div className="space-y-2">
        {spans.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setSelected(s)}
            className="grid w-full grid-cols-12 items-center gap-2 text-left text-xs"
          >
            <span className="col-span-4 truncate font-medium text-ink">{s.name}</span>
            <div className="col-span-6 relative h-4 rounded bg-line/40">
              <div
                className={cn('absolute top-0.5 h-3 rounded-pill transition-all', s.tone)}
                style={{ left: `${s.start}%`, width: `${s.dur}%` }}
              />
            </div>
            <span className="col-span-2 text-right font-mono text-[11px] text-content-muted">
              {s.ms}
            </span>
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

/* 10. ALERTING & ESCALATION RULES BUILDER */
function AlertEscalationBuilderDemo() {
  const [threshold, setThreshold] = useState(500)
  const [channel, setChannel] = useState<'Slack' | 'PagerDuty' | 'Email'>('PagerDuty')
  const [fired, setFired] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-ink">When P95 Latency &gt;</span>
        <GlassInput
          type="number"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="!h-7 w-24 font-mono text-xs"
        />
        <span className="text-content-muted">ms → Notify:</span>
        {(['Slack', 'PagerDuty', 'Email'] as const).map((ch) => (
          <PillBtn
            key={ch}
            size="xs"
            variant={channel === ch ? 'brand' : 'secondary'}
            onClick={() => setChannel(ch)}
          >
            {ch}
          </PillBtn>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <StatusPill tone={fired ? 'warning' : 'success'}>
          {fired ? `Test Alert Dispatched to ${channel}` : 'Rule Armed'}
        </StatusPill>
        <PillBtn size="xs" variant="brand" onClick={() => setFired(true)}>
          Test Fire Alert
        </PillBtn>
      </div>
    </StageFrame>
  )
}

/* 11. SERVICE TOPOLOGY HEALTH MAP */
function ServiceTopologyMapDemo() {
  const [nodes, setNodes] = useState([
    { id: 'gw', name: 'API Gateway', ok: true },
    { id: 'auth', name: 'Auth Service', ok: true },
    { id: 'db', name: 'Primary DB', ok: true },
    { id: 'redis', name: 'Redis Cache', ok: false },
  ])
  return (
    <StageFrame className="space-y-3">
      <p className="text-xs text-content-muted">
        Click any infrastructure node to toggle live health & failover state
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {nodes.map((n, i) => (
          <button
            key={n.id}
            type="button"
            onClick={() =>
              setNodes((p) => p.map((x, idx) => (idx === i ? { ...x, ok: !x.ok } : x)))
            }
            className={cn(
              'rounded-xl border p-3 text-left text-xs transition-all',
              n.ok ? 'border-success/40 bg-success/10' : 'border-danger/50 bg-danger/10',
            )}
          >
            <div className="font-semibold text-ink">{n.name}</div>
            <div
              className={cn('mt-1 font-mono text-[10px]', n.ok ? 'text-success' : 'text-danger')}
            >
              {n.ok ? '● Healthy' : '▲ Degraded'}
            </div>
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

/* 12. RELEASE & ROLLBACK PIPELINE TRACKER */
function ReleaseRollbackPipelineDemo() {
  const [ver, setVer] = useState('v3.4.2')
  const [canaryPct, setCanaryPct] = useState(25)
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold text-ink">
          Active Release: <span className="text-brand">{ver}</span>
        </span>
        <div className="flex gap-1.5">
          <PillBtn size="xs" variant="brand" onClick={() => setCanaryPct(100)}>
            Promote 100%
          </PillBtn>
          <PillBtn
            size="xs"
            variant="danger"
            onClick={() => {
              setVer('v3.4.1')
              setCanaryPct(100)
            }}
          >
            Instant Rollback ↺
          </PillBtn>
        </div>
      </div>
      <MeterBar
        label="Production Canary Traffic"
        value={canaryPct}
        tone={canaryPct === 100 ? 'success' : 'brand'}
      />
    </StageFrame>
  )
}

/* 13. WHITE-LABEL BRANDING & THEME STUDIO */
function WhitelabelBrandingDemo() {
  const logoRef = useRef<HTMLInputElement | null>(null)
  const [brandName, setBrandName] = useState('CodnestX Cloud')
  const [accent, setAccent] = useState('#1280cf')
  const [logoUrl, setLogoUrl] = useState<string | null>(null)

  const onLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => typeof r.result === 'string' && setLogoUrl(r.result)
    r.readAsDataURL(f)
    e.target.value = ''
  }

  return (
    <StageFrame className="space-y-3">
      <input ref={logoRef} type="file" accept="image/*" onChange={onLogo} className="hidden" />
      <div className="flex flex-wrap items-center gap-2">
        <GlassInput
          value={brandName}
          onChange={(e) => setBrandName(e.target.value)}
          className="!h-8 flex-1 text-xs"
        />
        <input
          type="color"
          value={accent}
          onChange={(e) => setAccent(e.target.value)}
          className="h-8 w-10 cursor-pointer rounded border border-line bg-transparent"
        />
        <PillBtn size="xs" variant="secondary" onClick={() => logoRef.current?.click()}>
          Upload Logo
        </PillBtn>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-line/60 bg-surface-raised/60 p-3.5">
        <div className="flex items-center gap-2.5">
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="h-8 w-8 rounded-lg object-cover" />
          ) : (
            <span
              className="grid h-8 w-8 place-items-center rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {brandName.slice(0, 2).toUpperCase()}
            </span>
          )}
          <div>
            <div className="text-xs font-bold text-ink">{brandName}</div>
            <div className="text-[10px] text-content-muted">Live White-Label Portal Header</div>
          </div>
        </div>
        <span
          className="rounded-pill px-3 py-1 text-[11px] font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          Launch
        </span>
      </div>
    </StageFrame>
  )
}

/* 14. EMAIL & NOTIFICATION TEMPLATE STUDIO */
function EmailTemplateStudioDemo() {
  const [body, setBody] = useState('Hi {{name}}, your {{plan}} workspace is ready!')
  const preview = body.replace(/\{\{name\}\}/g, 'Sharva').replace(/\{\{plan\}\}/g, 'Enterprise')
  return (
    <StageFrame className="grid gap-3 sm:grid-cols-2">
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-content-muted">
          Template (supports {'{{name}}'}, {'{{plan}}'})
        </span>
        <textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="input-glass w-full rounded-xl border p-2.5 font-mono text-xs text-ink outline-none"
        />
      </div>
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-brand">Live Rendered Preview</span>
        <div className="rounded-xl border border-brand/30 bg-brand-soft/20 p-3 text-xs text-ink">
          {preview}
        </div>
      </div>
    </StageFrame>
  )
}

/* 15. PLAN & ENTITLEMENTS MATRIX EDITOR */
function PlanEntitlementsMatrixDemo() {
  const [matrix, setMatrix] = useState([
    { feat: 'SAML SSO', free: false, pro: true, ent: true },
    { feat: 'Audit Logs (1yr)', free: false, pro: false, ent: true },
    { feat: 'Custom Domain', free: false, pro: true, ent: true },
  ])
  const toggle = (i: number, tier: 'free' | 'pro' | 'ent') =>
    setMatrix((p) => p.map((r, idx) => (idx === i ? { ...r, [tier]: !r[tier] } : r)))
  return (
    <StageFrame className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-line/60 text-content-muted">
            <th className="py-2">Entitlement</th>
            <th className="py-2 text-center">Free</th>
            <th className="py-2 text-center">Pro</th>
            <th className="py-2 text-center text-brand">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {matrix.map((r, i) => (
            <tr key={r.feat} className="border-b border-line/40 last:border-0">
              <td className="py-2 font-medium text-ink">{r.feat}</td>
              {(['free', 'pro', 'ent'] as const).map((t) => (
                <td key={t} className="py-2 text-center">
                  <button
                    type="button"
                    onClick={() => toggle(i, t)}
                    className={cn(
                      'rounded-pill px-2.5 py-0.5 font-mono text-[10px] font-semibold',
                      r[t] ? 'bg-success/15 text-success' : 'bg-surface-raised text-content-subtle',
                    )}
                  >
                    {r[t] ? '✓ On' : '—'}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </StageFrame>
  )
}

/* 16. I18N TRANSLATION MANAGER */
function I18nTranslationManagerDemo() {
  const [locale, setLocale] = useState<'ES' | 'HI' | 'DE'>('HI')
  const [vals, setVals] = useState({
    ES: 'Guardar cambios',
    HI: 'परिवर्तन सहेजें',
    DE: 'Änderungen speichern',
  })
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-brand">key: common.save_changes</span>
        <div className="flex gap-1">
          {(['ES', 'HI', 'DE'] as const).map((l) => (
            <PillBtn
              key={l}
              size="xs"
              variant={locale === l ? 'brand' : 'secondary'}
              onClick={() => setLocale(l)}
            >
              {l}
            </PillBtn>
          ))}
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <GlassInput value="Save changes" readOnly className="!h-8 text-xs opacity-75" />
        <GlassInput
          value={vals[locale]}
          onChange={(e) => setVals((p) => ({ ...p, [locale]: e.target.value }))}
          className="!h-8 text-xs"
        />
      </div>
    </StageFrame>
  )
}

/* 17. FILE & MEDIA ASSET MANAGER */
function MediaAssetManagerDemo() {
  const upRef = useRef<HTMLInputElement | null>(null)
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [folder, setFolder] = useState<'Brand' | 'Invoices'>('Brand')
  const [store, setStore] = useState<
    Record<'Brand' | 'Invoices', { name: string; size: string }[]>
  >({
    Brand: [
      { name: 'logo-glass.svg', size: '18 KB' },
      { name: 'hero-banner.png', size: '420 KB' },
    ],
    Invoices: [
      { name: 'INV-2026-Q4.pdf', size: '112 KB' },
      { name: 'Tax-Summary.xlsx', size: '86 KB' },
    ],
  })
  const onAdd = (e: ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files
    if (!list) return
    const next = Array.from(list).map((f) => ({
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }))
    setStore((p) => ({ ...p, [folder]: [...next, ...p[folder]] }))
    e.target.value = ''
  }
  const assets = store[folder]
  return (
    <StageFrame className="space-y-3">
      <input ref={upRef} type="file" multiple onChange={onAdd} className="hidden" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['Brand', 'Invoices'] as const).map((f) => (
            <PillBtn
              key={f}
              size="xs"
              variant={folder === f ? 'brand' : 'secondary'}
              onClick={() => setFolder(f)}
            >
              📁 {f}
            </PillBtn>
          ))}
        </div>
        <div className="flex gap-1.5">
          <PillBtn size="xs" variant="brand" onClick={() => upRef.current?.click()}>
            + Upload File
          </PillBtn>
          <PillBtn
            size="xs"
            variant="ghost"
            onClick={() => setView((v) => (v === 'grid' ? 'list' : 'grid'))}
          >
            View: {view}
          </PillBtn>
        </div>
      </div>
      <div className={cn('grid gap-2', view === 'grid' ? 'sm:grid-cols-2' : 'grid-cols-1')}>
        {assets.map((a, idx) => (
          <div
            key={`${a.name}-${idx}`}
            className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/55 px-3 py-2 text-xs"
          >
            <span className="truncate font-medium text-ink">{a.name}</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-content-muted">{a.size}</span>
              <button
                type="button"
                onClick={() =>
                  setStore((p) => ({ ...p, [folder]: p[folder].filter((_, i) => i !== idx) }))
                }
                className="text-content-subtle hover:text-danger"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

/* 18. KEYBOARD SHORTCUTS CHEATSHEET */
function KeyboardShortcutsDemo() {
  const [q, setQ] = useState('')
  const items = [
    { keys: '⌘ K', label: 'Open Command Palette' },
    { keys: 'G D', label: 'Go to Dashboard' },
    { keys: 'G U', label: 'Go to Users & RBAC' },
    { keys: '?', label: 'Toggle Shortcuts Help' },
  ].filter((x) => x.label.toLowerCase().includes(q.toLowerCase()))
  return (
    <StageFrame className="max-w-md space-y-2.5">
      <GlassInput
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Filter keyboard shortcuts..."
        className="!h-8 text-xs"
      />
      <div className="space-y-1.5">
        {items.map((it) => (
          <div
            key={it.keys}
            className="flex items-center justify-between rounded-lg border border-line/55 bg-surface-raised/50 px-3 py-1.5 text-xs"
          >
            <span className="text-ink">{it.label}</span>
            <kbd className="rounded border border-line-strong/70 bg-surface px-2 py-0.5 font-mono text-[10px] font-bold text-brand">
              {it.keys}
            </kbd>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

/* 19. STACKED TOAST & UNDO ACTION QUEUE */
function StackedUndoToastDemo() {
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([
    { id: 1, msg: 'Archived 3 inactive API keys' },
  ])
  const [undone, setUndone] = useState(0)
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <PillBtn
          size="xs"
          variant="brand"
          onClick={() =>
            setToasts((p) =>
              [{ id: Date.now(), msg: `Updated role policy #${p.length + 1}` }, ...p].slice(0, 3),
            )
          }
        >
          + Trigger Action Toast
        </PillBtn>
        <span className="font-mono text-xs text-content-muted">Undone: {undone}</span>
      </div>
      <div className="space-y-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="flex items-center justify-between gap-2 rounded-xl border border-brand/35 bg-surface px-3.5 py-2 text-xs shadow-card"
            >
              <span className="text-ink">{t.msg}</span>
              <div className="flex gap-1.5">
                <PillBtn
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setUndone((u) => u + 1)
                    setToasts((p) => p.filter((x) => x.id !== t.id))
                  }}
                >
                  Undo
                </PillBtn>
                <button
                  type="button"
                  onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
                  className="text-content-subtle hover:text-ink"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </StageFrame>
  )
}

/* 20. WORKSPACE SETUP CHECKLIST BANNER */
function WorkspaceSetupChecklistDemo() {
  const [tasks, setTasks] = useState([
    { name: 'Connect SAML SSO', done: true },
    { name: 'Invite Admin Team', done: true },
    { name: 'Configure Billing & Seats', done: false },
    { name: 'Enable Webhook Alerts', done: false },
  ])
  const pct = Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
  return (
    <StageFrame className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <MeterBar
            label="Admin Workspace Setup"
            value={pct}
            tone={pct === 100 ? 'success' : 'brand'}
          />
        </div>
        <MiniStat
          label="Completed"
          value={`${tasks.filter((t) => t.done).length} / ${tasks.length}`}
          tone="brand"
        />
      </div>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {tasks.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() =>
              setTasks((p) => p.map((x, idx) => (idx === i ? { ...x, done: !x.done } : x)))
            }
            className="rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-left text-xs text-ink"
          >
            <span className="mr-2 text-brand">{t.done ? '☑' : '☐'}</span>
            {t.name}
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

export const flagshipAdmin20PreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'auth-flow-screens': [AuthFlowScreensDemo, AuthFlowScreensDemo],
  'oauth-integrations-hub': [OAuthIntegrationsDemo, OAuthIntegrationsDemo],
  'ssl-certificate-vault': [SslCertVaultDemo, SslCertVaultDemo],
  'threat-login-monitor': [ThreatLoginMonitorDemo, ThreatLoginMonitorDemo],
  'csv-bulk-import-wizard': [CsvBulkImportDemo, CsvBulkImportDemo],
  'json-config-diff-viewer': [JsonDiffViewerDemo, JsonDiffViewerDemo],
  'sql-query-console': [SqlQueryConsoleDemo, SqlQueryConsoleDemo],
  'master-detail-workspace': [MasterDetailWorkspaceDemo, MasterDetailWorkspaceDemo],
  'api-trace-waterfall': [ApiTraceWaterfallDemo, ApiTraceWaterfallDemo],
  'alert-escalation-builder': [AlertEscalationBuilderDemo, AlertEscalationBuilderDemo],
  'service-topology-map': [ServiceTopologyMapDemo, ServiceTopologyMapDemo],
  'release-rollback-pipeline': [ReleaseRollbackPipelineDemo, ReleaseRollbackPipelineDemo],
  'whitelabel-branding-studio': [WhitelabelBrandingDemo, WhitelabelBrandingDemo],
  'email-template-studio': [EmailTemplateStudioDemo, EmailTemplateStudioDemo],
  'plan-entitlements-matrix': [PlanEntitlementsMatrixDemo, PlanEntitlementsMatrixDemo],
  'i18n-translation-manager': [I18nTranslationManagerDemo, I18nTranslationManagerDemo],
  'media-asset-file-manager': [MediaAssetManagerDemo, MediaAssetManagerDemo],
  'keyboard-shortcuts-modal': [KeyboardShortcutsDemo, KeyboardShortcutsDemo],
  'stacked-undo-toast-queue': [StackedUndoToastDemo, StackedUndoToastDemo],
  'workspace-setup-checklist': [WorkspaceSetupChecklistDemo, WorkspaceSetupChecklistDemo],
}
