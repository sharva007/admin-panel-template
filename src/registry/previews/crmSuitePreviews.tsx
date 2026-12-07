import { useState, type ComponentType } from 'react'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'
import { cn } from '@/lib/cn'

function LeadCaptureBuilderDemo() {
  const [fields, setFields] = useState({ company: true, phone: true, budget: false, source: true })
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => (
          <PillBtn
            key={k}
            size="xs"
            variant={fields[k] ? 'brand' : 'secondary'}
            onClick={() => setFields((f) => ({ ...f, [k]: !f[k] }))}
          >
            {fields[k] ? '✓' : '+'} {k}
          </PillBtn>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <GlassInput placeholder="Full Name *" className="!h-8 text-xs" />
        <GlassInput placeholder="Work Email *" className="!h-8 text-xs" />
        {fields.company && <GlassInput placeholder="Company Name" className="!h-8 text-xs" />}
        {fields.phone && <GlassInput placeholder="Phone Number" className="!h-8 text-xs" />}
        {fields.budget && (
          <GlassInput placeholder="Estimated Budget ($)" className="!h-8 text-xs" />
        )}
        {fields.source && <GlassInput placeholder="Lead Source" className="!h-8 text-xs" />}
      </div>
    </StageFrame>
  )
}

function LeadRoutingRulesDemo() {
  const [mode, setMode] = useState<'Round Robin' | 'Territory' | 'Weighted'>('Round Robin')
  const [assigned, setAssigned] = useState('Aarav M. (West)')
  const reps = ['Aarav M. (West)', 'Priya S. (APAC)', 'Rohan K. (EMEA)']
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['Round Robin', 'Territory', 'Weighted'] as const).map((m) => (
            <PillBtn
              key={m}
              size="xs"
              variant={mode === m ? 'brand' : 'secondary'}
              onClick={() => setMode(m)}
            >
              {m}
            </PillBtn>
          ))}
        </div>
        <PillBtn
          size="xs"
          variant="success"
          onClick={() => setAssigned(reps[(reps.indexOf(assigned) + 1) % reps.length])}
        >
          Test Next Lead →
        </PillBtn>
      </div>
      <div className="rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs text-ink">
        Next inbound lead routes via <strong className="text-brand">{mode}</strong> to{' '}
        <strong>{assigned}</strong>
      </div>
    </StageFrame>
  )
}

function SalesQuotaTrackerDemo() {
  const [reps, setReps] = useState([
    { name: 'Aarav Patel', closed: 142, quota: 160 },
    { name: 'Maya Shah', closed: 118, quota: 120 },
    { name: 'Rohan Desai', closed: 84, quota: 120 },
  ])
  return (
    <StageFrame className="space-y-3">
      {reps.map((r, i) => {
        const pct = Math.min(130, Math.round((r.closed / r.quota) * 100))
        return (
          <div key={r.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-ink">
                {r.name} (${r.closed}k / ${r.quota}k)
              </span>
              <PillBtn
                size="xs"
                variant="brand"
                onClick={() =>
                  setReps((p) =>
                    p.map((x, idx) => (idx === i ? { ...x, closed: x.closed + 15 } : x)),
                  )
                }
              >
                +$15k Deal
              </PillBtn>
            </div>
            <MeterBar
              value={Math.min(100, pct)}
              sublabel={`${pct}%`}
              tone={pct >= 100 ? 'success' : 'brand'}
            />
          </div>
        )
      })}
    </StageFrame>
  )
}

function CommissionCalculatorDemo() {
  const [deal, setDeal] = useState(65000)
  const [rate, setRate] = useState(10)
  const accel = deal >= 100000 ? 1.25 : 1
  const payout = Math.round(deal * (rate / 100) * accel)
  return (
    <StageFrame className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between text-content-muted">
            <span>Deal Value</span>
            <span className="font-mono text-ink">${deal.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={10000}
            max={200000}
            step={5000}
            value={deal}
            onChange={(e) => setDeal(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between text-content-muted">
            <span>Base Rate</span>
            <span className="font-mono text-ink">{rate}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={20}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-brand/30 bg-brand-soft/30 px-4 py-2.5 text-xs">
        <span className="text-ink">
          Rep Commission{' '}
          {accel > 1 && <strong className="text-success">(1.25x Accelerator!)</strong>}
        </span>
        <span className="font-mono text-base font-bold text-brand">${payout.toLocaleString()}</span>
      </div>
    </StageFrame>
  )
}

function ContractRedlineDemo() {
  const [clauses, setClauses] = useState([
    { id: 1, sec: '§4.2 Liability Cap', status: 'Pending' },
    { id: 2, sec: '§7.1 Net-45 Payment Terms', status: 'Accepted' },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {clauses.map((c) => (
        <div
          key={c.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span className="font-medium text-ink">{c.sec}</span>
          <div className="flex items-center gap-1.5">
            <StatusPill
              tone={
                c.status === 'Accepted' ? 'success' : c.status === 'Rejected' ? 'danger' : 'warning'
              }
            >
              {c.status}
            </StatusPill>
            <PillBtn
              size="xs"
              variant="success"
              onClick={() =>
                setClauses((p) => p.map((x) => (x.id === c.id ? { ...x, status: 'Accepted' } : x)))
              }
            >
              Accept
            </PillBtn>
            <PillBtn
              size="xs"
              variant="danger"
              onClick={() =>
                setClauses((p) => p.map((x) => (x.id === c.id ? { ...x, status: 'Rejected' } : x)))
              }
            >
              Reject
            </PillBtn>
          </div>
        </div>
      ))}
    </StageFrame>
  )
}

function ProposalBuilderDemo() {
  const [items, setItems] = useState([
    { name: 'Core CRM Deployment', price: 18000, on: true },
    { name: 'ERP Data Migration', price: 9500, on: true },
    { name: 'Dedicated TAM Support', price: 6000, on: false },
  ])
  const total = items.filter((i) => i.on).reduce((a, b) => a + b.price, 0)
  return (
    <StageFrame className="space-y-3">
      {items.map((it, i) => (
        <button
          key={it.name}
          type="button"
          onClick={() => setItems((p) => p.map((x, idx) => (idx === i ? { ...x, on: !x.on } : x)))}
          className={cn(
            'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs',
            it.on
              ? 'border-brand/50 bg-brand-soft/30 text-ink'
              : 'border-line/50 text-content-muted',
          )}
        >
          <span>
            {it.on ? '☑' : '☐'} {it.name}
          </span>
          <span className="font-mono font-semibold">${it.price.toLocaleString()}</span>
        </button>
      ))}
      <div className="flex items-center justify-between border-t border-line/50 pt-2 text-xs">
        <span className="text-content-muted">Proposal Total</span>
        <span className="font-mono text-base font-bold text-brand">${total.toLocaleString()}</span>
      </div>
    </StageFrame>
  )
}

function MeetingSchedulerEmbedDemo() {
  const [slot, setSlot] = useState('10:30 AM')
  const [booked, setBooked] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">Book Enterprise Discovery (30m)</span>
        {booked && (
          <StatusPill tone="success" dot>
            Confirmed for {slot}
          </StatusPill>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {['09:30 AM', '10:30 AM', '02:00 PM', '04:15 PM'].map((t) => (
          <PillBtn
            key={t}
            size="xs"
            variant={slot === t ? 'brand' : 'secondary'}
            onClick={() => {
              setSlot(t)
              setBooked(false)
            }}
          >
            {t}
          </PillBtn>
        ))}
      </div>
      <PillBtn size="xs" variant="brand" onClick={() => setBooked(true)}>
        Confirm Booking →
      </PillBtn>
    </StageFrame>
  )
}

function NpsSurveyDemo() {
  const [score, setScore] = useState(9)
  const label = score >= 9 ? 'Promoter' : score >= 7 ? 'Passive' : 'Detractor'
  const tone = score >= 9 ? 'success' : score >= 7 ? 'warning' : 'danger'
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">How likely are you to recommend us?</span>
        <StatusPill tone={tone}>
          {score}/10 · {label}
        </StatusPill>
      </div>
      <div className="grid grid-cols-11 gap-1">
        {Array.from({ length: 11 }, (_, n) => (
          <button
            key={n}
            type="button"
            onClick={() => setScore(n)}
            className={cn(
              'h-8 rounded-md font-mono text-xs font-semibold transition-all',
              score === n
                ? 'bg-brand text-white shadow-glow'
                : 'border border-line/60 bg-surface-raised/60 text-ink hover:border-brand/50',
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

function OnboardingChecklistDemo() {
  const [steps, setSteps] = useState([
    { label: 'Workspace & SSO Setup', done: true },
    { label: 'Import CRM Contacts CSV', done: true },
    { label: 'Connect ERP Webhooks', done: false },
    { label: 'Team Training Session', done: false },
  ])
  const pct = Math.round((steps.filter((s) => s.done).length / steps.length) * 100)
  return (
    <StageFrame className="space-y-3">
      <MeterBar label="Customer Onboarding" value={pct} tone={pct === 100 ? 'success' : 'brand'} />
      <div className="space-y-1.5">
        {steps.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() =>
              setSteps((p) => p.map((x, idx) => (idx === i ? { ...x, done: !x.done } : x)))
            }
            className="flex w-full items-center gap-2 rounded-lg border border-line/50 bg-surface-raised/50 px-3 py-1.5 text-xs text-ink"
          >
            <span className="text-brand">{s.done ? '✓' : '○'}</span>
            <span className={s.done ? 'line-through opacity-65' : ''}>{s.label}</span>
          </button>
        ))}
      </div>
    </StageFrame>
  )
}

function ChurnRiskAlertDemo() {
  const [accounts, setAccounts] = useState([
    { name: 'Cedar & Pine', drop: '-38% usage', saved: false },
    { name: 'Northwind Retail', drop: '3 open P1 tickets', saved: false },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {accounts.map((a, i) => (
        <div
          key={a.name}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-danger/30 bg-danger/5 px-3 py-2 text-xs"
        >
          <span>
            <strong className="text-ink">{a.name}</strong> ·{' '}
            <span className="text-danger">{a.drop}</span>
          </span>
          <PillBtn
            size="xs"
            variant={a.saved ? 'success' : 'brand'}
            onClick={() =>
              setAccounts((p) => p.map((x, idx) => (idx === i ? { ...x, saved: true } : x)))
            }
          >
            {a.saved ? 'Playbook Active ✓' : 'Launch Save Playbook'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

function UpsellOpportunityDemo() {
  const [created, setCreated] = useState(false)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <StatusPill tone="success">+32% Expansion Fit</StatusPill>
        <h4 className="mt-1.5 text-sm font-semibold text-ink">
          Acme Corp reached 96% seat utilization
        </h4>
        <p className="text-xs text-content-muted">
          Recommended: Upgrade from 50 → 100 seats (+$24,000 ARR)
        </p>
      </div>
      <PillBtn size="sm" variant="brand" onClick={() => setCreated(true)}>
        {created ? 'Quote Created ✓' : 'Create Expansion Quote'}
      </PillBtn>
    </StageFrame>
  )
}

function SequenceCadenceDemo() {
  const [steps, setSteps] = useState([
    'Day 1 · Intro Email',
    'Day 3 · Case Study Follow-up',
    'Day 5 · Discovery Call',
  ])
  return (
    <StageFrame className="space-y-3">
      <div className="space-y-1.5">
        {steps.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs text-ink"
          >
            <span>{s}</span>
            <span className="font-mono text-[10px] text-brand">Auto</span>
          </div>
        ))}
      </div>
      <PillBtn
        size="xs"
        variant="secondary"
        onClick={() => setSteps((p) => [...p, `Day ${p.length * 2 + 1} · Executive Check-in`])}
      >
        + Add Cadence Step
      </PillBtn>
    </StageFrame>
  )
}

function SupportTicketTriageDemo() {
  const [tickets, setTickets] = useState([
    { id: 'TKT-891', title: 'SSO redirect loop on Safari', status: 'Open' },
    { id: 'TKT-894', title: 'CSV export column mapping', status: 'Open' },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {tickets.map((t) => (
        <div
          key={t.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="font-mono text-brand">{t.id}</strong> {t.title}
          </span>
          <PillBtn
            size="xs"
            variant={t.status === 'Resolved' ? 'success' : 'brand'}
            onClick={() =>
              setTickets((p) =>
                p.map((x) =>
                  x.id === t.id
                    ? { ...x, status: x.status === 'Resolved' ? 'Open' : 'Resolved' }
                    : x,
                ),
              )
            }
          >
            {t.status === 'Resolved' ? 'Resolved ✓' : 'Resolve'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

function SlaBreachCountdownDemo() {
  const [acked, setAcked] = useState(false)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <StatusPill tone={acked ? 'success' : 'danger'} dot pulse={!acked}>
          {acked ? 'SLA Acknowledged' : 'Breach in 00:14:22'}
        </StatusPill>
        <p className="mt-1 text-xs font-medium text-ink">
          P1 Ticket #4092 · Enterprise Checkout API
        </p>
      </div>
      <PillBtn size="xs" variant="brand" onClick={() => setAcked((v) => !v)}>
        {acked ? 'Re-arm Timer' : 'Acknowledge SLA'}
      </PillBtn>
    </StageFrame>
  )
}

function AccountHierarchyDemo() {
  const [open, setOpen] = useState(true)
  return (
    <StageFrame className="space-y-2 text-xs">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-lg border border-brand/40 bg-brand-soft/30 px-3 py-2 font-semibold text-ink"
      >
        <span>{open ? '▾' : '▸'} Global Holdings Inc. (Parent)</span>
        <span className="font-mono text-brand">$420k ARR</span>
      </button>
      {open && (
        <div className="space-y-1.5 pl-5">
          <div className="flex justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-1.5 text-ink">
            <span>↳ North America Div</span>
            <span className="font-mono">$260k</span>
          </div>
          <div className="flex justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-1.5 text-ink">
            <span>↳ APAC Operations</span>
            <span className="font-mono">$160k</span>
          </div>
        </div>
      )}
    </StageFrame>
  )
}

function CompetitorBattlecardDemo() {
  const [comp, setComp] = useState<'LegacyCRM' | 'CloudSuite'>('LegacyCRM')
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-1.5">
        {(['LegacyCRM', 'CloudSuite'] as const).map((c) => (
          <PillBtn
            key={c}
            size="xs"
            variant={comp === c ? 'brand' : 'secondary'}
            onClick={() => setComp(c)}
          >
            vs {c}
          </PillBtn>
        ))}
      </div>
      <div className="rounded-lg border border-line/60 bg-surface-raised/50 p-3 text-xs text-content">
        {comp === 'LegacyCRM'
          ? 'Our Advantage: 3x faster deployment, native ERP sync, zero third-party seat tax.'
          : 'Our Advantage: Real-time liquid-glass analytics with customizable RBAC out of the box.'}
      </div>
    </StageFrame>
  )
}

function DealRoomWorkspaceDemo() {
  const [docs, setDocs] = useState([
    { name: 'Mutual Action Plan.pdf', signed: true },
    { name: 'SOC2 Security Packet.pdf', signed: true },
    { name: 'Master Services Agreement.docx', signed: false },
  ])
  return (
    <StageFrame className="space-y-2">
      {docs.map((d, i) => (
        <div
          key={d.name}
          className="flex items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span className="text-ink">{d.name}</span>
          <PillBtn
            size="xs"
            variant={d.signed ? 'success' : 'secondary'}
            onClick={() =>
              setDocs((p) => p.map((x, idx) => (idx === i ? { ...x, signed: !x.signed } : x)))
            }
          >
            {d.signed ? 'Reviewed ✓' : 'Mark Reviewed'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

function ForecastCategoryDemo() {
  const [incBest, setIncBest] = useState(true)
  const commit = 420
  const best = 185
  const total = commit + (incBest ? best : 0)
  return (
    <StageFrame className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <MiniStat label="Commit" value={`$${commit}k`} tone="success" />
        <MiniStat label="Best Case" value={`$${best}k`} tone="brand" />
      </div>
      <div className="flex items-center justify-between text-xs">
        <PillBtn
          size="xs"
          variant={incBest ? 'brand' : 'secondary'}
          onClick={() => setIncBest((v) => !v)}
        >
          {incBest ? 'Including Best Case' : 'Commit Only'}
        </PillBtn>
        <span className="font-mono font-bold text-ink">Forecast: ${total}k</span>
      </div>
    </StageFrame>
  )
}

function Customer360TimelineDemo() {
  const [filter, setFilter] = useState<'All' | 'Call' | 'Billing'>('All')
  const items = [
    { type: 'Call', text: 'QBR call completed with VP Engineering (45m)' },
    { type: 'Billing', text: 'Invoice #INV-902 paid via ACH ($18,400)' },
    { type: 'Call', text: 'Technical onboarding check-in logged' },
  ]
  const vis = filter === 'All' ? items : items.filter((i) => i.type === filter)
  return (
    <StageFrame className="space-y-3">
      <div className="flex gap-1.5">
        {(['All', 'Call', 'Billing'] as const).map((f) => (
          <PillBtn
            key={f}
            size="xs"
            variant={filter === f ? 'brand' : 'secondary'}
            onClick={() => setFilter(f)}
          >
            {f}
          </PillBtn>
        ))}
      </div>
      <div className="space-y-1.5">
        {vis.map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg border border-line/50 bg-surface-raised/50 px-3 py-2 text-xs text-ink"
          >
            <StatusPill tone="brand">{it.type}</StatusPill>
            <span>{it.text}</span>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

function ReferralPartnerDemo() {
  const [deals, setDeals] = useState(4)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h4 className="text-sm font-semibold text-ink">Gold Partner Tier · 20% RevShare</h4>
        <p className="text-xs text-content-muted">
          {deals} registered referrals · Earned{' '}
          <strong className="font-mono text-success">${(deals * 2400).toLocaleString()}</strong>
        </p>
      </div>
      <PillBtn size="xs" variant="brand" onClick={() => setDeals((d) => d + 1)}>
        + Register Referral
      </PillBtn>
    </StageFrame>
  )
}

export const crmSuitePreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'lead-capture-form-builder': [LeadCaptureBuilderDemo, LeadCaptureBuilderDemo],
  'lead-routing-rules': [LeadRoutingRulesDemo, LeadRoutingRulesDemo],
  'sales-quota-tracker': [SalesQuotaTrackerDemo, SalesQuotaTrackerDemo],
  'commission-calculator': [CommissionCalculatorDemo, CommissionCalculatorDemo],
  'contract-redline-tracker': [ContractRedlineDemo, ContractRedlineDemo],
  'proposal-builder-card': [ProposalBuilderDemo, ProposalBuilderDemo],
  'meeting-scheduler-embed': [MeetingSchedulerEmbedDemo, MeetingSchedulerEmbedDemo],
  'nps-csat-survey-widget': [NpsSurveyDemo, NpsSurveyDemo],
  'customer-onboarding-checklist': [OnboardingChecklistDemo, OnboardingChecklistDemo],
  'churn-risk-alert-panel': [ChurnRiskAlertDemo, ChurnRiskAlertDemo],
  'upsell-opportunity-card': [UpsellOpportunityDemo, UpsellOpportunityDemo],
  'sequence-cadence-builder': [SequenceCadenceDemo, SequenceCadenceDemo],
  'support-ticket-triage': [SupportTicketTriageDemo, SupportTicketTriageDemo],
  'sla-breach-countdown': [SlaBreachCountdownDemo, SlaBreachCountdownDemo],
  'account-hierarchy-map': [AccountHierarchyDemo, AccountHierarchyDemo],
  'competitor-battlecard': [CompetitorBattlecardDemo, CompetitorBattlecardDemo],
  'deal-room-workspace': [DealRoomWorkspaceDemo, DealRoomWorkspaceDemo],
  'forecast-category-rollup': [ForecastCategoryDemo, ForecastCategoryDemo],
  'customer-360-timeline': [Customer360TimelineDemo, Customer360TimelineDemo],
  'referral-partner-portal': [ReferralPartnerDemo, ReferralPartnerDemo],
}
