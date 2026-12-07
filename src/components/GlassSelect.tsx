import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface GlassSelectOption {
  value: string
  label: string
  dotColor?: string
}

export interface GlassSelectProps {
  value: string
  onChange: (value: string) => void
  options: GlassSelectOption[]
  ariaLabel?: string
  className?: string
  size?: 'sm' | 'md'
}

export function GlassSelect({
  value,
  onChange,
  options,
  ariaLabel,
  className,
  size = 'sm',
}: GlassSelectProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const selected = options.find((o) => o.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleEsc)
    }
  }, [open])

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'w-full inline-flex items-center justify-between gap-2 rounded-pill border border-line/80 bg-surface/85 hover:bg-surface text-xs font-semibold text-ink transition-all focus:outline-none focus:border-brand',
          size === 'sm' ? 'h-9 px-3.5' : 'h-10 px-3.5 rounded-lg',
          open && 'border-brand ring-2 ring-brand/20',
        )}
      >
        <span className="inline-flex items-center gap-2 truncate">
          {selected?.dotColor && (
            <span className={cn('h-2 w-2 rounded-full shrink-0', selected.dotColor)} />
          )}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 text-content-muted shrink-0 transition-transform duration-200',
            open && 'rotate-180 text-brand',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dropdown-menu absolute right-0 mt-1.5 min-w-full w-48 z-[60] rounded-xl p-1.5"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value)
                    setOpen(false)
                  }}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors',
                    isSelected
                      ? 'bg-brand-soft/85 text-brand-strong font-semibold'
                      : 'text-ink hover:bg-surface-raised/85',
                  )}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    {opt.dotColor && (
                      <span className={cn('h-2 w-2 rounded-full shrink-0', opt.dotColor)} />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand shrink-0" />}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
