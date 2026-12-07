import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { usePointerSheen } from '@/lib/motion'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  trailingIcon?: ReactNode
  leadingIcon?: ReactNode
  loading?: boolean
  fullWidth?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary: 'liquid-pill text-ink hover:text-brand shadow-float',
  secondary: 'glass-subtle rounded-pill text-ink hover:text-brand',
  ghost: 'bg-transparent text-content hover:bg-brand-soft hover:text-ink',
  link: 'bg-transparent text-brand hover:text-brand-bright underline-offset-4 hover:underline px-0',
}
const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs gap-2',
  md: 'h-10 px-5 text-sm gap-2',
  lg: 'h-12 px-7 text-sm gap-3',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    trailingIcon,
    leadingIcon,
    loading,
    fullWidth,
    className,
    children,
    disabled,
    onPointerMove,
    ...rest
  },
  ref,
) {
  const sheen = usePointerSheen()
  const isGlass = variant === 'primary' || variant === 'secondary'

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onPointerMove={
        isGlass
          ? (e) => {
              sheen.onPointerMove(e)
              onPointerMove?.(e)
            }
          : onPointerMove
      }
      className={cn(
        'group inline-flex items-center justify-center rounded-pill font-semibold whitespace-nowrap select-none',
        'transition-[transform,opacity,color] duration-fast ease-out hover:-translate-y-0.5 active:scale-[0.97]',
        'disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        variant !== 'link' && sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading && (
        <span
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden
        />
      )}
      {!loading && leadingIcon}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {trailingIcon && (
        <span className="relative z-10 grid h-6 w-6 place-items-center rounded-full bg-brand-bright text-content-inverse -mr-2 transition-transform duration-base ease-spring group-hover:translate-x-0.5">
          {trailingIcon}
        </span>
      )}
    </button>
  )
})
