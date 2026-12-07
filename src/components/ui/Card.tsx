import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { usePointerSheen } from '@/lib/motion'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline' | 'dark'
  interactive?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const variants = {
  default: 'glass-card',
  outline: 'bg-transparent border border-line',
  dark: 'bg-panel-dark text-content-inverse shadow-card',
}
const paddings = { none: '', sm: 'p-4', md: 'p-card', lg: 'p-8' }

export function Card({
  variant = 'default',
  interactive,
  padding = 'md',
  className,
  children,
  onPointerMove,
  ...rest
}: CardProps) {
  const sheen = usePointerSheen()
  const isGlass = variant === 'default'

  return (
    <div
      onPointerMove={
        isGlass && interactive
          ? (e) => {
              sheen.onPointerMove(e)
              onPointerMove?.(e)
            }
          : onPointerMove
      }
      className={cn(
        'rounded-lg',
        variants[variant],
        paddings[padding],
        interactive && 'cursor-pointer',
        className,
      )}
      {...rest}
    >
      {isGlass && interactive && <span className="glass-hover-shadow" aria-hidden="true" />}
      {children}
    </div>
  )
}
export const CardTitle = ({ className, ...p }: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('text-lg font-semibold text-inherit', className)} {...p} />
)
export const CardDescription = ({ className, ...p }: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('text-sm text-content-muted', className)} {...p} />
)
