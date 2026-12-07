import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Rocket,
  Download,
  Check,
  Terminal,
  ShoppingBag,
  Clock,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import { GlassSurface, Badge } from '@/components/ui'
import { HubModule } from '@/components/HubModule'
import {
  AnimatedMetricValue,
  AnimatedSparkline,
  MotionCard,
  SPRING_SNAPPY,
} from '@/components/MotionPrimitives'
import {
  getTenantKpis,
  INITIAL_ACTIVITY,
  type AdminPageId,
  type EnvironmentName,
  type OrderRecord,
  type InvoiceRecord,
  type TimeRange,
  type TenantWorkspace,
} from '@/data/adminData'
import { cn } from '@/lib/cn'

interface OverviewPageProps {
  timeRange: TimeRange
  onTimeRangeChange: (r: TimeRange) => void
  environment: EnvironmentName
  tenant: TenantWorkspace
  orders: OrderRecord[]
  invoices: InvoiceRecord[]
  onNavigate: (page: AdminPageId) => void
  onOpenCommand: () => void
  onTriggerDeploy: () => void
  onExportUsers: () => void
}

export function OverviewPage({
  timeRange,
  onTimeRangeChange,
  environment,
  tenant,
  orders,
  onNavigate,
  onOpenCommand,
  onTriggerDeploy,
  onExportUsers,
}: OverviewPageProps) {
  const kpis = getTenantKpis(tenant.id, timeRange)
  const [launching, setLaunching] = useState(false)
  const [exported, setExported] = useState(false)

  const handleDeployClick = () => {
    if (launching) return
    setLaunching(true)
    onTriggerDeploy()
    window.setTimeout(() => setLaunching(false), 1650)
  }

  const handleExportClick = () => {
    if (exported) return
    setExported(true)
    onExportUsers()
    window.setTimeout(() => setExported(false), 1650)
  }

  return (
    <div className="space-y-7">
      {/* 1. Clean Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-content-muted">
            {environment} · {tenant.name} ({tenant.region})
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
            Executive Overview
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="floating-pill-capsule p-1 inline-flex items-center gap-1">
            {(['7D', '30D', '90D', '1Y'] as TimeRange[]).map((range) => {
              const active = timeRange === range
              return (
                <button
                  key={range}
                  type="button"
                  onClick={() => onTimeRangeChange(range)}
                  className={cn(
                    'relative px-3 py-1 rounded-pill text-xs font-semibold transition-colors',
                    active ? 'text-white' : 'text-content-muted hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="overview-range-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-pill active-navy-pill"
                    />
                  )}
                  <span className="relative z-10">{range}</span>
                </button>
              )
            })}
          </div>

          {/* Reverted Smooth In-Button Flying Rocket Deploy Button */}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            type="button"
            onClick={handleDeployClick}
            className="active-navy-pill px-4 py-2 rounded-pill text-xs font-semibold inline-flex items-center gap-2 overflow-hidden relative"
          >
            <span className="relative inline-flex h-4 w-4 items-center justify-center">
              <motion.span
                animate={
                  launching
                    ? {
                        x: [0, -1.5, 2, 26, -18, 0],
                        y: [0, 1.5, -1, -26, 18, 0],
                        opacity: [1, 1, 1, 0, 0, 1],
                        scale: [1, 0.94, 1.08, 0.85, 0.8, 1],
                      }
                    : { x: 0, y: 0, opacity: 1, scale: 1 }
                }
                transition={{
                  duration: 1.55,
                  times: [0, 0.12, 0.24, 0.62, 0.72, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex items-center justify-center"
              >
                <Rocket className="w-3.5 h-3.5" />
              </motion.span>
            </span>
            <span>{launching ? 'Deploying…' : 'Deploy'}</span>
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            type="button"
            onClick={handleExportClick}
            className="glass-subtle px-3.5 py-2 rounded-pill text-xs font-semibold text-ink inline-flex items-center gap-1.5 overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {exported ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.5, opacity: 0, y: -4 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={SPRING_SNAPPY}
                  className="inline-flex text-success"
                >
                  <Check className="w-3.5 h-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="dl"
                  initial={{ y: -4, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex text-brand"
                >
                  <Download className="w-3.5 h-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
            <span>{exported ? 'Exported' : 'Export'}</span>
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex glass-subtle px-3 py-2 rounded-pill text-xs font-medium text-content-muted hover:text-ink items-center gap-1.5 group"
          >
            <Terminal className="w-3.5 h-3.5 text-brand transition-transform duration-300 group-hover:-rotate-12" />{' '}
            Ctrl+K
          </motion.button>
        </div>
      </div>

      {/* 2. 4 Theme-Consistent Frosted Glass KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi, i) => (
          <MotionCard key={kpi.id} delay={i * 0.09}>
            <GlassSurface
              variant="strong"
              interactive
              className="rounded-xl p-5 h-full flex flex-col justify-between group"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-content-muted">{kpi.label}</p>
                  <p className="text-2xl font-extrabold text-ink tracking-tight mt-1 font-mono">
                    <AnimatedMetricValue value={kpi.value} />
                  </p>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 text-xs font-semibold font-mono transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                    kpi.positive ? 'text-success' : 'text-danger',
                  )}
                >
                  {kpi.positive ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  {kpi.delta}
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <p className="text-[11px] text-content-subtle">{kpi.sublabel}</p>
                <AnimatedSparkline data={kpi.spark} positive={kpi.positive} />
              </div>
            </GlassSurface>
          </MotionCard>
        ))}
      </div>

      {/* 3. Primary Visual Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HubModule
            source="dataViz"
            componentKey="line-area-chart"
            title="Revenue & API Throughput"
            subtitle="Recurring revenue trajectory vs. edge request volume"
            actionLabel="Analytics"
            onAction={() => onNavigate('analytics')}
          />
        </div>
        <div>
          <HubModule
            source="dataViz"
            componentKey="donut-pie-chart"
            title="Plan Distribution"
            subtitle="Share across active enterprise tiers"
            actionLabel="Billing"
            onAction={() => onNavigate('commerce')}
          />
        </div>
      </div>

      {/* 4. Operations Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-line/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-brand" />
              <h3 className="text-sm font-bold text-ink">Recent Orders</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('commerce')}
              className="group text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
            >
              View all ({orders.length})
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <div className="divide-y divide-line/40">
            {orders.slice(0, 5).map((o, idx) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="px-5 py-3 flex items-center justify-between gap-3 text-xs hover:bg-brand-soft/35 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-bold text-ink truncate">
                    {o.company}{' '}
                    <span className="font-mono text-content-subtle font-normal">· {o.id}</span>
                  </p>
                  <p className="text-[11px] text-content-muted">
                    {o.customer} · {o.date}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="font-mono font-bold text-ink">${o.total.toLocaleString()}</span>
                  <Badge
                    variant={
                      o.status === 'Fulfilled'
                        ? 'success'
                        : o.status === 'Shipped'
                          ? 'brand'
                          : 'warning'
                    }
                    size="sm"
                  >
                    {o.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassSurface>

        <GlassSurface variant="strong" className="rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-line/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand" />
              <h3 className="text-sm font-bold text-ink">Platform Activity</h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('security')}
              className="group text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
            >
              Audit log
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <div className="divide-y divide-line/40">
            {INITIAL_ACTIVITY.slice(0, 5).map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="px-5 py-3 flex items-center justify-between gap-3 text-xs hover:bg-brand-soft/35 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-ink truncate">
                    <span className="font-bold">{ev.actor}</span>{' '}
                    <span className="text-content-muted">{ev.action}</span>
                  </p>
                  <p className="text-[11px] text-content-subtle font-mono truncate">{ev.target}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] font-medium text-content-muted">{ev.category}</span>
                  <span className="text-[11px] font-mono text-content-subtle w-11 text-right">
                    {ev.time}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassSurface>
      </div>

      {/* 5. Infrastructure Health & Workspace Quotas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HubModule
          source="enterprise"
          componentKey="system-health-grid"
          title="Infrastructure Health"
          subtitle="Live service uptime & regional latency"
          actionLabel="DevOps"
          onAction={() => onNavigate('devops')}
        />
        <HubModule
          source="enterprise"
          componentKey="quota-usage-meter"
          title="Workspace Quotas"
          subtitle="API calls, storage & licensed seat usage"
          actionLabel="Plans"
          onAction={() => onNavigate('commerce')}
        />
      </div>
    </div>
  )
}
