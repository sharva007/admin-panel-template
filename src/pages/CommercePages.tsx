import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  RotateCcw,
  Plus,
  FileText,
  DollarSign,
  AlertCircle,
  Eye,
  Building2,
  Calendar,
  User,
} from 'lucide-react'
import { GlassSurface, Badge, Button, Input } from '@/components/ui'
import { HubModule } from '@/components/HubModule'
import { GlassSelect } from '@/components/GlassSelect'
import { RecordDetailDrawer } from '@/components/AdminOverlays'
import { AnimatedMetricValue } from '@/components/MotionPrimitives'
import type { AdminPageId, OrderRecord, InvoiceRecord } from '@/data/adminData'
import { cn } from '@/lib/cn'

function AnimatedSubTabs({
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
                layoutId={`subtab-${groupId}`}
                transition={{ type: 'spring', stiffness: 400, damping: 34, mass: 0.8 }}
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

export function CommerceBillingPage({
  orders,
  invoices,
  onAdvanceOrderStatus,
  onMarkInvoicePaid,
  onCreateInvoice,
  onNavigate,
}: {
  orders: OrderRecord[]
  invoices: InvoiceRecord[]
  onAdvanceOrderStatus: (id: string) => void
  onMarkInvoicePaid: (id: string) => void
  onCreateInvoice: () => void
  onNavigate: (page: AdminPageId) => void
}) {
  const [tab, setTab] = useState<'orders' | 'invoices' | 'subscriptions'>('orders')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [channelFilter, setChannelFilter] = useState('All')
  const [invoiceStatusFilter, setInvoiceStatusFilter] = useState('All')
  const [inspectedOrder, setInspectedOrder] = useState<OrderRecord | null>(null)

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase()
    return orders.filter((o) => {
      if (statusFilter !== 'All' && o.status !== statusFilter) return false
      if (channelFilter !== 'All' && o.channel !== channelFilter) return false
      if (!q) return true
      return (
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.company.toLowerCase().includes(q) ||
        o.owner.toLowerCase().includes(q)
      )
    })
  }, [orders, search, statusFilter, channelFilter])

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      if (invoiceStatusFilter !== 'All' && inv.status !== invoiceStatusFilter) return false
      return true
    })
  }, [invoices, invoiceStatusFilter])

  const totalOrderVolume = orders.reduce((s, o) => s + (o.status !== 'Refunded' ? o.total : 0), 0)
  const collectedTotal = invoices
    .filter((i) => i.status === 'Paid')
    .reduce((s, i) => s + i.amount, 0)
  const pendingTotal = invoices
    .filter((i) => i.status === 'Pending')
    .reduce((s, i) => s + i.amount, 0)
  const overdueTotal = invoices
    .filter((i) => i.status === 'Overdue')
    .reduce((s, i) => s + i.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Revenue &amp; Commercial Operations
          </p>
          <h1 className="text-2xl font-extrabold text-ink mt-0.5">
            Orders, Invoices &amp; <span className="text-brand">Billing</span>
          </h1>
        </div>
        <AnimatedSubTabs
          groupId="commerce"
          tabs={[
            { id: 'orders', label: `Order Queue (${orders.length})` },
            { id: 'invoices', label: `Invoice Ledger (${invoices.length})` },
            { id: 'subscriptions', label: 'Plans, Tax & FX' },
          ]}
          active={tab}
          onChange={(v) => setTab(v as typeof tab)}
        />
      </div>

      {tab === 'orders' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: DollarSign,
                label: 'Gross Order Value',
                value: `$${totalOrderVolume.toLocaleString()}`,
                tag: '+19.4%',
              },
              {
                icon: Package,
                label: 'Processing Queue',
                value: String(orders.filter((o) => o.status === 'Processing').length),
                tag: 'Priority',
              },
              {
                icon: Truck,
                label: 'In Transit',
                value: String(orders.filter((o) => o.status === 'Shipped').length),
                tag: 'On-Time',
              },
              {
                icon: CheckCircle2,
                label: 'Fulfilled Orders',
                value: String(orders.filter((o) => o.status === 'Fulfilled').length),
                tag: '96.8% SLA',
              },
            ].map((stat) => (
              <GlassSurface
                key={stat.label}
                variant="strong"
                interactive
                className="rounded-xl p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-content-muted">{stat.label}</p>
                  <p className="text-xl font-extrabold font-mono text-ink mt-1">
                    <AnimatedMetricValue value={stat.value} />
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <div className="h-8 w-8 rounded-lg bg-brand-soft text-brand flex items-center justify-center">
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <Badge variant="brand" size="sm">
                    {stat.tag}
                  </Badge>
                </div>
              </GlassSurface>
            ))}
          </div>

          <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
            <div className="p-4 border-b border-line/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 text-content-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search order ID, buyer, company..."
                    className="pl-9 h-9 text-xs"
                  />
                </div>
                <GlassSelect
                  ariaLabel="Filter order status"
                  className="w-[148px]"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[
                    { value: 'All', label: 'All Statuses' },
                    { value: 'Processing', label: 'Processing', dotColor: 'bg-amber-400' },
                    { value: 'Shipped', label: 'Shipped', dotColor: 'bg-sky-400' },
                    { value: 'Fulfilled', label: 'Fulfilled', dotColor: 'bg-emerald-400' },
                    { value: 'Refunded', label: 'Refunded', dotColor: 'bg-rose-400' },
                  ]}
                />
                <GlassSelect
                  ariaLabel="Filter order channel"
                  className="w-[152px]"
                  value={channelFilter}
                  onChange={setChannelFilter}
                  options={[
                    { value: 'All', label: 'All Channels' },
                    { value: 'Enterprise PO', label: 'Enterprise PO' },
                    { value: 'Web Direct', label: 'Web Direct' },
                    { value: 'Partner API', label: 'Partner API' },
                  ]}
                />
              </div>
              <Badge variant="neutral" size="sm">
                {filteredOrders.length} of {orders.length} orders
              </Badge>
            </div>

            <div className="overflow-x-auto admin-scroll">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-line/70 bg-surface-raised/70 text-[11px] uppercase tracking-wider text-content-muted">
                    <th className="py-3 px-4 font-semibold">Order</th>
                    <th className="py-3 px-4 font-semibold">Account &amp; Buyer</th>
                    <th className="py-3 px-4 font-semibold">Channel</th>
                    <th className="py-3 px-4 font-semibold">Owner</th>
                    <th className="py-3 px-4 font-semibold">Items</th>
                    <th className="py-3 px-4 font-semibold">Total</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/50">
                  {filteredOrders.map((o) => (
                    <tr key={o.id} className="hover:bg-brand-soft/35 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-ink">{o.id}</td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-ink">{o.company}</p>
                        <p className="text-[11px] text-content-muted">
                          {o.customer} · {o.date}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-content-muted">{o.channel}</td>
                      <td className="py-3 px-4 text-content-muted">{o.owner}</td>
                      <td className="py-3 px-4 font-mono text-ink">{o.items}</td>
                      <td className="py-3 px-4 font-mono font-bold text-ink">
                        ${o.total.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            o.status === 'Fulfilled'
                              ? 'success'
                              : o.status === 'Shipped'
                                ? 'brand'
                                : o.status === 'Processing'
                                  ? 'warning'
                                  : 'danger'
                          }
                          size="sm"
                          dot
                        >
                          {o.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setInspectedOrder(o)}
                            className="p-1.5 rounded-lg border border-line bg-surface hover:border-brand hover:text-brand transition"
                            title="Inspect Order Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onAdvanceOrderStatus(o.id)}
                            className="px-2.5 py-1 rounded-lg border border-line bg-surface hover:border-brand hover:text-brand font-semibold text-[11px] transition inline-flex items-center gap-1"
                          >
                            <RotateCcw className="w-3 h-3" /> Advance
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassSurface>
        </div>
      )}

      {tab === 'invoices' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: CheckCircle2,
                label: 'Collected MTD',
                value: `$${collectedTotal.toLocaleString()}`,
                variant: 'success' as const,
                tag: 'Settled',
              },
              {
                icon: FileText,
                label: 'Pending Receivables',
                value: `$${pendingTotal.toLocaleString()}`,
                variant: 'brand' as const,
                tag: 'Net-30',
              },
              {
                icon: AlertCircle,
                label: 'Overdue Exposure',
                value: `$${overdueTotal.toLocaleString()}`,
                variant: 'danger' as const,
                tag: 'Action Needed',
              },
              {
                icon: DollarSign,
                label: 'Collection Rate',
                value: '91.4%',
                variant: 'neutral' as const,
                tag: 'On Target',
              },
            ].map((stat) => (
              <GlassSurface
                key={stat.label}
                variant="strong"
                interactive
                className="rounded-xl p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-content-muted">{stat.label}</p>
                  <p className="text-xl font-extrabold font-mono text-ink mt-1">
                    <AnimatedMetricValue value={stat.value} />
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <div className="h-8 w-8 rounded-lg bg-brand-soft text-brand flex items-center justify-center">
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <Badge variant={stat.variant} size="sm">
                    {stat.tag}
                  </Badge>
                </div>
              </GlassSurface>
            ))}
          </div>

          <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
            <div className="p-4 border-b border-line/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-brand" />
                  <h2 className="text-sm font-bold text-ink">Active Enterprise Invoices</h2>
                </div>
                <GlassSelect
                  ariaLabel="Filter invoice status"
                  className="w-[144px]"
                  value={invoiceStatusFilter}
                  onChange={setInvoiceStatusFilter}
                  options={[
                    { value: 'All', label: 'All Statuses' },
                    { value: 'Paid', label: 'Paid', dotColor: 'bg-emerald-400' },
                    { value: 'Pending', label: 'Pending', dotColor: 'bg-sky-400' },
                    { value: 'Overdue', label: 'Overdue', dotColor: 'bg-rose-400' },
                  ]}
                />
              </div>
              <Button variant="primary" size="sm" onClick={onCreateInvoice}>
                <Plus className="w-3.5 h-3.5" /> Generate Invoice
              </Button>
            </div>
            <div className="overflow-x-auto admin-scroll">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-line/70 bg-surface-raised/70 text-[11px] uppercase tracking-wider text-content-muted">
                    <th className="py-3 px-4 font-semibold">Invoice ID</th>
                    <th className="py-3 px-4 font-semibold">Client</th>
                    <th className="py-3 px-4 font-semibold">Plan / Line</th>
                    <th className="py-3 px-4 font-semibold">Method</th>
                    <th className="py-3 px-4 font-semibold">Due Date</th>
                    <th className="py-3 px-4 font-semibold">Amount</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/50">
                  {filteredInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-brand-soft/35 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-ink">{inv.id}</td>
                      <td className="py-3 px-4 font-semibold text-ink">{inv.client}</td>
                      <td className="py-3 px-4 text-content-muted">{inv.plan}</td>
                      <td className="py-3 px-4 text-content-muted">{inv.method}</td>
                      <td className="py-3 px-4 font-mono text-content-muted">{inv.dueDate}</td>
                      <td className="py-3 px-4 font-mono font-bold text-ink">
                        ${inv.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            inv.status === 'Paid'
                              ? 'success'
                              : inv.status === 'Pending'
                                ? 'brand'
                                : 'danger'
                          }
                          size="sm"
                          dot
                        >
                          {inv.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {inv.status !== 'Paid' ? (
                          <button
                            type="button"
                            onClick={() => onMarkInvoicePaid(inv.id)}
                            className="px-3 py-1 rounded-pill cyan-pill-tag text-[11px] font-semibold hover:brightness-110 transition"
                          >
                            Mark Paid
                          </button>
                        ) : (
                          <span className="text-[11px] text-success font-semibold">Settled</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassSurface>

          <HubModule
            source="enterprise"
            componentKey="quote-line-items"
            title="Interactive Quote & Line-Item Builder"
            subtitle="Configure products, seat counts, discounts & live totals"
            actionLabel="CRM Deals"
            onAction={() => onNavigate('crm')}
            badge="CPQ"
            darkHeader
          />
        </div>
      )}

      {tab === 'subscriptions' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <HubModule
              source="adminSuite"
              componentKey="billing-subscription-panel"
              title="Subscription & Renewal Control"
              subtitle="Manage active billing cycles, seats & tier upgrades"
              actionLabel="Finance Ledgers"
              onAction={() => onNavigate('finance')}
              badge="Billing"
              darkHeader
            />
            <HubModule
              source="flagshipAdmin20"
              componentKey="plan-entitlements-matrix"
              title="Plan Entitlements Matrix"
              subtitle="Compare feature flags and metered quotas across tiers"
              badge="Pricing"
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <HubModule
              source="erpSuite"
              componentKey="tax-gst-calculator"
              title="Tax & GST Rate Calculator"
              subtitle="Compute CGST/SGST/IGST & VAT compliance splits"
              badge="Tax Engine"
            />
            <HubModule
              source="erpSuite"
              componentKey="multi-currency-fx-panel"
              title="Multi-Currency FX Desk"
              subtitle="Live treasury rates for USD, EUR, GBP & INR settlement"
              badge="FX Live"
              badgeVariant="success"
            />
          </div>
        </div>
      )}

      {/* Order Detail Slide-Over Inspector */}
      <RecordDetailDrawer
        open={Boolean(inspectedOrder)}
        title={inspectedOrder?.id ?? ''}
        subtitle={
          inspectedOrder ? `${inspectedOrder.company} · ${inspectedOrder.channel}` : undefined
        }
        badge={inspectedOrder?.status}
        onClose={() => setInspectedOrder(null)}
      >
        {inspectedOrder && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-surface-raised border border-line/70">
                <p className="text-[11px] text-content-muted">Order Total</p>
                <p className="text-lg font-extrabold font-mono text-ink mt-0.5">
                  ${inspectedOrder.total.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-raised border border-line/70">
                <p className="text-[11px] text-content-muted">Line Items</p>
                <p className="text-lg font-extrabold font-mono text-ink mt-0.5">
                  {inspectedOrder.items} units
                </p>
              </div>
            </div>

            <div className="space-y-2.5 p-3.5 rounded-lg bg-surface-raised/60 border border-line/70">
              <div className="flex items-center justify-between">
                <span className="text-content-muted inline-flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" /> Account
                </span>
                <span className="font-semibold text-ink">{inspectedOrder.company}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-content-muted inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Primary Buyer
                </span>
                <span className="font-semibold text-ink">{inspectedOrder.customer}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-content-muted inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> Account Owner
                </span>
                <span className="font-semibold text-ink">{inspectedOrder.owner}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-content-muted inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Order Date
                </span>
                <span className="font-mono text-ink">{inspectedOrder.date}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={() => {
                  onAdvanceOrderStatus(inspectedOrder.id)
                  setInspectedOrder(null)
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" /> Advance Fulfillment Stage
              </Button>
            </div>
          </div>
        )}
      </RecordDetailDrawer>
    </div>
  )
}
