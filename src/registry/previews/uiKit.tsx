import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function StageFrame({
  children,
  className,
  variant = 'default',
}: {
  children: ReactNode
  className?: string
  variant?: 'default' | 'elevated' | 'compact' | 'subtle'
}) {
  const v = {
    default: 'border-line/60 bg-surface/70 p-5 shadow-card backdrop-blur-md',
    elevated: 'border-brand/25 bg-surface/80 p-6 shadow-float backdrop-blur-md',
    compact: 'border-line/55 bg-surface/65 p-3.5 shadow-card backdrop-blur-sm',
    subtle: 'border-line/45 bg-surface-raised/55 p-5 backdrop-blur-sm',
  }[variant]

  return (
    <div
      className={cn(
        'hub-enter w-full rounded-2xl border shadow-[inset_0_1px_0_rgb(var(--glass-inner-top))] transition-all duration-base ease-out',
        v,
        className,
      )}
    >
      {children}
    </div>
  )
}

export function StatusPill({
  tone = 'brand',
  dot,
  pulse,
  children,
  className,
}: {
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral'
  dot?: boolean
  pulse?: boolean
  children: ReactNode
  className?: string
}) {
  const accent = {
    brand: 'bg-brand',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    neutral: 'bg-content-subtle',
  }[tone]
  const showBar = tone !== 'neutral' || Boolean(dot)
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[6px] border border-line/80 bg-surface-raised/85 px-2 py-[4px] text-[10.5px] font-medium tracking-[-0.01em] text-ink leading-none whitespace-nowrap transition-colors duration-fast',
        tone === 'neutral' && 'bg-surface-raised/65 text-content-muted border-line/70',
        className,
      )}
    >
      {showBar && (
        <span
          className={cn('w-[2.5px] h-2.5 rounded-[1px] shrink-0', accent, pulse && 'animate-pulse')}
          aria-hidden
        />
      )}
      {children}
    </span>
  )
}

export function PillBtn({
  variant = 'primary',
  size = 'md',
  active,
  disabled,
  onClick,
  children,
  className,
  title,
}: {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'brand' | 'success'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  active?: boolean
  disabled?: boolean
  onClick?: () => void
  children: ReactNode
  className?: string
  title?: string
}) {
  const v = {
    primary: 'bg-ink text-content-inverse hover:opacity-92 shadow-card',
    brand: 'bg-brand-gradient text-white shadow-glow hover:brightness-105',
    secondary: 'input-glass border border-line/75 text-ink hover:border-brand/45 hover:text-brand',
    ghost: 'text-content-muted hover:bg-brand-soft/55 hover:text-ink',
    danger: 'bg-danger text-white hover:opacity-92 shadow-sm',
    success: 'bg-success text-white hover:opacity-92 shadow-sm',
  }[variant]
  const s = {
    xs: 'h-7 px-3 text-[11px]',
    sm: 'h-8 px-3.5 text-xs',
    md: 'h-9 px-4 text-sm',
    lg: 'h-11 px-5 text-sm',
  }[size]
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'hub-press inline-flex items-center justify-center whitespace-nowrap shrink-0 gap-1.5 rounded-pill font-medium tracking-tight hover:-translate-y-[0.5px] disabled:pointer-events-none disabled:opacity-45',
        v,
        s,
        active && 'ring-2 ring-brand/40',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function GlassInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'input-glass h-9 w-full rounded-pill border px-4 text-sm text-ink placeholder:text-content-subtle outline-none',
        className,
      )}
    />
  )
}

export function MeterBar({
  value,
  tone = 'brand',
  label,
  sublabel,
}: {
  value: number
  tone?: 'brand' | 'success' | 'warning' | 'danger'
  label?: string
  sublabel?: string
}) {
  const fill = {
    brand: 'bg-brand-gradient',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
  }[tone]
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-content-muted">{label}</span>
          <span className="font-mono font-medium text-ink">{sublabel ?? `${clamped}%`}</span>
        </div>
      )}
      <div className="h-1.5 w-full overflow-hidden rounded-pill bg-line/45">
        <div
          className={cn('h-full rounded-pill transition-all duration-slow ease-out', fill)}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}

export function MiniStat({
  label,
  value,
  delta,
  tone = 'brand',
}: {
  label: string
  value: string
  delta?: string
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral'
}) {
  return (
    <div className="rounded-xl border border-line/55 bg-surface-raised/50 p-3.5 shadow-[inset_0_1px_0_rgb(var(--glass-inner-top))] transition-colors hover:border-brand/30">
      <p className="text-[11px] font-medium text-content-muted">{label}</p>
      <div className="mt-1 flex items-baseline justify-between gap-2">
        <span className="font-mono text-lg font-semibold tracking-tight text-ink">{value}</span>
        {delta && <StatusPill tone={tone}>{delta}</StatusPill>}
      </div>
    </div>
  )
}
