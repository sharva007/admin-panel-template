import { useEffect, useState, type ComponentType } from 'react'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'
import { cn } from '@/lib/cn'

function SsoSamlConfigDemo() {
  const [proto, setProto] = useState<'SAML 2.0' | 'OIDC'>('SAML 2.0')
  const [entityId, setEntityId] = useState('https://idp.codnestx.io/sso/metadata')
  const [enforced, setEnforced] = useState(true)
  const [tested, setTested] = useState<'idle' | 'ok'>('idle')
  return (
    <StageFrame className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['SAML 2.0', 'OIDC'] as const).map((p) => (
            <PillBtn
              key={p}
              size="xs"
              variant={proto === p ? 'brand' : 'secondary'}
              onClick={() => setProto(p)}
            >
              {p}
            </PillBtn>
          ))}
        </div>
        <StatusPill tone={tested === 'ok' ? 'success' : 'brand'} dot>
          {tested === 'ok' ? 'Handshake Verified' : enforced ? 'SSO Enforced' : 'Optional'}
        </StatusPill>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <GlassInput
          value={entityId}
          onChange={(e) => setEntityId(e.target.value)}
          placeholder="IdP Entity ID"
          className="font-mono text-xs"
        />
        <GlassInput
          defaultValue="https://app.codnestx.io/auth/callback"
          readOnly
          className="font-mono text-xs opacity-80"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PillBtn
          size="xs"
          variant={enforced ? 'primary' : 'secondary'}
          onClick={() => setEnforced((v) => !v)}
        >
          {enforced ? 'Enforce SSO: ON' : 'Enforce SSO: OFF'}
        </PillBtn>
        <PillBtn size="xs" variant="brand" onClick={() => setTested('ok')}>
          Test Connection →
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function MfaEnforcementDemo() {
  const [methods, setMethods] = useState({ totp: true, passkey: true, sms: false })
  const [grace, setGrace] = useState(7)
  const activeCount = Object.values(methods).filter(Boolean).length
  return (
    <StageFrame className="space-y-3.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">Organization MFA Policy</span>
        <StatusPill tone={activeCount > 0 ? 'success' : 'danger'}>
          {activeCount} Methods Enabled
        </StatusPill>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {(
          [
            ['totp', 'Authenticator TOTP'],
            ['passkey', 'WebAuthn Passkeys'],
            ['sms', 'SMS Fallback'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setMethods((m) => ({ ...m, [k]: !m[k] }))}
            className={cn(
              'rounded-lg border p-3 text-left text-xs transition-all',
              methods[k]
                ? 'border-brand/50 bg-brand-soft/35 text-ink'
                : 'border-line/60 text-content-muted',
            )}
          >
            <div className="font-semibold">{label}</div>
            <div className="mt-1 text-[10px]">{methods[k] ? '● Enabled' : '○ Disabled'}</div>
          </button>
        ))}
      </div>
      <label className="flex items-center justify-between gap-3 text-xs text-content-muted">
        <span>
          Enrollment grace period: <strong className="font-mono text-ink">{grace} days</strong>
        </span>
        <input
          type="range"
          min={1}
          max={30}
          value={grace}
          onChange={(e) => setGrace(Number(e.target.value))}
          className="w-36 accent-brand"
        />
      </label>
    </StageFrame>
  )
}

function RoleHierarchyDemo() {
  const [roles, setRoles] = useState([
    { name: 'Super Admin', parent: 'Root', perms: 48 },
    { name: 'Finance Admin', parent: 'Super Admin', perms: 26 },
    { name: 'Regional Ops', parent: 'Finance Admin', perms: 14 },
  ])
  const [newRole, setNewRole] = useState('')
  const add = () => {
    if (!newRole.trim()) return
    setRoles((r) => [
      ...r,
      { name: newRole.trim(), parent: r[r.length - 1]?.name ?? 'Root', perms: 10 },
    ])
    setNewRole('')
  }
  return (
    <StageFrame className="space-y-3">
      <div className="space-y-1.5">
        {roles.map((r, i) => (
          <div
            key={r.name}
            style={{ marginLeft: `${i * 14}px` }}
            className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/55 px-3 py-2 text-xs"
          >
            <span>
              <strong className="text-ink">{r.name}</strong>{' '}
              <span className="text-content-subtle">← {r.parent}</span>
            </span>
            <StatusPill tone="brand">{r.perms} perms</StatusPill>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <GlassInput
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="New child role name..."
          className="!h-8 text-xs"
        />
        <PillBtn size="xs" variant="brand" onClick={add}>
          + Add Role
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function BillingSubscriptionDemo() {
  const [annual, setAnnual] = useState(true)
  const [seats, setSeats] = useState(35)
  const rate = annual ? 29 : 39
  return (
    <StageFrame className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">Enterprise Workspace Plan</h4>
          <p className="text-xs text-content-muted">
            ${rate}/seat/mo · {annual ? 'Billed annually (Save 25%)' : 'Billed monthly'}
          </p>
        </div>
        <div className="flex gap-1.5">
          <PillBtn
            size="xs"
            variant={!annual ? 'brand' : 'secondary'}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </PillBtn>
          <PillBtn
            size="xs"
            variant={annual ? 'brand' : 'secondary'}
            onClick={() => setAnnual(true)}
          >
            Annual -25%
          </PillBtn>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <input
          type="range"
          min={5}
          max={250}
          step={5}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="flex-1 accent-brand"
        />
        <span className="font-mono text-sm font-bold text-ink">{seats} seats</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <MiniStat
          label="Monthly Equivalent"
          value={`$${(seats * rate).toLocaleString()}`}
          tone="brand"
        />
        <MiniStat
          label="Annual Total"
          value={`$${(seats * rate * 12).toLocaleString()}`}
          tone="success"
        />
      </div>
    </StageFrame>
  )
}

function ComplianceChecklistDemo() {
  const [items, setItems] = useState([
    { id: 1, framework: 'SOC2', title: 'Encryption at rest (AES-256)', done: true },
    { id: 2, framework: 'ISO 27001', title: 'Quarterly access recertification', done: true },
    { id: 3, framework: 'GDPR', title: 'Automated PII retention purge', done: false },
    { id: 4, framework: 'SOC2', title: 'Immutable audit log export', done: true },
  ])
  const pct = Math.round((items.filter((i) => i.done).length / items.length) * 100)
  return (
    <StageFrame className="space-y-3">
      <MeterBar
        label="Audit Readiness Score"
        value={pct}
        tone={pct === 100 ? 'success' : 'brand'}
      />
      <div className="space-y-1.5">
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() =>
              setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, done: !x.done } : x)))
            }
            className="flex w-full items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-left text-xs hover:border-brand/45"
          >
            <span className={cn(it.done ? 'text-ink' : 'text-content-muted')}>
              <span className="mr-2 font-mono text-brand">{it.done ? '☑' : '☐'}</span>
              {it.title}
            </span>
            <StatusPill tone={it.done ? 'success' : 'warning'}>{it.framework}</StatusPill>
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

function DataRetentionDemo() {
  const [policies, setPolicies] = useState([
    { name: 'Audit Logs', days: 365 },
    { name: 'User Sessions', days: 30 },
    { name: 'DB Snapshots', days: 90 },
  ])
  return (
    <StageFrame className="space-y-3">
      {policies.map((p, idx) => (
        <div key={p.name} className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-ink">{p.name}</span>
            <span className="font-mono font-semibold text-brand">{p.days} days</span>
          </div>
          <input
            type="range"
            min={7}
            max={730}
            value={p.days}
            onChange={(e) =>
              setPolicies((prev) =>
                prev.map((x, i) => (i === idx ? { ...x, days: Number(e.target.value) } : x)),
              )
            }
            className="w-full accent-brand"
          />
        </div>
      ))}
    </StageFrame>
  )
}

function RateLimitControllerDemo() {
  const [rpm, setRpm] = useState(1200)
  const [burst, setBurst] = useState(250)
  return (
    <StageFrame className="space-y-3.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">API Gateway Rate Limiter</span>
        <StatusPill tone={rpm > 3000 ? 'warning' : 'success'}>{rpm} req/min</StatusPill>
      </div>
      <div className="space-y-2.5 text-xs">
        <label className="block space-y-1">
          <div className="flex justify-between text-content-muted">
            <span>Sustained Rate</span>
            <span className="font-mono text-ink">{rpm} rpm</span>
          </div>
          <input
            type="range"
            min={100}
            max={5000}
            step={100}
            value={rpm}
            onChange={(e) => setRpm(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-content-muted">
            <span>Burst Window</span>
            <span className="font-mono text-ink">{burst} req</span>
          </div>
          <input
            type="range"
            min={20}
            max={1000}
            step={10}
            value={burst}
            onChange={(e) => setBurst(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
      </div>
    </StageFrame>
  )
}

function BackgroundJobQueueDemo() {
  const [paused, setPaused] = useState(false)
  const [jobs, setJobs] = useState([
    { id: 'job-91', name: 'ERP Inventory Sync', status: 'Running' },
    { id: 'job-92', name: 'Invoice PDF Batch', status: 'Failed' },
    { id: 'job-93', name: 'CRM Lead Scoring', status: 'Completed' },
  ])
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <StatusPill tone={paused ? 'warning' : 'success'} dot>
          {paused ? 'Workers Paused' : 'Workers Active'}
        </StatusPill>
        <div className="flex gap-1.5">
          <PillBtn size="xs" variant="secondary" onClick={() => setPaused((p) => !p)}>
            {paused ? 'Resume' : 'Pause'}
          </PillBtn>
          <PillBtn
            size="xs"
            variant="brand"
            onClick={() =>
              setJobs((prev) =>
                prev.map((j) => (j.status === 'Failed' ? { ...j, status: 'Running' } : j)),
              )
            }
          >
            Retry Failed
          </PillBtn>
        </div>
      </div>
      <div className="space-y-1.5">
        {jobs.map((j) => (
          <div
            key={j.id}
            className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
          >
            <span>
              <span className="font-mono text-brand">{j.id}</span> ·{' '}
              <span className="text-ink">{j.name}</span>
            </span>
            <StatusPill
              tone={
                j.status === 'Completed' ? 'success' : j.status === 'Failed' ? 'danger' : 'brand'
              }
            >
              {j.status}
            </StatusPill>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

function MaintenanceModeDemo() {
  const [active, setActive] = useState(false)
  const [msg, setMsg] = useState('Scheduled database upgrade in progress. Back in 15 mins.')
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-ink">Global Maintenance Mode</h4>
          <p className="text-xs text-content-muted">
            Displays maintenance banner and blocks non-admin writes
          </p>
        </div>
        <PillBtn
          size="sm"
          variant={active ? 'danger' : 'secondary'}
          onClick={() => setActive((v) => !v)}
        >
          {active ? 'Maintenance ON' : 'Enable Mode'}
        </PillBtn>
      </div>
      <GlassInput value={msg} onChange={(e) => setMsg(e.target.value)} className="text-xs" />
      {active && (
        <div className="rounded-lg border border-warning/40 bg-warning/15 px-3 py-2 text-xs font-medium text-warning">
          ⚠ Live Banner Preview: {msg}
        </div>
      )}
    </StageFrame>
  )
}

function BackupSnapshotDemo() {
  const [snaps, setSnaps] = useState([
    { id: 'snap-2026-12-04', size: '4.2 GB', status: 'Verified' },
    { id: 'snap-2026-12-03', size: '4.1 GB', status: 'Verified' },
  ])
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">Encrypted Database Snapshots</span>
        <PillBtn
          size="xs"
          variant="brand"
          onClick={() =>
            setSnaps((s) => [
              { id: `snap-manual-${s.length + 1}`, size: '4.3 GB', status: 'Just Created' },
              ...s,
            ])
          }
        >
          + Create Snapshot
        </PillBtn>
      </div>
      <div className="space-y-1.5">
        {snaps.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
          >
            <span className="font-mono text-ink">
              {s.id} <span className="text-content-muted">({s.size})</span>
            </span>
            <StatusPill tone="success">{s.status}</StatusPill>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

function IncidentConsoleDemo() {
  const [incidents, setIncidents] = useState([
    { id: 'INC-402', title: 'EU-West Webhook Latency Spike', sev: 'P2', status: 'Investigating' },
    { id: 'INC-401', title: 'Redis Cache Failover', sev: 'P1', status: 'Resolved' },
  ])
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">Active Incident Console</span>
        <PillBtn
          size="xs"
          variant="danger"
          onClick={() =>
            setIncidents((p) => [
              {
                id: `INC-${403 + p.length}`,
                title: 'API 502 Gateway Alert',
                sev: 'P1',
                status: 'Open',
              },
              ...p,
            ])
          }
        >
          + Declare Incident
        </PillBtn>
      </div>
      {incidents.map((inc) => (
        <div
          key={inc.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="font-mono text-danger">{inc.sev}</strong> {inc.id} —{' '}
            <span className="text-ink">{inc.title}</span>
          </span>
          <PillBtn
            size="xs"
            variant={inc.status === 'Resolved' ? 'success' : 'secondary'}
            onClick={() =>
              setIncidents((prev) =>
                prev.map((x) =>
                  x.id === inc.id
                    ? { ...x, status: x.status === 'Resolved' ? 'Investigating' : 'Resolved' }
                    : x,
                ),
              )
            }
          >
            {inc.status}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

function SlaPolicyMatrixDemo() {
  const [tiers, setTiers] = useState([
    { sev: 'P1 Critical', firstResp: 15, resolve: 240 },
    { sev: 'P2 High', firstResp: 60, resolve: 480 },
    { sev: 'P3 Normal', firstResp: 240, resolve: 1440 },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {tiers.map((t, i) => (
        <div
          key={t.sev}
          className="grid grid-cols-3 items-center gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span className="font-semibold text-ink">{t.sev}</span>
          <label className="flex items-center gap-1 text-content-muted">
            Resp:
            <input
              type="number"
              value={t.firstResp}
              onChange={(e) =>
                setTiers((p) =>
                  p.map((x, idx) => (idx === i ? { ...x, firstResp: Number(e.target.value) } : x)),
                )
              }
              className="input-glass h-7 w-16 rounded border px-2 font-mono text-xs text-ink"
            />
            m
          </label>
          <span className="text-right font-mono text-brand">Target {t.resolve / 60}h</span>
        </div>
      ))}
    </StageFrame>
  )
}

function ScimDirectoryDemo() {
  const [provider, setProvider] = useState<'Okta' | 'Microsoft Entra' | 'Google Workspace'>('Okta')
  const [syncedUsers, setSyncedUsers] = useState(418)
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['Okta', 'Microsoft Entra', 'Google Workspace'] as const).map((p) => (
            <PillBtn
              key={p}
              size="xs"
              variant={provider === p ? 'brand' : 'secondary'}
              onClick={() => setProvider(p)}
            >
              {p}
            </PillBtn>
          ))}
        </div>
        <PillBtn size="xs" variant="success" onClick={() => setSyncedUsers((u) => u + 3)}>
          Sync Now ↻
        </PillBtn>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <MiniStat label="Provisioned Users" value={String(syncedUsers)} tone="brand" />
        <MiniStat label="Mapped Groups" value="24" delta="Healthy" tone="success" />
      </div>
    </StageFrame>
  )
}

function LogStreamTailDemo() {
  const [level, setLevel] = useState<'ALL' | 'INFO' | 'WARN' | 'ERROR'>('ALL')
  const [live, setLive] = useState(false)
  const [logs, setLogs] = useState([
    { ts: '12:41:02', lvl: 'INFO', msg: 'POST /api/v3/orders 201 (18ms)' },
    { ts: '12:41:05', lvl: 'WARN', msg: 'Webhook retry #2 queued for tenant_19' },
    { ts: '12:41:09', lvl: 'ERROR', msg: 'SMTP timeout on relay-eu-02' },
  ])
  useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => {
      setLogs((prev) => [
        {
          ts: new Date().toTimeString().slice(0, 8),
          lvl: 'INFO',
          msg: `GET /api/v3/health 200 (${10 + Math.floor(Math.random() * 14)}ms)`,
        },
        ...prev.slice(0, 5),
      ])
    }, 1200)
    return () => window.clearInterval(id)
  }, [live])
  const visible = level === 'ALL' ? logs : logs.filter((l) => l.lvl === level)
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1">
          {(['ALL', 'INFO', 'WARN', 'ERROR'] as const).map((l) => (
            <PillBtn
              key={l}
              size="xs"
              variant={level === l ? 'brand' : 'secondary'}
              onClick={() => setLevel(l)}
            >
              {l}
            </PillBtn>
          ))}
        </div>
        <PillBtn size="xs" variant={live ? 'success' : 'ghost'} onClick={() => setLive((v) => !v)}>
          {live ? '● Streaming' : 'Start Tail'}
        </PillBtn>
      </div>
      <div className="rounded-xl border border-[#1e2f5e] bg-[#070d20] p-3 font-mono text-[11px] space-y-1">
        {visible.map((l, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-slate-500">{l.ts}</span>
            <span
              className={
                l.lvl === 'ERROR'
                  ? 'text-rose-400'
                  : l.lvl === 'WARN'
                    ? 'text-amber-400'
                    : 'text-sky-400'
              }
            >
              [{l.lvl}]
            </span>
            <span className="text-slate-200">{l.msg}</span>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

function SmtpTesterDemo() {
  const [host, setHost] = useState('smtp.postmarkapp.com')
  const [sent, setSent] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <GlassInput
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="SMTP Host"
          className="font-mono text-xs"
        />
        <GlassInput defaultValue="587 (STARTTLS)" readOnly className="font-mono text-xs" />
      </div>
      <div className="flex items-center justify-between">
        <StatusPill tone={sent ? 'success' : 'neutral'}>
          {sent ? '250 OK — Test Email Delivered' : 'Ready to Test'}
        </StatusPill>
        <PillBtn size="xs" variant="brand" onClick={() => setSent(true)}>
          Send Test Email
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function LicenseSeatManagerDemo() {
  const [depts, setDepts] = useState([
    { name: 'Engineering', used: 42, cap: 50 },
    { name: 'Sales & CRM', used: 28, cap: 30 },
    { name: 'Finance ERP', used: 14, cap: 20 },
  ])
  return (
    <StageFrame className="space-y-3">
      {depts.map((d, i) => (
        <div key={d.name} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-ink">
              {d.name} ({d.used}/{d.cap})
            </span>
            <div className="flex gap-1">
              <PillBtn
                size="xs"
                variant="secondary"
                onClick={() =>
                  setDepts((p) =>
                    p.map((x, idx) => (idx === i ? { ...x, used: Math.max(0, x.used - 1) } : x)),
                  )
                }
              >
                −1
              </PillBtn>
              <PillBtn
                size="xs"
                variant="brand"
                onClick={() =>
                  setDepts((p) =>
                    p.map((x, idx) =>
                      idx === i ? { ...x, used: Math.min(x.cap, x.used + 1) } : x,
                    ),
                  )
                }
              >
                +1
              </PillBtn>
            </div>
          </div>
          <MeterBar
            value={Math.round((d.used / d.cap) * 100)}
            tone={d.used / d.cap > 0.9 ? 'warning' : 'brand'}
          />
        </div>
      ))}
    </StageFrame>
  )
}

function WebhookSecretRotatorDemo() {
  const [secret, setSecret] = useState('whsec_91f0a8e2c44d7b1109a3')
  const [dualKey, setDualKey] = useState(true)
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <code className="rounded-lg border border-line/60 bg-surface-raised/60 px-3 py-1.5 font-mono text-xs text-ink">
          {secret}
        </code>
        <PillBtn
          size="xs"
          variant="brand"
          onClick={() => setSecret(`whsec_${Math.random().toString(16).slice(2, 18)}`)}
        >
          Rotate Secret ↻
        </PillBtn>
      </div>
      <PillBtn
        size="xs"
        variant={dualKey ? 'success' : 'secondary'}
        onClick={() => setDualKey((v) => !v)}
      >
        {dualKey ? '24h Dual-Key Grace Window: ON' : 'Immediate Cutover'}
      </PillBtn>
    </StageFrame>
  )
}

function AdminImpersonationDemo() {
  const [target, setTarget] = useState<string | null>('priya@acme-corp.com')
  return (
    <StageFrame className="space-y-3">
      {target ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-warning/45 bg-warning/15 px-4 py-2.5 text-xs">
          <span className="font-semibold text-warning">👁 Viewing as {target} (Audit Logged)</span>
          <PillBtn size="xs" variant="danger" onClick={() => setTarget(null)}>
            Exit Session
          </PillBtn>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-content-muted">Not impersonating any user.</span>
          <PillBtn size="xs" variant="brand" onClick={() => setTarget('priya@acme-corp.com')}>
            Impersonate User
          </PillBtn>
        </div>
      )}
    </StageFrame>
  )
}

function CustomDomainVerifierDemo() {
  const [domain, setDomain] = useState('portal.codnestx.io')
  const [verified, setVerified] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-2">
        <GlassInput
          value={domain}
          onChange={(e) => {
            setDomain(e.target.value)
            setVerified(false)
          }}
          className="font-mono text-xs"
        />
        <PillBtn size="sm" variant="brand" onClick={() => setVerified(true)}>
          Verify DNS
        </PillBtn>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 font-mono text-[11px]">
        <span className="text-content-muted">CNAME → edge.codnestx.io</span>
        <StatusPill tone={verified ? 'success' : 'warning'}>
          {verified ? 'SSL Active ✓' : 'Pending DNS'}
        </StatusPill>
      </div>
    </StageFrame>
  )
}

function GdprExportHubDemo() {
  const [exported, setExported] = useState(false)
  const downloadGdpr = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          { subject: 'user@company.com', exportedAt: new Date().toISOString(), records: 142 },
          null,
          2,
        ),
      ],
      { type: 'application/json' },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'gdpr-subject-export.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setExported(true)
  }
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h4 className="text-sm font-semibold text-ink">GDPR Subject Data Portability</h4>
        <p className="text-xs text-content-muted">
          Download full machine-readable JSON archive for compliance requests
        </p>
      </div>
      <PillBtn size="sm" variant="brand" onClick={downloadGdpr}>
        {exported ? 'Archive Downloaded ✓' : '↓ Export JSON'}
      </PillBtn>
    </StageFrame>
  )
}

export const adminSuitePreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'sso-saml-config': [SsoSamlConfigDemo, SsoSamlConfigDemo],
  'mfa-enforcement-panel': [MfaEnforcementDemo, MfaEnforcementDemo],
  'role-hierarchy-builder': [RoleHierarchyDemo, RoleHierarchyDemo],
  'billing-subscription-panel': [BillingSubscriptionDemo, BillingSubscriptionDemo],
  'compliance-checklist': [ComplianceChecklistDemo, ComplianceChecklistDemo],
  'data-retention-policy': [DataRetentionDemo, DataRetentionDemo],
  'rate-limit-controller': [RateLimitControllerDemo, RateLimitControllerDemo],
  'background-job-queue': [BackgroundJobQueueDemo, BackgroundJobQueueDemo],
  'maintenance-mode-switch': [MaintenanceModeDemo, MaintenanceModeDemo],
  'backup-snapshot-manager': [BackupSnapshotDemo, BackupSnapshotDemo],
  'incident-response-console': [IncidentConsoleDemo, IncidentConsoleDemo],
  'sla-policy-matrix': [SlaPolicyMatrixDemo, SlaPolicyMatrixDemo],
  'scim-directory-sync': [ScimDirectoryDemo, ScimDirectoryDemo],
  'log-stream-tail': [LogStreamTailDemo, LogStreamTailDemo],
  'email-smtp-tester': [SmtpTesterDemo, SmtpTesterDemo],
  'license-seat-manager': [LicenseSeatManagerDemo, LicenseSeatManagerDemo],
  'webhook-secret-rotator': [WebhookSecretRotatorDemo, WebhookSecretRotatorDemo],
  'admin-impersonation-bar': [AdminImpersonationDemo, AdminImpersonationDemo],
  'custom-domain-verifier': [CustomDomainVerifierDemo, CustomDomainVerifierDemo],
  'data-export-gdpr-hub': [GdprExportHubDemo, GdprExportHubDemo],
}
