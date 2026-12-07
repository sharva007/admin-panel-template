import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Level = 'display' | 'h1' | 'h2' | 'h3' | 'h4'
const levelClass: Record<Level, string> = {
  display: 'text-4xl font-extrabold',
  h1: 'text-3xl font-bold',
  h2: 'text-2xl font-bold',
  h3: 'text-xl font-semibold',
  h4: 'text-lg font-semibold',
}
const levelTag: Record<Level, ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
}

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: Level
  as?: ElementType
  /** Trailing phrase rendered in the brand gradient, as in the reference headings. */
  accent?: ReactNode
}

export function Heading({ level = 'h1', as, accent, className, children, ...rest }: HeadingProps) {
  const Tag = as ?? levelTag[level]
  return (
    <Tag className={cn(levelClass[level], className)} {...rest}>
      {children}
      {accent && (
        <>
          {' '}
          <span className="text-gradient">{accent}</span>
        </>
      )}
    </Tag>
  )
}

export interface TextProps extends HTMLAttributes<HTMLElement> {
  size?: 'xs' | 'sm' | 'base' | 'lg'
  tone?: 'default' | 'muted' | 'subtle' | 'ink' | 'brand'
  as?: ElementType
}
const sizeClass = { xs: 'text-xs', sm: 'text-sm', base: 'text-base', lg: 'text-lg' }
const toneClass = {
  default: 'text-content',
  muted: 'text-content-muted',
  subtle: 'text-content-subtle',
  ink: 'text-ink',
  brand: 'text-brand',
}

export function Text({
  size = 'base',
  tone = 'default',
  as: Tag = 'p',
  className,
  ...rest
}: TextProps) {
  return <Tag className={cn(sizeClass[size], toneClass[tone], className)} {...rest} />
}

export function Eyebrow({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('eyebrow', className)} {...rest} />
}

export function Code({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <code
      className={cn(
        'rounded-sm bg-brand-soft px-1.5 py-0.5 font-mono text-[0.85em] text-brand-strong',
        className,
      )}
      {...rest}
    />
  )
}
