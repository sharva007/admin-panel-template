import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant = 'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'dark'

const surfaceStyles: Record<BadgeVariant, string> = {
  brand: 'bg-surface-raised/85 text-ink border-line/80',
  neutral: 'bg-surface-raised/65 text-content-muted border-line/70',
  success: 'bg-surface-raised/85 text-ink border-line/80',
  warning: 'bg-surface-raised/85 text-ink border-line/80',
  danger: 'bg-surface-raised/85 text-ink border-line/80',
  dark: 'bg-ink text-content-inverse border-ink',
}

const accentBars: Record<BadgeVariant, string | null> = {
  brand: 'bg-brand',
  neutral: null,
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  dark: null,
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: 'sm' | 'md'
  dot?: boolean
}

export function Badge({
  variant = 'brand',
  size = 'md',
  dot,
  className,
  children,
  ...rest
}: BadgeProps) {
  const barColor = accentBars[variant]
  const showBar = Boolean(barColor) || Boolean(dot && variant !== 'dark')

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[6px] border font-medium tracking-[-0.01em] whitespace-nowrap leading-none',
        size === 'sm' ? 'px-2 py-[4px] text-[10.5px]' : 'px-2.5 py-[5px] text-[11.5px]',
        surfaceStyles[variant],
        className,
      )}
      {...rest}
    >
      {showBar && (
        <span
          className={cn(
            'w-[2.5px] rounded-[1px] shrink-0',
            size === 'sm' ? 'h-2.5' : 'h-3',
            barColor ?? 'bg-content-subtle',
          )}
          aria-hidden
        />
      )}
      {children}
    </span>
  )
}
