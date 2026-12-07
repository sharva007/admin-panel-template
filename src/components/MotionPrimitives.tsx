import { useEffect, useState, type ReactNode } from 'react'
import { motion, animate } from 'framer-motion'
import { cn } from '@/lib/cn'

export const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 135, damping: 20, mass: 0.98 }
export const SPRING_BOUNCY = { type: 'spring' as const, stiffness: 112, damping: 18, mass: 1.05 }
export const SPRING_GENTLE = { type: 'spring' as const, stiffness: 150, damping: 22, mass: 0.95 }

export function AnimatedMetricValue({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^([^0-9.-]*)([0-9][0-9,.]*)(.*)$/)
  const prefix = match?.[1] ?? ''
  const rawNum = match?.[2] ?? ''
  const suffix = match?.[3] ?? ''
  const target = rawNum ? parseFloat(rawNum.replace(/,/g, '')) : NaN
  const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0
  const hasComma = rawNum.includes(',')

  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (Number.isNaN(target)) {
      setDisplay(value)
      return
    }
    const start = target * 0.72
    const controls = animate(start, target, {
      duration: 1.38,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const formatted = hasComma
          ? latest.toLocaleString('en-US', {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })
          : latest.toFixed(decimals)
        setDisplay(`${prefix}${formatted}${suffix}`)
      },
    })
    return () => controls.stop()
  }, [value, target, prefix, suffix, decimals, hasComma])

  return <span className={className}>{display}</span>
}

export function AnimatedSparkline({
  data,
  positive = true,
  width = 88,
  height = 28,
}: {
  data: number[]
  positive?: boolean
  width?: number
  height?: number
}) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const span = Math.max(1, max - min)
  const d = data
    .map((v, i) => {
      const x = (i / Math.max(1, data.length - 1)) * width
      const y = height - 4 - ((v - min) / span) * (height - 8)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <motion.path
        key={d}
        d={d}
        fill="none"
        stroke={positive ? '#5b9bd5' : '#e86c70'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="260"
        initial={{ strokeDashoffset: 260, opacity: 0.25 }}
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{ duration: 1.55, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  )
}

export function AnimatedProgressBar({
  pct,
  colorClass = 'bg-brand',
  delay = 0,
}: {
  pct: number
  colorClass?: string
  delay?: number
}) {
  return (
    <div className="h-2 w-full rounded-full bg-surface-raised/80 overflow-hidden border border-line/60">
      <motion.div
        className={cn('h-full rounded-full', colorClass)}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
        transition={{ ...SPRING_BOUNCY, delay }}
      />
    </div>
  )
}

export function MotionCard({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...SPRING_BOUNCY, delay }}
      whileHover={{ y: -2.5, transition: SPRING_SNAPPY }}
      style={{ willChange: 'transform, opacity', transform: 'translate3d(0,0,0)' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
