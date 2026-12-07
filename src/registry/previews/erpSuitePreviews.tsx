import { useState, type ComponentType } from 'react'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'

function GeneralLedgerDemo() {
  const [debit, setDebit] = useState(12500)
  const [credit, setCredit] = useState(12500)
  const balanced = debit === credit
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">Journal Entry #JE-2026-412</span>
        <StatusPill tone={balanced ? 'success' : 'danger'}>
          {balanced ? 'Balanced ✓' : `Out of Balance ($${Math.abs(debit - credit)})`}
        </StatusPill>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        <label className="space-y-1">
          <span className="text-content-muted">1010 · Cash Debit ($)</span>
          <GlassInput
            type="number"
            value={debit}
            onChange={(e) => setDebit(Number(e.target.value))}
            className="!h-8 font-mono text-xs"
          />
        </label>
        <label className="space-y-1">
          <span className="text-content-muted">4000 · Revenue Credit ($)</span>
          <GlassInput
            type="number"
            value={credit}
            onChange={(e) => setCredit(Number(e.target.value))}
            className="!h-8 font-mono text-xs"
          />
        </label>
      </div>
    </StageFrame>
  )
}

function AccountsPayableDemo() {
  const [bills, setBills] = useState([
    { id: 'AP-104', vendor: 'AWS Cloud', amount: 8400, paid: false },
    { id: 'AP-108', vendor: 'Apex Logistics', amount: 3250, paid: false },
  ])
  return (
    <StageFrame className="space-y-2.5">
      {bills.map((b) => (
        <div
          key={b.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="font-mono text-brand">{b.id}</strong> {b.vendor} —{' '}
            <strong className="font-mono text-ink">${b.amount.toLocaleString()}</strong>
          </span>
          <PillBtn
            size="xs"
            variant={b.paid ? 'success' : 'brand'}
            onClick={() =>
              setBills((p) => p.map((x) => (x.id === b.id ? { ...x, paid: !x.paid } : x)))
            }
          >
            {b.paid ? 'Scheduled ✓' : 'Approve & Pay'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

function ArAgingDemo() {
  const [bucket, setBucket] = useState('0-30d')
  const map: Record<string, { count: number; total: string }> = {
    '0-30d': { count: 14, total: '$84,200' },
    '31-60d': { count: 6, total: '$29,400' },
    '61-90d': { count: 3, total: '$11,800' },
    '90+d': { count: 1, total: '$4,250' },
  }
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {Object.keys(map).map((b) => (
          <PillBtn
            key={b}
            size="xs"
            variant={bucket === b ? 'brand' : 'secondary'}
            onClick={() => setBucket(b)}
          >
            {b}
          </PillBtn>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <MiniStat label={`Invoices (${bucket})`} value={String(map[bucket].count)} tone="brand" />
        <MiniStat
          label="Outstanding AR"
          value={map[bucket].total}
          tone={bucket === '90+d' ? 'danger' : 'success'}
        />
      </div>
    </StageFrame>
  )
}

function ExpenseApproverDemo() {
  const [claims, setClaims] = useState([
    { id: 'EXP-41', emp: 'Maya S.', desc: 'Client Summit Travel', amt: 680, status: 'Pending' },
    { id: 'EXP-42', emp: 'Rohan D.', desc: 'Cloud Hardware Kit', amt: 420, status: 'Pending' },
  ])
  return (
    <StageFrame className="space-y-2">
      {claims.map((c) => (
        <div
          key={c.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="text-ink">{c.emp}</strong> · {c.desc} (
            <span className="font-mono">${c.amt}</span>)
          </span>
          <div className="flex gap-1.5">
            <StatusPill
              tone={
                c.status === 'Approved' ? 'success' : c.status === 'Rejected' ? 'danger' : 'warning'
              }
            >
              {c.status}
            </StatusPill>
            <PillBtn
              size="xs"
              variant="success"
              onClick={() =>
                setClaims((p) => p.map((x) => (x.id === c.id ? { ...x, status: 'Approved' } : x)))
              }
            >
              ✓
            </PillBtn>
            <PillBtn
              size="xs"
              variant="danger"
              onClick={() =>
                setClaims((p) => p.map((x) => (x.id === c.id ? { ...x, status: 'Rejected' } : x)))
              }
            >
              ✕
            </PillBtn>
          </div>
        </div>
      ))}
    </StageFrame>
  )
}

function PayrollRunDemo() {
  const [approved, setApproved] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="grid grid-cols-3 gap-2.5">
        <MiniStat label="Gross Payroll" value="$184,200" />
        <MiniStat label="Taxes & Deductions" value="$41,850" tone="warning" />
        <MiniStat label="Net Disbursement" value="$142,350" tone="success" />
      </div>
      <div className="flex items-center justify-between">
        <StatusPill tone={approved ? 'success' : 'brand'}>
          {approved ? 'Disbursement Queued' : 'Dec 2026 Run Ready'}
        </StatusPill>
        <PillBtn size="xs" variant="brand" onClick={() => setApproved((v) => !v)}>
          {approved ? 'Revert Draft' : 'Approve Payroll Run'}
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function FixedAssetRegisterDemo() {
  const [years, setYears] = useState(2)
  const cost = 45000
  const life = 5
  const nbv = Math.max(0, cost - (cost / life) * years)
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">
          CNC Milling Unit #AST-09 (5-yr Straight Line)
        </span>
        <span className="font-mono font-bold text-brand">NBV: ${nbv.toLocaleString()}</span>
      </div>
      <label className="flex items-center justify-between gap-3 text-xs text-content-muted">
        <span>
          Elapsed Age: <strong className="font-mono text-ink">{years} yrs</strong>
        </span>
        <input
          type="range"
          min={0}
          max={5}
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="w-40 accent-brand"
        />
      </label>
    </StageFrame>
  )
}

function TaxGstCalculatorDemo() {
  const [amount, setAmount] = useState(10000)
  const [rate, setRate] = useState(18)
  const tax = (amount * rate) / 100
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <GlassInput
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="!h-8 w-36 font-mono text-xs"
        />
        {[5, 12, 18, 28].map((r) => (
          <PillBtn
            key={r}
            size="xs"
            variant={rate === r ? 'brand' : 'secondary'}
            onClick={() => setRate(r)}
          >
            GST {r}%
          </PillBtn>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <MiniStat label="CGST" value={`₹${(tax / 2).toLocaleString()}`} />
        <MiniStat label="SGST" value={`₹${(tax / 2).toLocaleString()}`} />
        <MiniStat label="Grand Total" value={`₹${(amount + tax).toLocaleString()}`} tone="brand" />
      </div>
    </StageFrame>
  )
}

function MultiCurrencyFxDemo() {
  const [usd, setUsd] = useState(1000)
  const [ccy, setCcy] = useState<'INR' | 'EUR' | 'GBP'>('INR')
  const rates = { INR: 84.5, EUR: 0.92, GBP: 0.79 }
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <GlassInput
          type="number"
          value={usd}
          onChange={(e) => setUsd(Number(e.target.value))}
          className="!h-8 w-32 font-mono text-xs"
        />
        <span className="text-xs text-content-muted">USD →</span>
        {(['INR', 'EUR', 'GBP'] as const).map((c) => (
          <PillBtn
            key={c}
            size="xs"
            variant={ccy === c ? 'brand' : 'secondary'}
            onClick={() => setCcy(c)}
          >
            {c}
          </PillBtn>
        ))}
      </div>
      <div className="font-mono text-lg font-bold text-brand">
        {(usd * rates[ccy]).toLocaleString('en-US', { maximumFractionDigits: 2 })} {ccy}
      </div>
    </StageFrame>
  )
}

function WorkOrderDispatchDemo() {
  const stages = ['Planned', 'In Progress', 'QC Check', 'Complete']
  const [idx, setIdx] = useState(1)
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">
          WO-9921 · Industrial Servo Assembly (50 units)
        </span>
        <StatusPill tone={idx === 3 ? 'success' : 'brand'}>{stages[idx]}</StatusPill>
      </div>
      <MeterBar
        value={Math.round(((idx + 1) / stages.length) * 100)}
        tone={idx === 3 ? 'success' : 'brand'}
      />
      <PillBtn size="xs" variant="brand" onClick={() => setIdx((i) => (i + 1) % stages.length)}>
        Advance Stage →
      </PillBtn>
    </StageFrame>
  )
}

function ProductionOeeDemo() {
  const [a, setA] = useState(92)
  const [p, setP] = useState(88)
  const [q, setQ] = useState(96)
  const oee = Math.round((a / 100) * (p / 100) * (q / 100) * 100)
  return (
    <StageFrame className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          Line A Overall Equipment Effectiveness
        </span>
        <StatusPill tone={oee >= 75 ? 'success' : 'warning'}>OEE {oee}%</StatusPill>
      </div>
      <div className="grid gap-2 sm:grid-cols-3 text-xs">
        <label className="space-y-1">
          <span className="text-content-muted">Avail {a}%</span>
          <input
            type="range"
            min={50}
            max={100}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
        <label className="space-y-1">
          <span className="text-content-muted">Perf {p}%</span>
          <input
            type="range"
            min={50}
            max={100}
            value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
        <label className="space-y-1">
          <span className="text-content-muted">Qual {q}%</span>
          <input
            type="range"
            min={50}
            max={100}
            value={q}
            onChange={(e) => setQ(Number(e.target.value))}
            className="w-full accent-brand"
          />
        </label>
      </div>
    </StageFrame>
  )
}

function QualityControlDemo() {
  const [defects, setDefects] = useState(2)
  const batch = 200
  const rate = ((defects / batch) * 100).toFixed(1)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h4 className="text-sm font-semibold text-ink">Batch #LOT-408 QC Inspection</h4>
        <p className="text-xs text-content-muted">
          Defects:{' '}
          <strong className="font-mono text-ink">
            {defects}/{batch}
          </strong>{' '}
          ({rate}% reject rate)
        </p>
      </div>
      <div className="flex items-center gap-1.5">
        <StatusPill tone={defects > 4 ? 'danger' : 'success'}>
          {defects > 4 ? 'Quarantine' : 'Pass'}
        </StatusPill>
        <PillBtn
          size="xs"
          variant="secondary"
          onClick={() => setDefects((d) => Math.max(0, d - 1))}
        >
          −1
        </PillBtn>
        <PillBtn size="xs" variant="danger" onClick={() => setDefects((d) => d + 1)}>
          +1 Defect
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function RfqComparisonDemo() {
  const [winner, setWinner] = useState('Apex Industrial')
  const bids = [
    { name: 'Apex Industrial', price: '$14,200', lead: '5 days' },
    { name: 'Nordic Supply', price: '$13,800', lead: '11 days' },
    { name: 'Prime Parts Co', price: '$15,100', lead: '3 days' },
  ]
  return (
    <StageFrame className="grid gap-2.5 sm:grid-cols-3">
      {bids.map((b) => (
        <button
          key={b.name}
          type="button"
          onClick={() => setWinner(b.name)}
          className={`rounded-xl border p-3 text-left text-xs transition-all ${winner === b.name ? 'border-brand bg-brand-soft/35' : 'border-line/60 bg-surface-raised/50'}`}
        >
          <div className="font-semibold text-ink">{b.name}</div>
          <div className="mt-1 font-mono text-sm font-bold text-brand">{b.price}</div>
          <div className="mt-1 text-[11px] text-content-muted">
            Lead: {b.lead} {winner === b.name && '· ★ Awarded'}
          </div>
        </button>
      ))}
    </StageFrame>
  )
}

function MrpRequirementsDemo() {
  const [demand, setDemand] = useState(500)
  const onHand = 320
  const safety = 100
  const toOrder = Math.max(0, demand + safety - onHand)
  return (
    <StageFrame className="space-y-3">
      <label className="flex items-center justify-between gap-3 text-xs">
        <span className="text-content-muted">
          Forecast Demand: <strong className="font-mono text-ink">{demand} units</strong>
        </span>
        <input
          type="range"
          min={100}
          max={900}
          step={20}
          value={demand}
          onChange={(e) => setDemand(Number(e.target.value))}
          className="w-40 accent-brand"
        />
      </label>
      <div className="grid grid-cols-3 gap-2">
        <MiniStat label="On Hand" value={String(onHand)} />
        <MiniStat label="Safety Stock" value={String(safety)} />
        <MiniStat
          label="Net Order Qty"
          value={String(toOrder)}
          tone={toOrder > 0 ? 'warning' : 'success'}
        />
      </div>
    </StageFrame>
  )
}

function StockTransferDemo() {
  const [qty, setQty] = useState(40)
  const [dispatched, setDispatched] = useState(false)
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3">
      <div className="text-xs">
        <p className="font-semibold text-ink">Ahmedabad Hub → Mumbai Port</p>
        <p className="text-content-muted">
          SKU-4012 · Transfer Qty: <strong className="font-mono text-ink">{qty}</strong>
        </p>
      </div>
      <div className="flex items-center gap-2">
        <GlassInput
          type="number"
          value={qty}
          onChange={(e) => {
            setQty(Number(e.target.value))
            setDispatched(false)
          }}
          className="!h-8 w-20 font-mono text-xs"
        />
        <PillBtn
          size="xs"
          variant={dispatched ? 'success' : 'brand'}
          onClick={() => setDispatched(true)}
        >
          {dispatched ? 'Dispatched ✓' : 'Dispatch'}
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function CycleCountDemo() {
  const system = 120
  const [counted, setCounted] = useState(118)
  const diff = counted - system
  return (
    <StageFrame className="flex flex-wrap items-center justify-between gap-3 text-xs">
      <span>
        System Qty: <strong className="font-mono text-ink">{system}</strong>
      </span>
      <label className="flex items-center gap-2">
        Physical Count:
        <GlassInput
          type="number"
          value={counted}
          onChange={(e) => setCounted(Number(e.target.value))}
          className="!h-8 w-20 font-mono text-xs"
        />
      </label>
      <StatusPill tone={diff === 0 ? 'success' : 'warning'}>
        Variance: {diff > 0 ? `+${diff}` : diff}
      </StatusPill>
    </StageFrame>
  )
}

function RmaProcessorDemo() {
  const [disp, setDisp] = useState<'Restock' | 'Replace' | 'Scrap'>('Replace')
  const [issued, setIssued] = useState(false)
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['Restock', 'Replace', 'Scrap'] as const).map((d) => (
            <PillBtn
              key={d}
              size="xs"
              variant={disp === d ? 'brand' : 'secondary'}
              onClick={() => {
                setDisp(d)
                setIssued(false)
              }}
            >
              {d}
            </PillBtn>
          ))}
        </div>
        <PillBtn size="xs" variant={issued ? 'success' : 'brand'} onClick={() => setIssued(true)}>
          {issued ? `RMA ${disp} Issued ✓` : 'Process RMA'}
        </PillBtn>
      </div>
    </StageFrame>
  )
}

function FleetRouteManifestDemo() {
  const [stops, setStops] = useState([
    { city: 'Vadodara Depot', done: true },
    { city: 'Surat Hub', done: false },
    { city: 'Mumbai Terminal', done: false },
  ])
  return (
    <StageFrame className="space-y-2">
      {stops.map((s, i) => (
        <button
          key={s.city}
          type="button"
          onClick={() =>
            setStops((p) => p.map((x, idx) => (idx === i ? { ...x, done: !x.done } : x)))
          }
          className="flex w-full items-center justify-between rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs text-ink"
        >
          <span>
            {s.done ? '✓' : '○'} {s.city}
          </span>
          <StatusPill tone={s.done ? 'success' : 'brand'}>
            {s.done ? 'Delivered' : 'En Route'}
          </StatusPill>
        </button>
      ))}
    </StageFrame>
  )
}

function ProcurementBudgetGuardDemo() {
  const remaining = 25000
  const [poAmt, setPoAmt] = useState(18500)
  const over = poAmt > remaining
  return (
    <StageFrame className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-content-muted">
          Dept Remaining Budget:{' '}
          <strong className="font-mono text-ink">${remaining.toLocaleString()}</strong>
        </span>
        <StatusPill tone={over ? 'danger' : 'success'}>
          {over ? 'Requires VP Approval' : 'Auto-Approve Eligible'}
        </StatusPill>
      </div>
      <input
        type="range"
        min={2000}
        max={45000}
        step={500}
        value={poAmt}
        onChange={(e) => setPoAmt(Number(e.target.value))}
        className="w-full accent-brand"
      />
      <p className="font-mono text-xs text-ink">PO Amount: ${poAmt.toLocaleString()}</p>
    </StageFrame>
  )
}

function EmployeeLeaveApproverDemo() {
  const [reqs, setReqs] = useState([
    { id: 1, name: 'Ananya R.', dates: 'Dec 14–16 (3d)', status: 'Pending' },
    { id: 2, name: 'Kabir M.', dates: 'Dec 22–24 (3d)', status: 'Pending' },
  ])
  return (
    <StageFrame className="space-y-2">
      {reqs.map((r) => (
        <div
          key={r.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="text-ink">{r.name}</strong> · {r.dates}
          </span>
          <div className="flex items-center gap-1.5">
            <StatusPill
              tone={
                r.status === 'Approved' ? 'success' : r.status === 'Declined' ? 'danger' : 'warning'
              }
            >
              {r.status}
            </StatusPill>
            <PillBtn
              size="xs"
              variant="success"
              onClick={() =>
                setReqs((p) => p.map((x) => (x.id === r.id ? { ...x, status: 'Approved' } : x)))
              }
            >
              Approve
            </PillBtn>
            <PillBtn
              size="xs"
              variant="danger"
              onClick={() =>
                setReqs((p) => p.map((x) => (x.id === r.id ? { ...x, status: 'Declined' } : x)))
              }
            >
              Decline
            </PillBtn>
          </div>
        </div>
      ))}
    </StageFrame>
  )
}

function MilestoneBillingDemo() {
  const [milestones, setMilestones] = useState([
    { name: 'Phase 1 · Discovery (30%)', amt: 15000, billed: true },
    { name: 'Phase 2 · Go-Live (50%)', amt: 25000, billed: false },
    { name: 'Phase 3 · Sign-off (20%)', amt: 10000, billed: false },
  ])
  return (
    <StageFrame className="space-y-2">
      {milestones.map((m, i) => (
        <div
          key={m.name}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line/60 bg-surface-raised/50 px-3 py-2 text-xs"
        >
          <span>
            <strong className="text-ink">{m.name}</strong> (
            <span className="font-mono">${m.amt.toLocaleString()}</span>)
          </span>
          <PillBtn
            size="xs"
            variant={m.billed ? 'success' : 'brand'}
            onClick={() =>
              setMilestones((p) => p.map((x, idx) => (idx === i ? { ...x, billed: true } : x)))
            }
          >
            {m.billed ? 'Invoiced ✓' : 'Trigger Invoice'}
          </PillBtn>
        </div>
      ))}
    </StageFrame>
  )
}

export const erpSuitePreviewMap: Record<string, [ComponentType, ComponentType]> = {
  'general-ledger-journal': [GeneralLedgerDemo, GeneralLedgerDemo],
  'accounts-payable-queue': [AccountsPayableDemo, AccountsPayableDemo],
  'accounts-receivable-aging': [ArAgingDemo, ArAgingDemo],
  'expense-claim-approver': [ExpenseApproverDemo, ExpenseApproverDemo],
  'payroll-run-summary': [PayrollRunDemo, PayrollRunDemo],
  'fixed-asset-register': [FixedAssetRegisterDemo, FixedAssetRegisterDemo],
  'tax-gst-calculator': [TaxGstCalculatorDemo, TaxGstCalculatorDemo],
  'multi-currency-fx-panel': [MultiCurrencyFxDemo, MultiCurrencyFxDemo],
  'work-order-dispatch': [WorkOrderDispatchDemo, WorkOrderDispatchDemo],
  'production-line-oee': [ProductionOeeDemo, ProductionOeeDemo],
  'quality-control-inspector': [QualityControlDemo, QualityControlDemo],
  'rfq-vendor-comparison': [RfqComparisonDemo, RfqComparisonDemo],
  'material-requirements-mrp': [MrpRequirementsDemo, MrpRequirementsDemo],
  'stock-transfer-order': [StockTransferDemo, StockTransferDemo],
  'cycle-count-reconciler': [CycleCountDemo, CycleCountDemo],
  'return-rma-processor': [RmaProcessorDemo, RmaProcessorDemo],
  'fleet-route-manifest': [FleetRouteManifestDemo, FleetRouteManifestDemo],
  'procurement-budget-guard': [ProcurementBudgetGuardDemo, ProcurementBudgetGuardDemo],
  'employee-leave-approver': [EmployeeLeaveApproverDemo, EmployeeLeaveApproverDemo],
  'contract-milestone-billing': [MilestoneBillingDemo, MilestoneBillingDemo],
}
