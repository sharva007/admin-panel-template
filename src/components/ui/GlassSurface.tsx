import type { ComponentPropsWithoutRef, ElementType, PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { usePointerSheen } from '@/lib/motion'

export type GlassVariant = 'subtle' | 'regular' | 'strong'

const variantClass: Record<GlassVariant, string> = {
  subtle: 'glass-subtle',
  regular: 'glass',
  strong: 'glass-strong',
}

export type GlassSurfaceProps<T extends ElementType = 'div'> = {
  variant?: GlassVariant
  interactive?: boolean
  as?: T
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

/**
 * Real 7-layer glassmorphism surface.
 * Layers: backdrop-filter, diagonal gradient fill, masked gradient rim (::before),
 * inner highlight, specular pointer-tracking sheen (::after), SVG noise grain,
 * and tinted two-part depth shadow (+ opacity-only hover elevation).
 */
export function GlassSurface<T extends ElementType = 'div'>({
  variant = 'regular',
  interactive = false,
  as,
  className,
  children,
  onPointerMove,
  ...rest
}: GlassSurfaceProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  const sheen = usePointerSheen()

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (interactive) sheen.onPointerMove(e)
    if (typeof onPointerMove === 'function') {
      ;(onPointerMove as (ev: PointerEvent<HTMLElement>) => void)(e)
    }
  }

  return (
    <Tag
      data-interactive={interactive ? 'true' : undefined}
      onPointerMove={interactive || onPointerMove ? handleMove : undefined}
      className={cn(variantClass[variant], className)}
      {...rest}
    >
      <span className="glass-grain" aria-hidden="true" />
      {interactive && <span className="glass-hover-shadow" aria-hidden="true" />}
      {children}
    </Tag>
  )
}
