import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  hint?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
  leadingIcon?: ReactNode
}

const sizes = { sm: 'h-9 text-sm', md: 'h-11 text-sm', lg: 'h-12 text-base' }

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, size = 'md', leadingIcon, className, id, ...rest },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-ink">
          {label}
        </label>
      )}
      <div className="relative">
        {leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-content-subtle">
            {leadingIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cn(
            'input-glass w-full rounded-pill border px-5 text-ink placeholder:text-content-subtle transition-colors duration-base ease-out',
            'hover:border-line-strong focus:border-brand focus:shadow-focus focus:outline-none',
            'disabled:bg-surface-raised disabled:text-content-subtle disabled:cursor-not-allowed',
            error ? 'border-danger' : 'border-line/70',
            leadingIcon ? 'pl-11' : '',
            sizes[size],
            className,
          )}
          {...rest}
        />
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-xs text-content-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
})
