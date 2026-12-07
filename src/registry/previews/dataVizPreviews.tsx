import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { PreviewDef } from '../types'
import { GlassInput, MeterBar, MiniStat, PillBtn, StageFrame, StatusPill } from './uiKit'
import { cn } from '@/lib/cn'

/* ==========================================================================
   1. INTERACTIVE LINE & AREA CHART (with tooltips, series toggle, live feed)
   ========================================================================== */
function LineAreaChartWidget({
  mode = 'area',
  compare = false,
  showBenchmark = false,
  stepped = false,
  live = false,
  compact = false,
  title = 'Monthly Recurring Revenue',
}: {
  mode?: 'area' | 'line'
  compare?: boolean
  showBenchmark?: boolean
  stepped?: boolean
  live?: boolean
  compact?: boolean
  title?: string
}) {
  const [range, setRange] = useState<'7D' | '30D' | '90D' | '1Y'>('90D')
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const [showPrev, setShowPrev] = useState(compare)
  const [streaming, setStreaming] = useState(live)
  const [seriesA, setSeriesA] = useState([42, 54, 49, 68, 74, 71, 86, 94, 89, 108, 118, 132])
  const seriesB = [36, 40, 44, 51, 55, 58, 62, 69, 71, 78, 84, 92]
  const labels = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  useEffect(() => {
    if (!streaming) return
    const id = window.setInterval(() => {
      setSeriesA((prev) => {
        const last = prev[prev.length - 1]
        const next = Math.max(35, Math.min(145, Math.round(last + (Math.random() - 0.44) * 14)))
        return [...prev.slice(1), next]
      })
    }, 1100)
    return () => window.clearInterval(id)
  }, [streaming])

  const sliceCount = range === '7D' ? 6 : range === '30D' ? 8 : range === '90D' ? 10 : 12
  const dataA = seriesA.slice(-sliceCount)
  const dataB = seriesB.slice(-sliceCount)
  const lbls = labels.slice(-sliceCount)
  const maxVal = Math.max(...dataA, ...(showPrev ? dataB : [0]), 120) * 1.1
  const W = 560
  const H = compact ? 150 : 210
  const padX = 28
  const padY = 20

  const toPoints = (arr: number[]) =>
    arr.map((v, i) => ({
      x: padX + (i / Math.max(1, arr.length - 1)) * (W - padX * 2),
      y: H - padY - (v / maxVal) * (H - padY * 2),
      v,
    }))

  const ptsA = toPoints(dataA)
  const ptsB = toPoints(dataB)

  const buildPath = (pts: { x: number; y: number }[]) => {
    if (!pts.length) return ''
    if (stepped) {
      return pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `H ${p.x} V ${p.y}`)).join(' ')
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  }

  const pathA = buildPath(ptsA)
  const areaA = `${pathA} L ${ptsA[ptsA.length - 1].x} ${H - padY} L ${ptsA[0].x} ${H - padY} Z`
  const pathB = buildPath(ptsB)
  const activePt = hoverIdx !== null ? ptsA[hoverIdx] : ptsA[ptsA.length - 1]
  const activeIdx = hoverIdx !== null ? hoverIdx : ptsA.length - 1
  const benchY = H - padY - (95 / maxVal) * (H - padY * 2)

  return (
    <StageFrame variant={compact ? 'compact' : 'default'} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-ink">{title}</h4>
            <StatusPill tone="success" dot pulse={streaming}>
              {streaming ? 'Live Stream' : '+24.8% YoY'}
            </StatusPill>
          </div>
          <p className="mt-0.5 text-xs text-content-muted">
            {lbls[activeIdx]}: <strong className="font-mono text-ink">${activePt.v}k</strong>
            {showPrev && (
              <span className="ml-2">
                vs Prior: <strong className="font-mono text-ink">${dataB[activeIdx]}k</strong>
              </span>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(['7D', '30D', '90D', '1Y'] as const).map((r) => (
            <PillBtn
              key={r}
              size="xs"
              variant={range === r ? 'brand' : 'secondary'}
              onClick={() => setRange(r)}
            >
              {r}
            </PillBtn>
          ))}
          <PillBtn
            size="xs"
            variant={showPrev ? 'primary' : 'ghost'}
            onClick={() => setShowPrev((v) => !v)}
          >
            Compare
          </PillBtn>
          <PillBtn
            size="xs"
            variant={streaming ? 'success' : 'ghost'}
            onClick={() => setStreaming((v) => !v)}
          >
            {streaming ? 'Pause' : 'Live'}
          </PillBtn>
        </div>
      </div>

      <div className="relative w-full overflow-hidden rounded-lg border border-line/50 bg-surface-raised/40 p-2">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="hubAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(var(--brand))" stopOpacity="0.38" />
              <stop offset="100%" stopColor="rgb(var(--brand))" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75, 1].map((g) => {
            const gy = H - padY - g * (H - padY * 2)
            return (
              <line
                key={g}
                x1={padX}
                x2={W - padX}
                y1={gy}
                y2={gy}
                stroke="rgb(var(--line))"
                strokeDasharray="3 4"
                strokeOpacity="0.65"
              />
            )
          })}
          {showBenchmark && (
            <g>
              <line
                x1={padX}
                x2={W - padX}
                y1={benchY}
                y2={benchY}
                stroke="rgb(var(--warning))"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text
                x={W - padX - 4}
                y={benchY - 5}
                textAnchor="end"
                className="fill-warning text-[10px] font-mono"
              >
                Target $95k
              </text>
            </g>
          )}
          {mode === 'area' && <path d={areaA} fill="url(#hubAreaGrad)" />}
          {showPrev && (
            <path
              d={pathB}
              fill="none"
              stroke="rgb(var(--content-subtle))"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
          )}
          <path
            d={pathA}
            fill="none"
            stroke="rgb(var(--brand))"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {ptsA.map((p, i) => (
            <g key={i} onMouseEnter={() => setHoverIdx(i)} className="cursor-pointer">
              <rect x={p.x - 18} y={0} width={36} height={H} fill="transparent" />
              {hoverIdx === i && (
                <line
                  x1={p.x}
                  x2={p.x}
                  y1={padY}
                  y2={H - padY}
                  stroke="rgb(var(--brand))"
                  strokeOpacity="0.35"
                  strokeDasharray="2 2"
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={hoverIdx === i ? 5.5 : 3.2}
                fill={hoverIdx === i ? 'rgb(var(--brand-bright))' : 'rgb(var(--surface))'}
                stroke="rgb(var(--brand))"
                strokeWidth="2.2"
              />
              <text
                x={p.x}
                y={H - 4}
                textAnchor="middle"
                className="fill-content-subtle text-[10px] font-mono"
              >
                {lbls[i]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   2. INTERACTIVE BAR & COLUMN CHART (Grouped, Stacked, Horizontal, Sortable)
   ========================================================================== */
function BarChartWidget({
  initialStacked = false,
  horizontal = false,
  showTarget = false,
  title = 'Quarterly Revenue by Segment',
}: {
  initialStacked?: boolean
  horizontal?: boolean
  showTarget?: boolean
  title?: string
}) {
  const [stacked, setStacked] = useState(initialStacked)
  const [sortDir, setSortDir] = useState<'none' | 'desc' | 'asc'>('none')
  const [selected, setSelected] = useState<string>('Q4')

  const base = [
    { label: 'Q1', enterprise: 44, midMarket: 34, smb: 18 },
    { label: 'Q2', enterprise: 58, midMarket: 42, smb: 22 },
    { label: 'Q3', enterprise: 52, midMarket: 47, smb: 26 },
    { label: 'Q4', enterprise: 76, midMarket: 58, smb: 31 },
  ]

  const rows = useMemo(() => {
    const copy = [...base]
    if (sortDir === 'desc')
      copy.sort((a, b) => b.enterprise + b.midMarket - (a.enterprise + a.midMarket))
    if (sortDir === 'asc')
      copy.sort((a, b) => a.enterprise + a.midMarket - (b.enterprise + b.midMarket))
    return copy
  }, [sortDir])

  const activeRow = rows.find((r) => r.label === selected) ?? rows[0]

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">{title}</h4>
          <p className="text-xs text-content-muted">
            Selected <strong className="text-ink">{activeRow.label}</strong>: Enterprise $
            {activeRow.enterprise}k · Mid-Market ${activeRow.midMarket}k · Total{' '}
            <strong className="font-mono text-brand">
              ${activeRow.enterprise + activeRow.midMarket + activeRow.smb}k
            </strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <PillBtn
            size="xs"
            variant={!stacked ? 'brand' : 'secondary'}
            onClick={() => setStacked(false)}
          >
            Grouped
          </PillBtn>
          <PillBtn
            size="xs"
            variant={stacked ? 'brand' : 'secondary'}
            onClick={() => setStacked(true)}
          >
            Stacked
          </PillBtn>
          <PillBtn
            size="xs"
            variant="ghost"
            onClick={() =>
              setSortDir((d) => (d === 'none' ? 'desc' : d === 'desc' ? 'asc' : 'none'))
            }
          >
            Sort: {sortDir}
          </PillBtn>
        </div>
      </div>

      {horizontal ? (
        <div className="space-y-3">
          {rows.map((r) => {
            const total = r.enterprise + r.midMarket + r.smb
            return (
              <button
                key={r.label}
                type="button"
                onClick={() => setSelected(r.label)}
                className={cn(
                  'w-full rounded-lg border p-2.5 text-left transition-all',
                  selected === r.label
                    ? 'border-brand/50 bg-brand-soft/30'
                    : 'border-line/50 hover:border-line-strong',
                )}
              >
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink">{r.label}</span>
                  <span className="font-mono text-content-muted">${total}k</span>
                </div>
                <div className="flex h-3 w-full overflow-hidden rounded-pill bg-line/40">
                  <div
                    className="bg-brand transition-all duration-slow"
                    style={{ width: `${(r.enterprise / 170) * 100}%` }}
                  />
                  <div
                    className="bg-sky-400 transition-all duration-slow"
                    style={{ width: `${(r.midMarket / 170) * 100}%` }}
                  />
                  <div
                    className="bg-emerald-400 transition-all duration-slow"
                    style={{ width: `${(r.smb / 170) * 100}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="relative grid grid-cols-4 gap-4 rounded-lg border border-line/50 bg-surface-raised/40 px-4 pb-3 pt-6">
          {showTarget && (
            <div className="pointer-events-none absolute inset-x-4 top-[34%] border-t border-dashed border-warning/80">
              <span className="absolute -top-4 right-0 font-mono text-[10px] text-warning">
                Quota $120k
              </span>
            </div>
          )}
          {rows.map((r) => {
            const isSel = selected === r.label
            return (
              <button
                key={r.label}
                type="button"
                onClick={() => setSelected(r.label)}
                className={cn(
                  'group flex flex-col items-center gap-2 rounded-lg p-2 transition-colors',
                  isSel ? 'bg-brand-soft/45' : 'hover:bg-surface/60',
                )}
              >
                <div className="flex h-36 w-full items-end justify-center gap-1.5">
                  {stacked ? (
                    <div className="flex w-10 flex-col-reverse overflow-hidden rounded-t-md">
                      <div
                        className="bg-brand transition-all duration-slow"
                        style={{ height: `${r.enterprise * 0.85}px` }}
                      />
                      <div
                        className="bg-sky-400 transition-all duration-slow"
                        style={{ height: `${r.midMarket * 0.85}px` }}
                      />
                      <div
                        className="bg-emerald-400 transition-all duration-slow"
                        style={{ height: `${r.smb * 0.85}px` }}
                      />
                    </div>
                  ) : (
                    <>
                      <div
                        className="w-5 rounded-t-md bg-brand transition-all duration-slow group-hover:brightness-110"
                        style={{ height: `${r.enterprise * 1.65}px` }}
                      />
                      <div
                        className="w-5 rounded-t-md bg-sky-400 transition-all duration-slow group-hover:brightness-110"
                        style={{ height: `${r.midMarket * 1.65}px` }}
                      />
                    </>
                  )}
                </div>
                <span className="font-mono text-xs font-semibold text-ink">{r.label}</span>
              </button>
            )
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 text-xs text-content-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-brand" /> Enterprise
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" /> Mid-Market
        </span>
        {stacked && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" /> SMB
          </span>
        )}
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   3. INTERACTIVE DONUT & PIE CHART
   ========================================================================== */
function DonutPieWidget({
  initialKind = 'donut',
  editable = false,
  title = 'Cloud Spend Breakdown',
}: {
  initialKind?: 'donut' | 'pie'
  editable?: boolean
  title?: string
}) {
  const [kind, setKind] = useState<'donut' | 'pie'>(initialKind)
  const [slices, setSlices] = useState([
    { id: 'compute', label: 'Compute', value: 42, color: '#1d7afc' },
    { id: 'storage', label: 'Storage', value: 26, color: '#0ea5e9' },
    { id: 'network', label: 'Network', value: 18, color: '#10b981' },
    { id: 'support', label: 'Support', value: 14, color: '#f59e0b' },
  ])
  const [hidden, setHidden] = useState<string[]>([])
  const [activeId, setActiveId] = useState<string>('compute')

  const visible = slices.filter((s) => !hidden.includes(s.id))
  const total = visible.reduce((a, b) => a + b.value, 0) || 1
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const baseStroke = 13
  // Account for rounded linecap extension (baseStroke / 2 on each end) + 9px visible gap so segments NEVER overlap
  const capGap = kind === 'donut' && visible.length > 1 ? baseStroke + 9 : 0
  let acc = 0
  const activeSlice = visible.find((s) => s.id === activeId) ?? visible[0]
  const activePct = activeSlice ? Math.round((activeSlice.value / total) * 100) : 0

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-ink">{title}</h4>
        <div className="flex items-center gap-1.5">
          <PillBtn
            size="xs"
            variant={kind === 'donut' ? 'brand' : 'secondary'}
            onClick={() => setKind('donut')}
          >
            Donut
          </PillBtn>
          <PillBtn
            size="xs"
            variant={kind === 'pie' ? 'brand' : 'secondary'}
            onClick={() => setKind('pie')}
          >
            Pie
          </PillBtn>
        </div>
      </div>

      <div className="flex flex-col items-center gap-5">
        <div className="relative flex h-44 w-44 items-center justify-center shrink-0">
          {kind === 'donut' ? (
            <svg viewBox="0 0 144 144" className="-rotate-90 h-full w-full overflow-visible">
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="transparent"
                stroke="rgb(var(--line) / 0.32)"
                strokeWidth={baseStroke}
              />
              {visible.map((s, idx) => {
                const frac = s.value / total
                const segLen = Math.max(2, frac * circumference - capGap)
                const offset = -(acc * circumference + capGap / 2)
                acc += frac
                const isAct = activeSlice?.id === s.id
                return (
                  <motion.circle
                    key={`donut-${s.id}`}
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="transparent"
                    stroke={s.color}
                    strokeLinecap="round"
                    strokeDasharray={`${segLen} ${circumference}`}
                    initial={{ strokeDashoffset: offset + 36, opacity: 0 }}
                    animate={{
                      strokeDashoffset: offset,
                      opacity: isAct ? 1 : 0.72,
                      strokeWidth: isAct ? 16 : baseStroke,
                    }}
                    transition={{
                      strokeDashoffset: {
                        type: 'spring',
                        stiffness: 135,
                        damping: 20,
                        delay: idx * 0.05,
                      },
                      strokeWidth: { type: 'spring', stiffness: 220, damping: 22 },
                      opacity: { duration: 0.25 },
                    }}
                    onMouseEnter={() => setActiveId(s.id)}
                    onClick={() => setActiveId(s.id)}
                    className="cursor-pointer"
                  />
                )
              })}
            </svg>
          ) : (
            <svg viewBox="0 0 144 144" className="h-full w-full overflow-visible">
              {(() => {
                const cx = 72
                const cy = 72
                const pieRadius = 62
                let angle = -Math.PI / 2
                return visible.map((s, idx) => {
                  const frac = s.value / total
                  const startAngle = angle
                  const endAngle = startAngle + frac * Math.PI * 2
                  const midAngle = (startAngle + endAngle) / 2
                  angle = endAngle
                  const isAct = activeSlice?.id === s.id
                  const pop = isAct && visible.length > 1 ? 4.5 : 0
                  const tx = Math.cos(midAngle) * pop
                  const ty = Math.sin(midAngle) * pop
                  const pct = Math.round(frac * 100)
                  const lx = cx + pieRadius * 0.62 * Math.cos(midAngle)
                  const ly = cy + pieRadius * 0.62 * Math.sin(midAngle)

                  const x1 = cx + pieRadius * Math.cos(startAngle)
                  const y1 = cy + pieRadius * Math.sin(startAngle)
                  const x2 = cx + pieRadius * Math.cos(endAngle)
                  const y2 = cy + pieRadius * Math.sin(endAngle)
                  const largeArc = frac > 0.5 ? 1 : 0
                  const wedgePath = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${pieRadius} ${pieRadius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`

                  return (
                    <motion.g
                      key={`pie-${s.id}`}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{
                        opacity: isAct ? 1 : 0.86,
                        scale: 1,
                        x: tx,
                        y: ty,
                      }}
                      transition={{
                        x: { type: 'spring', stiffness: 240, damping: 22 },
                        y: { type: 'spring', stiffness: 240, damping: 22 },
                        scale: { type: 'spring', stiffness: 180, damping: 20, delay: idx * 0.04 },
                        opacity: { duration: 0.25 },
                      }}
                      style={{
                        transformOrigin: `${cx}px ${cy}px`,
                        filter: isAct ? 'drop-shadow(0 4px 10px rgba(0,0,0,0.28))' : 'none',
                      }}
                      onMouseEnter={() => setActiveId(s.id)}
                      onClick={() => setActiveId(s.id)}
                      className="cursor-pointer"
                    >
                      {visible.length === 1 ? (
                        <circle cx={cx} cy={cy} r={pieRadius} fill={s.color} />
                      ) : (
                        <path
                          d={wedgePath}
                          fill={s.color}
                          stroke="rgb(var(--bg))"
                          strokeWidth={2}
                          strokeLinejoin="round"
                        />
                      )}
                      {frac >= 0.1 && (
                        <text
                          x={visible.length === 1 ? cx : lx}
                          y={visible.length === 1 ? cy : ly}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="pointer-events-none select-none fill-white font-mono text-[10px] font-bold"
                          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.45)' }}
                        >
                          {pct}%
                        </text>
                      )}
                    </motion.g>
                  )
                })
              })()}
            </svg>
          )}
          {kind === 'donut' && activeSlice && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlice.id}
                  initial={{ opacity: 0, scale: 0.85, y: 3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -3 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="flex flex-col items-center"
                >
                  <span className="font-mono text-xl font-extrabold text-ink leading-none">
                    {activePct}%
                  </span>
                  <span className="mt-1 text-[11px] font-medium text-content-muted">
                    {activeSlice.label}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
          {slices.map((s) => {
            const isHidden = hidden.includes(s.id)
            const isAct = activeId === s.id && !isHidden
            return (
              <motion.div
                key={s.id}
                whileHover={{ y: isHidden ? 0 : -1.5 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                onMouseEnter={() => !isHidden && setActiveId(s.id)}
                className={cn(
                  'flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition-colors',
                  isHidden
                    ? 'border-line/40 opacity-45'
                    : isAct
                      ? 'border-brand/55 bg-brand-soft/45'
                      : 'border-line/60 bg-surface/40',
                )}
              >
                <button
                  type="button"
                  onClick={() =>
                    setHidden((prev) =>
                      prev.includes(s.id)
                        ? prev.filter((x) => x !== s.id)
                        : prev.length < slices.length - 1
                          ? [...prev, s.id]
                          : prev,
                    )
                  }
                  className="flex items-center gap-2 text-left font-semibold text-ink truncate"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="truncate">{s.label}</span>
                </button>
                {editable ? (
                  <input
                    type="range"
                    min={5}
                    max={80}
                    value={s.value}
                    onChange={(e) =>
                      setSlices((prev) =>
                        prev.map((x) =>
                          x.id === s.id ? { ...x, value: Number(e.target.value) } : x,
                        ),
                      )
                    }
                    className="w-16 accent-brand"
                  />
                ) : null}
                <span className="font-mono font-bold text-ink shrink-0">${s.value}k</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   4. FINANCIAL CANDLESTICK CHART
   ========================================================================== */
function CandlestickWidget({
  showMA = true,
  showVol = true,
}: {
  showMA?: boolean
  showVol?: boolean
}) {
  const [maOn, setMaOn] = useState(showMA)
  const [volOn, setVolOn] = useState(showVol)
  const [idx, setIdx] = useState(5)
  const candles = [
    { d: 'Mon', o: 142, h: 151, l: 139, c: 149, v: 42 },
    { d: 'Tue', o: 149, h: 156, l: 146, c: 154, v: 58 },
    { d: 'Wed', o: 154, h: 155, l: 144, c: 147, v: 49 },
    { d: 'Thu', o: 147, h: 162, l: 145, c: 160, v: 74 },
    { d: 'Fri', o: 160, h: 166, l: 155, c: 158, v: 61 },
    { d: 'Sat', o: 158, h: 172, l: 157, c: 169, v: 83 },
    { d: 'Sun', o: 169, h: 175, l: 164, c: 173, v: 78 },
  ]
  const active = candles[idx]
  const minP = 135
  const maxP = 180
  const yOf = (p: number) => 150 - ((p - minP) / (maxP - minP)) * 130

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-ink">CNX / USD · OHLCV</h4>
            <StatusPill tone={active.c >= active.o ? 'success' : 'danger'}>
              {active.c >= active.o ? '+' : ''}
              {(active.c - active.o).toFixed(1)} ({active.d})
            </StatusPill>
          </div>
          <p className="mt-0.5 font-mono text-[11px] text-content-muted">
            O: {active.o} · H: {active.h} · L: {active.l} · C: {active.c} · Vol: {active.v}M
          </p>
        </div>
        <div className="flex gap-1.5">
          <PillBtn
            size="xs"
            variant={maOn ? 'brand' : 'secondary'}
            onClick={() => setMaOn((v) => !v)}
          >
            MA-7
          </PillBtn>
          <PillBtn
            size="xs"
            variant={volOn ? 'brand' : 'secondary'}
            onClick={() => setVolOn((v) => !v)}
          >
            Volume
          </PillBtn>
        </div>
      </div>

      <div className="rounded-lg border border-line/50 bg-surface-raised/40 p-3">
        <svg viewBox="0 0 420 185" className="h-auto w-full">
          {candles.map((c, i) => {
            const x = 34 + i * 58
            const up = c.c >= c.o
            const color = up ? 'rgb(var(--success))' : 'rgb(var(--danger))'
            const top = yOf(Math.max(c.o, c.c))
            const bot = yOf(Math.min(c.o, c.c))
            return (
              <g key={c.d} onMouseEnter={() => setIdx(i)} className="cursor-pointer">
                {idx === i && (
                  <rect
                    x={x - 18}
                    y={10}
                    width={36}
                    height={155}
                    rx={6}
                    fill="rgb(var(--brand))"
                    fillOpacity="0.09"
                  />
                )}
                {volOn && (
                  <rect
                    x={x - 9}
                    y={162 - c.v * 0.32}
                    width={18}
                    height={c.v * 0.32}
                    rx={2}
                    fill={color}
                    fillOpacity="0.25"
                  />
                )}
                <line x1={x} x2={x} y1={yOf(c.h)} y2={yOf(c.l)} stroke={color} strokeWidth="2" />
                <rect
                  x={x - 10}
                  y={top}
                  width={20}
                  height={Math.max(4, bot - top)}
                  rx={3}
                  fill={color}
                />
                <text
                  x={x}
                  y={179}
                  textAnchor="middle"
                  className="fill-content-subtle text-[10px] font-mono"
                >
                  {c.d}
                </text>
              </g>
            )
          })}
          {maOn && (
            <polyline
              fill="none"
              stroke="rgb(var(--brand))"
              strokeWidth="2"
              strokeDasharray="4 3"
              points={candles.map((c, i) => `${34 + i * 58},${yOf((c.o + c.c) / 2)}`).join(' ')}
            />
          )}
        </svg>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   5. INTERACTIVE RADAR / SPIDER CHART
   ========================================================================== */
function RadarChartWidget({ interactive = true }: { interactive?: boolean }) {
  const axes = ['Speed', 'Security', 'UX', 'Scale', 'Cost', 'Support']
  const [scoresA, setScoresA] = useState([88, 94, 86, 90, 78, 92])
  const scoresB = [72, 78, 80, 68, 84, 70]
  const [showCompare, setShowCompare] = useState(true)

  const pt = (i: number, val: number) => {
    const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2
    const r = (val / 100) * 72
    return [100 + Math.cos(angle) * r, 100 + Math.sin(angle) * r]
  }
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).join(',')).join(' ')

  return (
    <StageFrame className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-ink">Platform Benchmark Radar</h4>
        <PillBtn
          size="xs"
          variant={showCompare ? 'brand' : 'secondary'}
          onClick={() => setShowCompare((v) => !v)}
        >
          {showCompare ? 'Hide Baseline' : 'Compare Baseline'}
        </PillBtn>
      </div>
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <svg viewBox="0 0 200 200" className="mx-auto h-48 w-48">
          {[25, 50, 75, 100].map((r) => (
            <polygon
              key={r}
              points={axes.map((_, i) => pt(i, r).join(',')).join(' ')}
              fill="none"
              stroke="rgb(var(--line))"
              strokeOpacity="0.7"
            />
          ))}
          {showCompare && (
            <polygon
              points={poly(scoresB)}
              fill="rgb(var(--content-subtle))"
              fillOpacity="0.16"
              stroke="rgb(var(--content-subtle))"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          )}
          <polygon
            points={poly(scoresA)}
            fill="rgb(var(--brand))"
            fillOpacity="0.26"
            stroke="rgb(var(--brand))"
            strokeWidth="2.2"
          />
          {axes.map((a, i) => {
            const [x, y] = pt(i, 118)
            return (
              <text
                key={a}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-content-muted text-[9px] font-medium"
              >
                {a}
              </text>
            )
          })}
        </svg>
        <div className="space-y-2">
          {axes.map((axis, i) => (
            <div key={axis} className="space-y-0.5">
              <div className="flex justify-between text-xs">
                <span className="text-content-muted">{axis}</span>
                <span className="font-mono font-semibold text-ink">{scoresA[i]}%</span>
              </div>
              {interactive && (
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={scoresA[i]}
                  onChange={(e) =>
                    setScoresA((prev) =>
                      prev.map((v, idx) => (idx === i ? Number(e.target.value) : v)),
                    )
                  }
                  className="w-full accent-brand"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   6. HEATMAP MATRIX
   ========================================================================== */
function HeatmapWidget({
  initialPalette = 'brand',
}: {
  initialPalette?: 'brand' | 'emerald' | 'thermal'
}) {
  const [palette, setPalette] = useState<'brand' | 'emerald' | 'thermal'>(initialPalette)
  const [selected, setSelected] = useState<{ d: string; h: string; v: number }>({
    d: 'Thu',
    h: '14:00',
    v: 92,
  })
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const hours = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00']
  const matrix = [
    [24, 52, 68, 74, 62, 41, 18],
    [32, 64, 82, 86, 70, 48, 22],
    [28, 58, 79, 88, 76, 52, 26],
    [35, 71, 88, 92, 84, 55, 31],
    [22, 48, 65, 72, 54, 30, 14],
  ]
  const colorFor = (v: number) => {
    const alpha = Math.max(0.12, v / 100)
    if (palette === 'emerald') return `rgba(22, 163, 106, ${alpha})`
    if (palette === 'thermal')
      return v > 75 ? `rgba(215, 56, 70, ${alpha})` : `rgba(217, 144, 20, ${alpha})`
    return `rgba(18, 128, 207, ${alpha})`
  }

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">API Traffic Density Heatmap</h4>
          <p className="text-xs text-content-muted">
            {selected.d} @ {selected.h} —{' '}
            <strong className="font-mono text-ink">{selected.v} req/s</strong>
          </p>
        </div>
        <div className="flex gap-1.5">
          {(['brand', 'emerald', 'thermal'] as const).map((p) => (
            <PillBtn
              key={p}
              size="xs"
              variant={palette === p ? 'brand' : 'secondary'}
              onClick={() => setPalette(p)}
            >
              {p}
            </PillBtn>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[380px] grid-cols-8 gap-1.5 text-center text-[10px] font-mono">
          <div />
          {hours.map((h) => (
            <div key={h} className="text-content-subtle">
              {h}
            </div>
          ))}
          {days.map((d, r) => (
            <div key={d} className="contents">
              <div className="flex items-center text-xs font-medium text-content-muted">{d}</div>
              {hours.map((h, c) => {
                const v = matrix[r][c]
                const active = selected.d === d && selected.h === h
                return (
                  <button
                    key={`${d}-${h}`}
                    type="button"
                    onClick={() => setSelected({ d, h, v })}
                    style={{ backgroundColor: colorFor(v) }}
                    className={cn(
                      'h-8 rounded-md font-semibold text-white transition-transform hover:scale-105',
                      active && 'ring-2 ring-ink',
                    )}
                  >
                    {v}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   7. CONVERSION FUNNEL CHART
   ========================================================================== */
function FunnelChartWidget({ quarter = 'Q4' }: { quarter?: 'Q3' | 'Q4' }) {
  const [q, setQ] = useState<'Q3' | 'Q4'>(quarter)
  const data =
    q === 'Q4'
      ? [
          { stage: 'Website Visitors', count: 18400 },
          { stage: 'Product Signups', count: 6420 },
          { stage: 'Activated Teams', count: 3180 },
          { stage: 'SQL Opportunities', count: 1120 },
          { stage: 'Closed Won', count: 418 },
        ]
      : [
          { stage: 'Website Visitors', count: 15200 },
          { stage: 'Product Signups', count: 4890 },
          { stage: 'Activated Teams', count: 2210 },
          { stage: 'SQL Opportunities', count: 840 },
          { stage: 'Closed Won', count: 295 },
        ]
  const max = data[0].count

  return (
    <StageFrame className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-ink">Revenue Conversion Funnel</h4>
          <p className="text-xs text-content-muted">
            End-to-end conversion:{' '}
            <strong className="font-mono text-success">
              {((data[4].count / max) * 100).toFixed(2)}%
            </strong>
          </p>
        </div>
        <div className="flex gap-1.5">
          <PillBtn
            size="xs"
            variant={q === 'Q3' ? 'brand' : 'secondary'}
            onClick={() => setQ('Q3')}
          >
            Q3
          </PillBtn>
          <PillBtn
            size="xs"
            variant={q === 'Q4' ? 'brand' : 'secondary'}
            onClick={() => setQ('Q4')}
          >
            Q4
          </PillBtn>
        </div>
      </div>
      <div className="space-y-2.5">
        {data.map((row, i) => {
          const pct = (row.count / max) * 100
          const stepConv = i === 0 ? 100 : Math.round((row.count / data[i - 1].count) * 100)
          return (
            <div key={row.stage} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink">{row.stage}</span>
                <span className="font-mono text-content-muted">
                  {row.count.toLocaleString()}{' '}
                  {i > 0 && <span className="text-brand">({stepConv}% step)</span>}
                </span>
              </div>
              <div className="h-6 w-full overflow-hidden rounded-lg bg-line/40">
                <div
                  className="flex h-full items-center rounded-lg bg-brand-gradient px-2.5 text-[11px] font-mono font-semibold text-white transition-all duration-slow"
                  style={{ width: `${Math.max(12, pct)}%` }}
                >
                  {pct.toFixed(1)}%
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   8. RADIAL GAUGE & SPEEDOMETER
   ========================================================================== */
function RadialGaugeWidget({
  initial = 84,
  label = 'SLA Uptime Health',
}: {
  initial?: number
  label?: string
}) {
  const [val, setVal] = useState(initial)
  const tone = val >= 80 ? 'success' : val >= 55 ? 'warning' : 'danger'
  const stroke =
    val >= 80 ? 'rgb(var(--success))' : val >= 55 ? 'rgb(var(--warning))' : 'rgb(var(--danger))'
  const arc = 251.2
  const dash = (val / 100) * arc

  return (
    <StageFrame className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-ink">{label}</h4>
        <StatusPill tone={tone} dot>
          {val >= 80 ? 'Optimal' : val >= 55 ? 'Watch' : 'Critical'}
        </StatusPill>
      </div>
      <div className="flex flex-col items-center gap-3">
        <svg viewBox="0 0 200 120" className="h-32 w-56">
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgb(var(--line))"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={stroke}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${arc}`}
            className="transition-all duration-slow"
          />
          <text
            x="100"
            y="88"
            textAnchor="middle"
            className="fill-ink font-mono text-3xl font-bold"
          >
            {val}%
          </text>
          <text x="100" y="108" textAnchor="middle" className="fill-content-muted text-[11px]">
            Target ≥ 85%
          </text>
        </svg>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-full max-w-xs accent-brand"
        />
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   9. KPI SPARKLINE GRID
   ========================================================================== */
function SparklineGridWidget({ liveInit = false }: { liveInit?: boolean }) {
  const [live, setLive] = useState(liveInit)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => setTick((t) => t + 1), 1200)
    return () => window.clearInterval(id)
  }, [live])

  const cards = [
    {
      label: 'Net Revenue',
      val: `$${(482 + (tick % 7) * 3).toFixed(0)}k`,
      delta: '+14.2%',
      tone: 'success' as const,
      pts: [20, 26, 24, 34, 38, 46, 52 + (tick % 6)],
    },
    {
      label: 'Active Workspaces',
      val: `${(14280 + tick * 12).toLocaleString()}`,
      delta: '+8.9%',
      tone: 'brand' as const,
      pts: [30, 32, 35, 34, 41, 45, 49],
    },
    {
      label: 'P95 API Latency',
      val: `${38 + (tick % 5)}ms`,
      delta: '-11%',
      tone: 'success' as const,
      pts: [58, 52, 49, 44, 42, 40, 38],
    },
    {
      label: 'Churn Risk ARR',
      val: `$${(19.4 - (tick % 3) * 0.4).toFixed(1)}k`,
      delta: '-2.1%',
      tone: 'warning' as const,
      pts: [26, 24, 28, 22, 21, 20, 19],
    },
  ]

  return (
    <StageFrame className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-ink">Executive Sparkline KPIs</h4>
        <PillBtn
          size="xs"
          variant={live ? 'success' : 'secondary'}
          onClick={() => setLive((v) => !v)}
        >
          {live ? '● Live Streaming' : 'Start Live Stream'}
        </PillBtn>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-line/60 bg-surface-raised/55 p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-content-muted">{c.label}</span>
              <StatusPill tone={c.tone}>{c.delta}</StatusPill>
            </div>
            <div className="mt-2 flex items-end justify-between gap-3">
              <span className="font-mono text-xl font-bold text-ink">{c.val}</span>
              <svg viewBox="0 0 100 32" className="h-8 w-24">
                <polyline
                  fill="none"
                  stroke="rgb(var(--brand))"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={c.pts.map((p, i) => `${(i / 6) * 100},${30 - (p / 65) * 26}`).join(' ')}
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   10. TREEMAP DRILL-DOWN CHART
   ========================================================================== */
function TreemapWidget() {
  const [drill, setDrill] = useState<string | null>(null)
  const root = [
    {
      id: 'cloud',
      label: 'Cloud Platform',
      share: 44,
      val: '$1.42M',
      tone: 'bg-brand/85',
      children: [
        { label: 'Compute', val: '$680k', share: 48 },
        { label: 'Databases', val: '$490k', share: 34 },
        { label: 'Edge CDN', val: '$250k', share: 18 },
      ],
    },
    {
      id: 'crm',
      label: 'CRM Suite',
      share: 28,
      val: '$910k',
      tone: 'bg-sky-500/80',
      children: [
        { label: 'Pipeline Pro', val: '$540k', share: 59 },
        { label: 'CPQ Billing', val: '$370k', share: 41 },
      ],
    },
    {
      id: 'erp',
      label: 'ERP Ops',
      share: 18,
      val: '$580k',
      tone: 'bg-emerald-500/80',
      children: [
        { label: 'Inventory', val: '$350k', share: 60 },
        { label: 'Procurement', val: '$230k', share: 40 },
      ],
    },
    {
      id: 'ai',
      label: 'AI Copilot',
      share: 10,
      val: '$320k',
      tone: 'bg-purple-500/80',
      children: [
        { label: 'Analytics Agent', val: '$210k', share: 66 },
        { label: 'Support Bot', val: '$110k', share: 34 },
      ],
    },
  ]
  const active = root.find((r) => r.id === drill)

  return (
    <StageFrame className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-ink">
            {active ? `Treemap / ${active.label}` : 'ARR Product Treemap (Click to Drill Down)'}
          </h4>
          <p className="text-xs text-content-muted">Total Portfolio: $3.23M ARR</p>
        </div>
        {active && (
          <PillBtn size="xs" variant="secondary" onClick={() => setDrill(null)}>
            ← Back to Portfolio
          </PillBtn>
        )}
      </div>

      {active ? (
        <div className="grid grid-cols-12 gap-2">
          {active.children.map((ch) => (
            <div
              key={ch.label}
              className={cn(
                'col-span-6 flex min-h-[110px] flex-col justify-between rounded-xl p-4 text-white shadow-card',
                active.tone,
              )}
            >
              <span className="text-xs font-medium opacity-90">{ch.label}</span>
              <div>
                <p className="font-mono text-lg font-bold">{ch.val}</p>
                <p className="text-[11px] opacity-80">
                  {ch.share}% of {active.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-2">
          {root.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDrill(item.id)}
              className={cn(
                'flex min-h-[100px] flex-col justify-between rounded-xl p-4 text-left text-white shadow-card transition-transform hover:scale-[1.01]',
                item.tone,
                i === 0
                  ? 'col-span-12 sm:col-span-7'
                  : i === 1
                    ? 'col-span-12 sm:col-span-5'
                    : 'col-span-6',
              )}
            >
              <span className="text-xs font-semibold opacity-95">{item.label}</span>
              <div>
                <p className="font-mono text-lg font-bold">{item.val}</p>
                <p className="text-[11px] opacity-85">
                  {item.share}% share · Click to drill down →
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </StageFrame>
  )
}

/* ==========================================================================
   11. SCATTER & BUBBLE PLOT
   ========================================================================== */
function ScatterBubbleWidget() {
  const [cluster, setCluster] = useState<'All' | 'Enterprise' | 'Mid-Market'>('All')
  const [selected, setSelected] = useState('Acme Corp')
  const points = [
    { name: 'Acme Corp', x: 82, y: 88, r: 16, seg: 'Enterprise', arr: '$142k' },
    { name: 'Northwind', x: 68, y: 74, r: 13, seg: 'Enterprise', arr: '$98k' },
    { name: 'Juniper Foods', x: 44, y: 64, r: 10, seg: 'Mid-Market', arr: '$54k' },
    { name: 'Cedar & Pine', x: 30, y: 42, r: 8, seg: 'Mid-Market', arr: '$31k' },
    { name: 'Vertex Labs', x: 76, y: 52, r: 12, seg: 'Enterprise', arr: '$86k' },
    { name: 'Helios Cloud', x: 58, y: 86, r: 14, seg: 'Enterprise', arr: '$118k' },
  ]
  const visible = cluster === 'All' ? points : points.filter((p) => p.seg === cluster)
  const active = visible.find((p) => p.name === selected) ?? visible[0]

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">Account Health vs. Expansion Potential</h4>
          <p className="text-xs text-content-muted">
            {active.name} · {active.seg} · ARR{' '}
            <strong className="font-mono text-ink">{active.arr}</strong> (Adoption {active.x}%, NPS{' '}
            {active.y})
          </p>
        </div>
        <div className="flex gap-1.5">
          {(['All', 'Enterprise', 'Mid-Market'] as const).map((c) => (
            <PillBtn
              key={c}
              size="xs"
              variant={cluster === c ? 'brand' : 'secondary'}
              onClick={() => setCluster(c)}
            >
              {c}
            </PillBtn>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-line/50 bg-surface-raised/40 p-2">
        <svg viewBox="0 0 400 180" className="h-auto w-full">
          <line
            x1={200}
            x2={200}
            y1={12}
            y2={165}
            stroke="rgb(var(--line))"
            strokeDasharray="4 4"
          />
          <line x1={20} x2={385} y1={90} y2={90} stroke="rgb(var(--line))" strokeDasharray="4 4" />
          {visible.map((p) => {
            const cx = 30 + (p.x / 100) * 340
            const cy = 160 - (p.y / 100) * 140
            const isSel = active.name === p.name
            return (
              <g key={p.name} onClick={() => setSelected(p.name)} className="cursor-pointer">
                <circle
                  cx={cx}
                  cy={cy}
                  r={p.r}
                  fill={p.seg === 'Enterprise' ? 'rgb(var(--brand))' : 'rgb(var(--success))'}
                  fillOpacity={isSel ? 0.85 : 0.48}
                  stroke={isSel ? 'rgb(var(--ink))' : 'white'}
                  strokeWidth={isSel ? 2.5 : 1.2}
                />
              </g>
            )
          })}
        </svg>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   12. ENTERPRISE GANTT PROJECT TIMELINE (Inspired by image_8eec43.png)
   ========================================================================== */
function GanttChartWidget({ showBaselineInit = true }: { showBaselineInit?: boolean }) {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      name: 'Architecture & Spec',
      start: 0,
      dur: 3,
      progress: 100,
      owner: 'A. Patel',
      dep: null as number | null,
    },
    {
      id: 2,
      name: 'Design System Tokens',
      start: 2,
      dur: 4,
      progress: 85,
      owner: 'R. Verma',
      dep: 1,
    },
    {
      id: 3,
      name: 'Core Grid & Charts',
      start: 5,
      dur: 5,
      progress: 60,
      owner: 'S. Bokhani',
      dep: 2,
    },
    { id: 4, name: 'QA & Release', start: 9, dur: 3, progress: 20, owner: 'M. Shah', dep: 3 },
  ])
  const [showBaseline, setShowBaseline] = useState(showBaselineInit)
  const [newName, setNewName] = useState('')
  const days = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12']

  const addTask = () => {
    if (!newName.trim()) return
    const nextId = tasks.length + 1
    setTasks((prev) => [
      ...prev,
      {
        id: nextId,
        name: newName.trim(),
        start: 6,
        dur: 4,
        progress: 10,
        owner: 'Team',
        dep: prev[prev.length - 1]?.id ?? null,
      },
    ])
    setNewName('')
  }

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">Release Gantt Timeline</h4>
          <p className="text-xs text-content-muted">
            Click any bar to advance completion +15% · Toggle baseline &amp; add milestones
          </p>
        </div>
        <PillBtn
          size="xs"
          variant={showBaseline ? 'brand' : 'secondary'}
          onClick={() => setShowBaseline((v) => !v)}
        >
          {showBaseline ? 'Baseline On' : 'Baseline Off'}
        </PillBtn>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line/60">
        <div className="min-w-[540px]">
          <div className="grid grid-cols-12 border-b border-line/60 bg-surface-raised/70 text-[10px] font-mono text-content-muted">
            <div className="col-span-4 border-r border-line/50 px-3 py-2 font-semibold text-ink">
              Task &amp; Owner
            </div>
            <div className="col-span-8 grid grid-cols-12">
              {days.map((d) => (
                <div key={d} className="border-r border-line/30 py-2 text-center last:border-0">
                  {d}
                </div>
              ))}
            </div>
          </div>
          {tasks.map((t) => (
            <div
              key={t.id}
              className="grid grid-cols-12 items-center border-b border-line/40 last:border-0 hover:bg-brand-soft/15"
            >
              <div className="col-span-4 flex items-center justify-between gap-2 border-r border-line/50 px-3 py-2.5 text-xs">
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">
                    {t.id}. {t.name}
                  </p>
                  <p className="text-[10px] text-content-subtle">
                    {t.owner} · {t.progress}%
                  </p>
                </div>
                {t.dep && (
                  <span className="rounded bg-surface-raised px-1.5 py-0.5 font-mono text-[9px] text-content-muted">
                    ←#{t.dep}
                  </span>
                )}
              </div>
              <div className="col-span-8 relative h-11 px-1">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setTasks((prev) =>
                      prev.map((x) =>
                        x.id === t.id
                          ? {
                              ...x,
                              progress: x.progress >= 100 ? 15 : Math.min(100, x.progress + 15),
                            }
                          : x,
                      ),
                    )
                  }
                  onKeyDown={(e) =>
                    e.key === 'Enter' &&
                    setTasks((prev) =>
                      prev.map((x) =>
                        x.id === t.id
                          ? {
                              ...x,
                              progress: x.progress >= 100 ? 15 : Math.min(100, x.progress + 15),
                            }
                          : x,
                      ),
                    )
                  }
                  style={{ left: `${(t.start / 12) * 100}%`, width: `${(t.dur / 12) * 100}%` }}
                  className="absolute top-2 h-5 cursor-pointer overflow-hidden rounded-pill bg-brand/25 ring-1 ring-brand/40 transition-all hover:brightness-110"
                >
                  <div
                    className="h-full rounded-pill bg-brand-gradient transition-all duration-base"
                    style={{ width: `${t.progress}%` }}
                  />
                </div>
                {showBaseline && (
                  <div
                    style={{
                      left: `${(t.start / 12) * 100}%`,
                      width: `${((t.dur + 0.6) / 12) * 100}%`,
                    }}
                    className="pointer-events-none absolute bottom-1.5 h-1 rounded-pill bg-content-subtle/35"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <GlassInput
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add milestone task..."
          className="max-w-xs !h-8 text-xs"
        />
        <PillBtn size="xs" variant="brand" onClick={addTask}>
          + Add Task
        </PillBtn>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   13. INTERACTIVE PIVOT TABLE (Inspired by image_8eec43.png)
   ========================================================================== */
function PivotTableWidget() {
  const [agg, setAgg] = useState<'sum' | 'avg' | 'count'>('sum')
  const [expanded, setExpanded] = useState<string | null>('West')
  const raw = [
    { region: 'East', city: 'New York', y2025: 190, y2026: 280 },
    { region: 'North', city: 'Chicago', y2025: 240, y2026: 265 },
    { region: 'South', city: 'Austin', y2025: 160, y2026: 205 },
    { region: 'West', city: 'San Francisco', y2025: 260, y2026: 190 },
    { region: 'West', city: 'Seattle', y2025: 160, y2026: 120 },
  ]
  const regions = ['East', 'North', 'South', 'West']
  const calc = (arr: number[]) =>
    agg === 'sum'
      ? arr.reduce((a, b) => a + b, 0)
      : agg === 'avg'
        ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)
        : arr.length

  const grand25 = calc(raw.map((r) => r.y2025))
  const grand26 = calc(raw.map((r) => r.y2026))

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">Regional Revenue Pivot Table</h4>
          <p className="text-xs text-content-muted">
            Click a region to drill down into cities · Switch aggregation dynamically
          </p>
        </div>
        <div className="flex gap-1.5">
          {(['sum', 'avg', 'count'] as const).map((m) => (
            <PillBtn
              key={m}
              size="xs"
              variant={agg === m ? 'brand' : 'secondary'}
              onClick={() => setAgg(m)}
            >
              {m.toUpperCase()}
            </PillBtn>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line/60">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-line/60 bg-surface-raised/70 text-content-muted">
              <th className="px-4 py-2.5 font-semibold text-ink">Region / City</th>
              <th className="px-4 py-2.5 text-right font-mono font-semibold">2025</th>
              <th className="px-4 py-2.5 text-right font-mono font-semibold">2026</th>
              <th className="px-4 py-2.5 text-right font-mono font-semibold text-brand">
                Grand Total
              </th>
            </tr>
          </thead>
          <tbody>
            {regions.map((reg) => {
              const items = raw.filter((r) => r.region === reg)
              const v25 = calc(items.map((x) => x.y2025))
              const v26 = calc(items.map((x) => x.y2026))
              const open = expanded === reg
              return (
                <tr key={reg} className="contents">
                  <tr
                    onClick={() => setExpanded(open ? null : reg)}
                    className="cursor-pointer border-b border-line/40 transition-colors hover:bg-brand-soft/25"
                  >
                    <td className="px-4 py-2.5 font-semibold text-ink">
                      <span className="mr-2 font-mono text-brand">{open ? '▾' : '▸'}</span>
                      {reg}{' '}
                      <span className="text-[10px] font-normal text-content-subtle">
                        ({items.length})
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-content">{v25}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-content">{v26}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-ink">
                      {agg === 'count' ? items.length : v25 + v26}
                    </td>
                  </tr>
                  {open &&
                    items.map((it) => (
                      <tr
                        key={it.city}
                        className="border-b border-line/30 bg-surface-raised/40 text-content-muted"
                      >
                        <td className="py-2 pl-9 pr-4">↳ {it.city}</td>
                        <td className="px-4 py-2 text-right font-mono">{it.y2025}</td>
                        <td className="px-4 py-2 text-right font-mono">{it.y2026}</td>
                        <td className="px-4 py-2 text-right font-mono">{it.y2025 + it.y2026}</td>
                      </tr>
                    ))}
                </tr>
              )
            })}
            <tr className="bg-brand-soft/35 font-semibold text-ink">
              <td className="px-4 py-2.5">Grand Total</td>
              <td className="px-4 py-2.5 text-right font-mono">{grand25}</td>
              <td className="px-4 py-2.5 text-right font-mono">{grand26}</td>
              <td className="px-4 py-2.5 text-right font-mono text-brand">
                {agg === 'count' ? raw.length : grand25 + grand26}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   14. INTERACTIVE RESOURCE SCHEDULER (Inspired by image_8eec43.png)
   ========================================================================== */
function SchedulerWidget() {
  const [view, setView] = useState<'week' | 'day'>('week')
  const [events, setEvents] = useState([
    { id: 'e1', day: 'Mon', slot: '09:00', title: 'Design Review', tone: 'bg-brand text-white' },
    { id: 'e2', day: 'Tue', slot: '10:00', title: 'Client Call', tone: 'bg-purple-600 text-white' },
    {
      id: 'e3',
      day: 'Wed',
      slot: '09:00',
      title: 'Team Standup',
      tone: 'bg-emerald-600 text-white',
    },
  ])
  const [dragEventId, setDragEventId] = useState<string | null>(null)
  const [overCell, setOverCell] = useState<string | null>(null)
  const days = view === 'week' ? ['Mon', 'Tue', 'Wed'] : ['Mon']
  const slots = ['09:00', '10:00', '11:00']

  const toggleSlot = (day: string, slot: string) => {
    const existing = events.find((e) => e.day === day && e.slot === slot)
    if (existing) {
      setEvents((prev) => prev.filter((e) => e.id !== existing.id))
    } else {
      setEvents((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          day,
          slot,
          title: `Sprint Sync (${slot})`,
          tone: 'bg-brand-gradient text-white',
        },
      ])
    }
  }

  const moveEvent = (day: string, slot: string) => {
    if (!dragEventId) return
    setEvents((prev) => prev.map((e) => (e.id === dragEventId ? { ...e, day, slot } : e)))
    setDragEventId(null)
    setOverCell(null)
  }

  return (
    <StageFrame className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-ink">Team Calendar Scheduler</h4>
          <p className="text-xs text-content-muted">
            Drag events to reschedule across slots · Click empty slot to book
          </p>
        </div>
        <div className="flex gap-1.5">
          <PillBtn
            size="xs"
            variant={view === 'week' ? 'brand' : 'secondary'}
            onClick={() => setView('week')}
          >
            Week
          </PillBtn>
          <PillBtn
            size="xs"
            variant={view === 'day' ? 'brand' : 'secondary'}
            onClick={() => setView('day')}
          >
            Day
          </PillBtn>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line/60">
        <div className={cn('grid min-w-[360px]', view === 'week' ? 'grid-cols-4' : 'grid-cols-2')}>
          <div className="border-b border-r border-line/50 bg-surface-raised/70 p-2.5 text-xs font-semibold text-content-muted">
            Time
          </div>
          {days.map((d) => (
            <div
              key={d}
              className="border-b border-r border-line/50 bg-surface-raised/70 p-2.5 text-xs font-semibold text-ink last:border-r-0"
            >
              {d}
            </div>
          ))}
          {slots.map((slot) => (
            <div key={slot} className="contents">
              <div className="border-b border-r border-line/40 p-2.5 font-mono text-xs text-content-muted last:border-b-0">
                {slot}
              </div>
              {days.map((day) => {
                const cellKey = `${day}-${slot}`
                const ev = events.find((e) => e.day === day && e.slot === slot)
                return (
                  <div
                    key={cellKey}
                    onClick={() => toggleSlot(day, slot)}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setOverCell(cellKey)
                    }}
                    onDragLeave={() => setOverCell((c) => (c === cellKey ? null : c))}
                    onDrop={(e) => {
                      e.preventDefault()
                      moveEvent(day, slot)
                    }}
                    className={cn(
                      'min-h-[54px] cursor-pointer border-b border-r border-line/40 p-1.5 text-left transition-all duration-200 last:border-r-0',
                      overCell === cellKey
                        ? 'bg-brand-soft/45 ring-2 ring-inset ring-brand/40'
                        : 'hover:bg-brand-soft/20',
                    )}
                  >
                    {ev ? (
                      <motion.div
                        layout
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        draggable
                        onDragStart={(e) => {
                          e.stopPropagation()
                          setDragEventId(ev.id)
                        }}
                        onDragEnd={() => {
                          setDragEventId(null)
                          setOverCell(null)
                        }}
                        className={cn(
                          'cursor-grab rounded-md px-2 py-1.5 text-[11px] font-medium shadow-sm active:cursor-grabbing',
                          ev.tone,
                          dragEventId === ev.id && 'opacity-55 scale-95',
                        )}
                      >
                        ⋮⋮ {ev.title}
                      </motion.div>
                    ) : (
                      <span className="text-[10px] text-content-subtle opacity-60">+ Book</span>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </StageFrame>
  )
}

/* ==========================================================================
   EXPORTED MULTI-VARIATION MAP (7 interactive variations per component!)
   ========================================================================== */
function makeVizSet(
  compName: string,
  slug: string,
  items: {
    id: string
    title: string
    description: string
    render: () => JSX.Element
    propsSnippet: string
  }[],
): PreviewDef[] {
  return items.map((it) => ({
    id: it.id,
    title: it.title,
    description: it.description,
    render: it.render,
    code: `import { ${compName} } from '@/components/ui/${slug}'\n\nexport function ${it.id.replace(/[^a-zA-Z0-9]/g, '')}Example() {\n  return (\n    <${compName}\n      ${it.propsSnippet}\n    />\n  )\n}`,
  }))
}

export const dataVizPreviewMap: Record<string, PreviewDef[]> = {
  'line-area-chart': makeVizSet('LineAreaChart', 'line-area-chart', [
    {
      id: 'SmoothArea',
      title: 'Interactive Area',
      description: 'Gradient area fill with crosshair tooltips and timeframe zoom.',
      render: () => <LineAreaChartWidget mode="area" />,
      propsSnippet: 'variant="area" timeframe="90D" interactiveTooltip',
    },
    {
      id: 'YoYCompare',
      title: 'YoY Comparison',
      description: 'Overlay current period against prior year baseline.',
      render: () => <LineAreaChartWidget mode="area" compare title="Revenue vs. Prior Year" />,
      propsSnippet: 'variant="area" compareBaseline showLegend',
    },
    {
      id: 'BenchmarkLine',
      title: 'Target Benchmark',
      description: 'Crisp line plot with dashed quota benchmark overlay.',
      render: () => <LineAreaChartWidget mode="line" showBenchmark title="MRR vs. Quota" />,
      propsSnippet: 'variant="line" benchmark={95000} benchmarkLabel="Target $95k"',
    },
    {
      id: 'SteppedSeries',
      title: 'Stepped Rate Curve',
      description: 'Discrete stepped transitions for pricing tiers or SLA states.',
      render: () => <LineAreaChartWidget mode="line" stepped title="Compute Cluster Capacity" />,
      propsSnippet: 'variant="line" stepped strokeWidth={2.6}',
    },
    {
      id: 'LiveTelemetry',
      title: 'Live Streaming Feed',
      description: 'Real-time rolling metric stream with pause/resume control.',
      render: () => <LineAreaChartWidget mode="area" live title="Live Throughput (req/s)" />,
      propsSnippet: 'variant="area" streaming intervalMs={1100}',
    },
    {
      id: 'CompactWidget',
      title: 'Compact Dashboard Tile',
      description: 'Space-efficient chart for dense executive bento grids.',
      render: () => <LineAreaChartWidget mode="area" compact title="Daily Active Teams" />,
      propsSnippet: 'variant="area" compact height={150}',
    },
    {
      id: 'DualKPIHeader',
      title: 'Executive KPI + Chart',
      description: 'Paired summary stats above an interactive area trend.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="ARR" value="$1.58M" delta="+24.8%" tone="success" />
            <MiniStat label="Net Retention" value="118%" delta="+4.2%" tone="brand" />
            <MiniStat label="Payback" value="7.4 mo" delta="-1.1 mo" tone="success" />
          </div>
          <LineAreaChartWidget mode="area" compare compact />
        </div>
      ),
      propsSnippet: 'variant="area" compareBaseline headerStats',
    },
  ]),
  'bar-column-chart': makeVizSet('BarColumnChart', 'bar-column-chart', [
    {
      id: 'GroupedColumns',
      title: 'Grouped Columns',
      description: 'Side-by-side Enterprise vs. Mid-Market comparison with click selection.',
      render: () => <BarChartWidget />,
      propsSnippet: 'mode="grouped" interactiveSelection',
    },
    {
      id: 'StackedColumns',
      title: 'Stacked Breakdown',
      description: 'Cumulative stacked revenue across 3 customer segments.',
      render: () => <BarChartWidget initialStacked title="Stacked Segment Mix" />,
      propsSnippet: 'mode="stacked" segments={["enterprise", "midMarket", "smb"]}',
    },
    {
      id: 'HorizontalBars',
      title: 'Horizontal Ranking',
      description: 'Horizontal proportion bars ideal for long category labels.',
      render: () => <BarChartWidget horizontal title="Regional Share Breakdown" />,
      propsSnippet: 'orientation="horizontal" showTotals',
    },
    {
      id: 'QuotaOverlay',
      title: 'With Quota Line',
      description: 'Grouped bars with dashed quarterly target threshold.',
      render: () => <BarChartWidget showTarget title="Sales Attainment vs. Quota" />,
      propsSnippet: 'mode="grouped" targetLine={120}',
    },
    {
      id: 'StackedQuota',
      title: 'Stacked + Quota',
      description: 'Combined cumulative stacks against target attainment.',
      render: () => <BarChartWidget initialStacked showTarget title="Total Bookings vs. Plan" />,
      propsSnippet: 'mode="stacked" targetLine={120}',
    },
    {
      id: 'CompactBars',
      title: 'Compact Report Card',
      description: 'Dense horizontal bars paired with live variance badges.',
      render: () => <BarChartWidget horizontal showTarget title="Pipeline Velocity" />,
      propsSnippet: 'orientation="horizontal" compact',
    },
  ]),
  'donut-pie-chart': makeVizSet('DonutPieChart', 'donut-pie-chart', [
    {
      id: 'InteractiveDonut',
      title: 'Interactive Donut',
      description: 'Hover slices for live center KPI readout and click legend to filter.',
      render: () => <DonutPieWidget initialKind="donut" />,
      propsSnippet: 'variant="donut" interactiveLegend',
    },
    {
      id: 'SolidPie',
      title: 'Classic Pie Mode',
      description: 'Full-wedge pie visualization with toggleable segments.',
      render: () => <DonutPieWidget initialKind="pie" title="Traffic Acquisition Mix" />,
      propsSnippet: 'variant="pie" interactiveLegend',
    },
    {
      id: 'LiveEditableDonut',
      title: 'Live What-If Sliders',
      description: 'Adjust slice weights in real time to simulate budget allocation.',
      render: () => (
        <DonutPieWidget initialKind="donut" editable title="Budget Allocation Simulator" />
      ),
      propsSnippet: 'variant="donut" editableSliders',
    },
    {
      id: 'EditablePie',
      title: 'Editable Pie Mix',
      description: 'Dynamic solid pie with live slider recalculation.',
      render: () => <DonutPieWidget initialKind="pie" editable title="Department Split" />,
      propsSnippet: 'variant="pie" editableSliders',
    },
    {
      id: 'DonutWithMetrics',
      title: 'Donut + Summary KPIs',
      description: 'Paired executive tiles with interactive donut breakdown.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <MiniStat label="Monthly Cloud" value="$100k" delta="-6.4%" tone="success" />
            <MiniStat label="Forecast" value="$108k" delta="+8.0%" tone="warning" />
          </div>
          <DonutPieWidget initialKind="donut" />
        </div>
      ),
      propsSnippet: 'variant="donut" showSummaryRow',
    },
    {
      id: 'CompactLegendDonut',
      title: 'Operations Allocation',
      description: 'Compact donut chart styled for ERP resource tracking.',
      render: () => <DonutPieWidget initialKind="donut" title="Warehouse Capacity Allocation" />,
      propsSnippet: 'variant="donut" title="Warehouse Capacity"',
    },
  ]),
  'candlestick-chart': makeVizSet('CandlestickChart', 'candlestick-chart', [
    {
      id: 'FullOHLCV',
      title: 'OHLCV + Moving Avg',
      description: 'Hover candles for Open/High/Low/Close/Volume crosshair readout.',
      render: () => <CandlestickWidget showMA showVol />,
      propsSnippet: 'showMovingAverage showVolume',
    },
    {
      id: 'CleanPriceAction',
      title: 'Pure Price Action',
      description: 'Minimal candlestick plot without overlays.',
      render: () => <CandlestickWidget showMA={false} showVol={false} />,
      propsSnippet: 'showMovingAverage={false} showVolume={false}',
    },
    {
      id: 'VolumeFocus',
      title: 'Volume Profile Focus',
      description: 'Candles paired with color-coded volume histogram.',
      render: () => <CandlestickWidget showMA={false} showVol />,
      propsSnippet: 'showVolume',
    },
    {
      id: 'MovingAverageOnly',
      title: 'Trend MA-7 Overlay',
      description: 'Highlights short-term momentum against price action.',
      render: () => <CandlestickWidget showMA showVol={false} />,
      propsSnippet: 'showMovingAverage',
    },
    {
      id: 'TradingDeskCard',
      title: 'Desk Summary + Chart',
      description: 'Market header stats combined with interactive candles.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Last Price" value="$173.40" delta="+2.4%" tone="success" />
            <MiniStat label="24h High" value="$175.00" />
            <MiniStat label="24h Vol" value="78M" tone="brand" />
          </div>
          <CandlestickWidget />
        </div>
      ),
      propsSnippet: 'showTickerHeader showMovingAverage showVolume',
    },
    {
      id: 'CompactTicker',
      title: 'Compact Watchlist Plot',
      description: 'Compact financial chart for embedded portfolio panels.',
      render: () => <CandlestickWidget showMA showVol />,
      propsSnippet: 'compact showMovingAverage',
    },
  ]),
  'radar-chart': makeVizSet('RadarChart', 'radar-chart', [
    {
      id: 'LiveSliders',
      title: 'Interactive Polygon',
      description: 'Drag sliders to morph the 6-axis benchmark polygon live.',
      render: () => <RadarChartWidget interactive />,
      propsSnippet: 'interactive compareBaseline',
    },
    {
      id: 'ReadOnlyBenchmark',
      title: 'Static Score Overview',
      description: 'Clean executive radar comparison without sliders.',
      render: () => <RadarChartWidget interactive={false} />,
      propsSnippet: 'interactive={false} compareBaseline',
    },
    {
      id: 'VendorEval',
      title: 'Vendor SLA Scorecard',
      description: 'Compare supplier performance across 6 compliance axes.',
      render: () => <RadarChartWidget interactive />,
      propsSnippet: 'axes={["SLA", "Quality", "Lead Time", "Cost", "Docs", "Support"]}',
    },
    {
      id: 'TeamSkills',
      title: 'Engineering Skills Matrix',
      description: 'Interactive competency profile for team planning.',
      render: () => <RadarChartWidget interactive />,
      propsSnippet: 'interactive theme="brand"',
    },
    {
      id: 'ProductFit',
      title: 'Product Readiness',
      description: 'Visual launch readiness radar with baseline overlay.',
      render: () => <RadarChartWidget interactive />,
      propsSnippet: 'compareBaseline showPercentages',
    },
    {
      id: 'CompactRadar',
      title: 'Compact Audit Radar',
      description: 'Space-saving radar chart for governance dashboards.',
      render: () => <RadarChartWidget interactive={false} />,
      propsSnippet: 'compact interactive={false}',
    },
  ]),
  'heatmap-matrix': makeVizSet('HeatmapMatrix', 'heatmap-matrix', [
    {
      id: 'BrandScale',
      title: 'Liquid Brand Scale',
      description: 'Click any cell to inspect hourly API traffic density.',
      render: () => <HeatmapWidget initialPalette="brand" />,
      propsSnippet: 'palette="brand" interactive',
    },
    {
      id: 'EmeraldActivity',
      title: 'Emerald Contribution',
      description: 'GitHub-style emerald intensity scale for team activity.',
      render: () => <HeatmapWidget initialPalette="emerald" />,
      propsSnippet: 'palette="emerald" interactive',
    },
    {
      id: 'ThermalRisk',
      title: 'Thermal Risk Matrix',
      description: 'Amber-to-crimson intensity scale for incident hotspots.',
      render: () => <HeatmapWidget initialPalette="thermal" />,
      propsSnippet: 'palette="thermal" interactive',
    },
    {
      id: 'HeatmapWithKPI',
      title: 'Peak Load + Heatmap',
      description: 'Peak metrics paired with interactive traffic heatmap.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <MiniStat label="Peak Throughput" value="92 req/s" delta="Thu 14:00" tone="brand" />
            <MiniStat label="Avg Utilization" value="56%" tone="success" />
          </div>
          <HeatmapWidget initialPalette="brand" />
        </div>
      ),
      propsSnippet: 'palette="brand" showSummary',
    },
    {
      id: 'ShiftCoverage',
      title: 'Warehouse Shift Density',
      description: 'Visualize hourly staffing coverage across weekdays.',
      render: () => <HeatmapWidget initialPalette="emerald" />,
      propsSnippet: 'palette="emerald" domain="shifts"',
    },
    {
      id: 'ErrorDensity',
      title: 'Error Spike Matrix',
      description: 'Pinpoint latency and error clusters by day & hour.',
      render: () => <HeatmapWidget initialPalette="thermal" />,
      propsSnippet: 'palette="thermal" domain="errors"',
    },
  ]),
  'funnel-chart': makeVizSet('FunnelChart', 'funnel-chart', [
    {
      id: 'Q4Pipeline',
      title: 'Q4 Conversion Funnel',
      description: 'Interactive quarter switcher with step-by-step drop-off rates.',
      render: () => <FunnelChartWidget quarter="Q4" />,
      propsSnippet: 'quarter="Q4" showStepConversion',
    },
    {
      id: 'Q3Comparison',
      title: 'Q3 Historical Funnel',
      description: 'Compare prior quarter funnel efficiency.',
      render: () => <FunnelChartWidget quarter="Q3" />,
      propsSnippet: 'quarter="Q3" showStepConversion',
    },
    {
      id: 'FunnelWithStats',
      title: 'Funnel + Velocity KPIs',
      description: 'Combined sales velocity KPIs and conversion bars.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Avg Cycle" value="19 days" delta="-3d" tone="success" />
            <MiniStat label="Win Rate" value="37.3%" delta="+4.1%" tone="brand" />
            <MiniStat label="ACV" value="$28.4k" />
          </div>
          <FunnelChartWidget quarter="Q4" />
        </div>
      ),
      propsSnippet: 'quarter="Q4" showVelocityHeader',
    },
    {
      id: 'OnboardingFunnel',
      title: 'Product Onboarding',
      description: 'Track signup-to-activation progression.',
      render: () => <FunnelChartWidget quarter="Q4" />,
      propsSnippet: 'domain="onboarding"',
    },
    {
      id: 'CheckoutFunnel',
      title: 'Checkout Drop-off',
      description: 'Identify cart abandonment stages in real time.',
      render: () => <FunnelChartWidget quarter="Q3" />,
      propsSnippet: 'domain="checkout"',
    },
    {
      id: 'RecruitingFunnel',
      title: 'Hiring Pipeline',
      description: 'Applicant-to-offer funnel breakdown.',
      render: () => <FunnelChartWidget quarter="Q4" />,
      propsSnippet: 'domain="recruiting"',
    },
  ]),
  'radial-gauge': makeVizSet('RadialGauge', 'radial-gauge', [
    {
      id: 'OptimalGauge',
      title: 'Optimal SLA (84%)',
      description: 'Drag slider to test dynamic threshold color transitions.',
      render: () => <RadialGaugeWidget initial={84} label="SLA Uptime Health" />,
      propsSnippet: 'value={84} target={85} interactive',
    },
    {
      id: 'WarningGauge',
      title: 'Warning Zone (64%)',
      description: 'Amber warning state for capacity utilization.',
      render: () => <RadialGaugeWidget initial={64} label="Cluster Memory Load" />,
      propsSnippet: 'value={64} label="Cluster Memory Load"',
    },
    {
      id: 'CriticalGauge',
      title: 'Critical Alert (38%)',
      description: 'Danger threshold alert for low inventory or SLA breach.',
      render: () => <RadialGaugeWidget initial={38} label="Stock Safety Index" />,
      propsSnippet: 'value={38} label="Stock Safety Index"',
    },
    {
      id: 'PerfectScore',
      title: 'Peak Performance (96%)',
      description: 'High-confidence emerald gauge state.',
      render: () => <RadialGaugeWidget initial={96} label="Customer CSAT Score" />,
      propsSnippet: 'value={96} label="Customer CSAT Score"',
    },
    {
      id: 'DualGaugeRow',
      title: 'Dual Operations Gauges',
      description: 'Side-by-side interactive gauges for multi-region monitoring.',
      render: () => (
        <div className="grid gap-4 sm:grid-cols-2">
          <RadialGaugeWidget initial={91} label="US-East Health" />
          <RadialGaugeWidget initial={68} label="EU-West Load" />
        </div>
      ),
      propsSnippet: 'layout="dual"',
    },
    {
      id: 'GaugeWithMeters',
      title: 'Gauge + Sub-Metrics',
      description: 'Composite health gauge paired with linear breakdown bars.',
      render: () => (
        <div className="space-y-4">
          <RadialGaugeWidget initial={88} label="Composite Score" />
          <StageFrame variant="compact" className="space-y-2.5">
            <MeterBar label="API Availability" value={99} tone="success" />
            <MeterBar label="Queue Health" value={82} tone="brand" />
          </StageFrame>
        </div>
      ),
      propsSnippet: 'value={88} showBreakdownMeters',
    },
  ]),
  'sparkline-kpi-grid': makeVizSet('SparklineKpiGrid', 'sparkline-kpi-grid', [
    {
      id: 'ExecutiveGrid',
      title: '4-Up Executive Grid',
      description: 'Click Start Live Stream to watch metrics and sparklines stream.',
      render: () => <SparklineGridWidget />,
      propsSnippet: 'columns={2} showDelta',
    },
    {
      id: 'LiveStreamingGrid',
      title: 'Auto-Streaming Telemetry',
      description: 'Live ticking dashboard cards with real-time SVG paths.',
      render: () => <SparklineGridWidget liveInit />,
      propsSnippet: 'columns={2} liveStreaming',
    },
    {
      id: 'FinanceKPIs',
      title: 'Finance & ARR Pulse',
      description: 'Revenue-focused KPI sparkline cluster.',
      render: () => <SparklineGridWidget />,
      propsSnippet: 'domain="finance"',
    },
    {
      id: 'DevOpsKPIs',
      title: 'Infrastructure Pulse',
      description: 'Latency, throughput, and error rate sparklines.',
      render: () => <SparklineGridWidget liveInit />,
      propsSnippet: 'domain="devops" liveStreaming',
    },
    {
      id: 'SalesKPIs',
      title: 'Sales Velocity Strip',
      description: 'Pipeline and conversion sparklines for CRM homes.',
      render: () => <SparklineGridWidget />,
      propsSnippet: 'domain="crm"',
    },
    {
      id: 'OpsKPIs',
      title: 'ERP Fulfillment Pulse',
      description: 'Order fill rate and warehouse throughput tiles.',
      render: () => <SparklineGridWidget />,
      propsSnippet: 'domain="erp"',
    },
  ]),
  'treemap-chart': makeVizSet('TreemapChart', 'treemap-chart', [
    {
      id: 'PortfolioDrill',
      title: 'Interactive Drill-Down',
      description: 'Click any product block to drill into sub-product revenue.',
      render: () => <TreemapWidget />,
      propsSnippet: 'drillable showShare',
    },
    {
      id: 'TreemapWithKPIs',
      title: 'Portfolio + KPI Strip',
      description: 'Executive header metrics paired with drillable treemap.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <MiniStat label="Top Segment" value="Cloud 44%" tone="brand" />
            <MiniStat label="Fastest Growth" value="AI +142%" tone="success" />
          </div>
          <TreemapWidget />
        </div>
      ),
      propsSnippet: 'drillable showHeaderStats',
    },
    {
      id: 'CloudSpendTree',
      title: 'Cloud Cost Treemap',
      description: 'Visualize compute, storage, and AI spend proportions.',
      render: () => <TreemapWidget />,
      propsSnippet: 'domain="cloud-spend"',
    },
    {
      id: 'InventoryTree',
      title: 'SKU Value Treemap',
      description: 'Proportional inventory valuation across categories.',
      render: () => <TreemapWidget />,
      propsSnippet: 'domain="inventory"',
    },
    {
      id: 'GeoTree',
      title: 'Regional Revenue Map',
      description: 'Drill from global regions into country offices.',
      render: () => <TreemapWidget />,
      propsSnippet: 'domain="regions"',
    },
    {
      id: 'HeadcountTree',
      title: 'Org Headcount Map',
      description: 'Visualize department sizing with click drill-down.',
      render: () => <TreemapWidget />,
      propsSnippet: 'domain="org"',
    },
  ]),
  'scatter-bubble-plot': makeVizSet('ScatterBubblePlot', 'scatter-bubble-plot', [
    {
      id: 'AccountMatrix',
      title: 'Account Quadrant Plot',
      description: 'Filter by segment and click bubbles to inspect account metrics.',
      render: () => <ScatterBubbleWidget />,
      propsSnippet: 'showQuadrants interactiveFilter',
    },
    {
      id: 'RiskVsImpact',
      title: 'Risk vs. Impact Matrix',
      description: 'Governance bubble plot for enterprise risk triage.',
      render: () => <ScatterBubbleWidget />,
      propsSnippet: 'xAxis="Likelihood" yAxis="Impact"',
    },
    {
      id: 'PriceVsValue',
      title: 'Competitive Positioning',
      description: 'Compare product adoption against NPS & ARR bubble size.',
      render: () => <ScatterBubbleWidget />,
      propsSnippet: 'sizeMetric="arr"',
    },
    {
      id: 'LatencyVsLoad',
      title: 'Service Latency Clusters',
      description: 'Inspect endpoint latency outliers across traffic loads.',
      render: () => <ScatterBubbleWidget />,
      propsSnippet: 'domain="telemetry"',
    },
    {
      id: 'CampaignROI',
      title: 'Marketing ROI Bubbles',
      description: 'Spend vs. pipeline generated across acquisition channels.',
      render: () => <ScatterBubbleWidget />,
      propsSnippet: 'domain="marketing"',
    },
    {
      id: 'VendorMatrix',
      title: 'Supplier Reliability',
      description: 'On-time delivery vs. cost efficiency quadrant plot.',
      render: () => <ScatterBubbleWidget />,
      propsSnippet: 'domain="procurement"',
    },
  ]),
  'gantt-chart': makeVizSet('GanttChart', 'gantt-chart', [
    {
      id: 'InteractiveGantt',
      title: 'Interactive Dependencies',
      description: 'Click bars to advance completion, toggle baselines, and add tasks.',
      render: () => <GanttChartWidget showBaselineInit />,
      propsSnippet: 'showDependencies showBaseline allowAddTask',
    },
    {
      id: 'CleanRoadmap',
      title: 'Clean Roadmap View',
      description: 'Streamlined Gantt bars without baseline tracks.',
      render: () => <GanttChartWidget showBaselineInit={false} />,
      propsSnippet: 'showBaseline={false}',
    },
    {
      id: 'GanttWithSummary',
      title: 'Program Health + Gantt',
      description: 'Milestone KPIs paired with interactive project timeline.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="On Schedule" value="4 / 4" tone="success" />
            <MiniStat label="Avg Progress" value="66%" tone="brand" />
            <MiniStat label="Release" value="Week 12" />
          </div>
          <GanttChartWidget showBaselineInit />
        </div>
      ),
      propsSnippet: 'showSummaryBar showBaseline',
    },
    {
      id: 'SprintGantt',
      title: 'Engineering Sprint Plan',
      description: 'Track dependent feature deliverables across sprints.',
      render: () => <GanttChartWidget showBaselineInit />,
      propsSnippet: 'scale="sprint"',
    },
    {
      id: 'ErpRollout',
      title: 'ERP Migration Timeline',
      description: 'Phased warehouse & billing cutover schedule.',
      render: () => <GanttChartWidget showBaselineInit />,
      propsSnippet: 'domain="erp-rollout"',
    },
    {
      id: 'LaunchChecklistGantt',
      title: 'GTM Launch Schedule',
      description: 'Cross-functional product launch dependency chart.',
      render: () => <GanttChartWidget showBaselineInit={false} />,
      propsSnippet: 'domain="gtm"',
    },
  ]),
  'pivot-table': makeVizSet('PivotTable', 'pivot-table', [
    {
      id: 'DrillDownPivot',
      title: 'Drill-Down Pivot',
      description: 'Expand regions into cities and switch SUM / AVG / COUNT live.',
      render: () => <PivotTableWidget />,
      propsSnippet: 'defaultAggregation="sum" drillDown',
    },
    {
      id: 'PivotWithKPIs',
      title: 'Executive Rollup + Pivot',
      description: 'Summary revenue cards paired with interactive pivot matrix.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="2025 Total" value="$1,010k" />
            <MiniStat label="2026 Total" value="$1,060k" delta="+4.9%" tone="success" />
            <MiniStat label="Grand Total" value="$2,070k" tone="brand" />
          </div>
          <PivotTableWidget />
        </div>
      ),
      propsSnippet: 'showSummaryCards drillDown',
    },
    {
      id: 'FinancePivot',
      title: 'P&L Cost Center Pivot',
      description: 'Multi-year departmental rollup with subtotals.',
      render: () => <PivotTableWidget />,
      propsSnippet: 'domain="finance"',
    },
    {
      id: 'InventoryPivot',
      title: 'Warehouse Stock Pivot',
      description: 'SKU inventory rollups across distribution hubs.',
      render: () => <PivotTableWidget />,
      propsSnippet: 'domain="inventory"',
    },
    {
      id: 'SalesPivot',
      title: 'Territory Quota Pivot',
      description: 'Regional bookings vs. prior year matrix.',
      render: () => <PivotTableWidget />,
      propsSnippet: 'domain="sales"',
    },
    {
      id: 'CompactPivot',
      title: 'Compact Audit Matrix',
      description: 'Dense financial pivot for embedded report drawers.',
      render: () => <PivotTableWidget />,
      propsSnippet: 'compact drillDown',
    },
  ]),
  'resource-scheduler': makeVizSet('ResourceScheduler', 'resource-scheduler', [
    {
      id: 'WeekScheduler',
      title: 'Interactive Week View',
      description: 'Click empty slots to book meetings or click events to cancel.',
      render: () => <SchedulerWidget />,
      propsSnippet: 'defaultView="week" allowCreate allowDelete',
    },
    {
      id: 'SchedulerWithKPIs',
      title: 'Capacity + Scheduler',
      description: 'Utilization metrics above interactive booking grid.',
      render: () => (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Booked Slots" value="3 / 9" tone="brand" />
            <MiniStat label="Utilization" value="33%" tone="success" />
            <MiniStat label="Conflicts" value="0" tone="success" />
          </div>
          <SchedulerWidget />
        </div>
      ),
      propsSnippet: 'showUtilizationHeader',
    },
    {
      id: 'ClinicBooking',
      title: 'Appointment Scheduler',
      description: 'Slot-based booking calendar for client sessions.',
      render: () => <SchedulerWidget />,
      propsSnippet: 'domain="appointments"',
    },
    {
      id: 'DispatchBoard',
      title: 'Fleet Dispatch Grid',
      description: 'Assign delivery windows across warehouse docks.',
      render: () => <SchedulerWidget />,
      propsSnippet: 'domain="logistics"',
    },
    {
      id: 'SupportRotas',
      title: 'On-Call Shift Planner',
      description: 'Schedule engineering on-call coverage interactively.',
      render: () => <SchedulerWidget />,
      propsSnippet: 'domain="on-call"',
    },
    {
      id: 'RoomBooking',
      title: 'Conference Room Grid',
      description: 'Click-to-reserve meeting room time slots.',
      render: () => <SchedulerWidget />,
      propsSnippet: 'domain="rooms"',
    },
  ]),
}
