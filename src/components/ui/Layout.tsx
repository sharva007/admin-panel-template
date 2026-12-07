import type { ElementType, HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Gap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12
// Static map so Tailwind can see every class at build time.
const gapClass: Record<Gap, string> = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
}
type Polymorphic = { as?: ElementType }

export function Box({ as: Tag = 'div', ...rest }: HTMLAttributes<HTMLElement> & Polymorphic) {
  return <Tag {...rest} />
}

export function Container({
  as: Tag = 'div',
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & Polymorphic) {
  return <Tag className={cn('mx-auto w-full max-w-page px-6 lg:px-14', className)} {...rest} />
}

export interface FlexProps extends HTMLAttributes<HTMLElement>, Polymorphic {
  direction?: 'row' | 'col'
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between'
  gap?: Gap
  wrap?: boolean
}
const alignClass = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
}
const justifyClass = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
}

export function Flex({
  as: Tag = 'div',
  direction = 'row',
  align,
  justify,
  gap = 0,
  wrap,
  className,
  ...rest
}: FlexProps) {
  return (
    <Tag
      className={cn(
        'flex',
        direction === 'col' && 'flex-col',
        align && alignClass[align],
        justify && justifyClass[justify],
        gapClass[gap],
        wrap && 'flex-wrap',
        className,
      )}
      {...rest}
    />
  )
}

export function Stack({ gap = 4, ...rest }: Omit<FlexProps, 'direction'>) {
  return <Flex direction="col" gap={gap} {...rest} />
}

export interface GridProps extends HTMLAttributes<HTMLElement>, Polymorphic {
  /** Columns at each breakpoint: mobile-first. */
  cols?: {
    base?: 1 | 2 | 3 | 4 | 5
    md?: 1 | 2 | 3 | 4 | 5
    lg?: 1 | 2 | 3 | 4 | 5
    xl?: 1 | 2 | 3 | 4 | 5
  }
  gap?: Gap
}
const col = {
  base: {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  },
  md: {
    1: 'md:grid-cols-1',
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
    5: 'md:grid-cols-5',
  },
  lg: {
    1: 'lg:grid-cols-1',
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
  },
  xl: {
    1: 'xl:grid-cols-1',
    2: 'xl:grid-cols-2',
    3: 'xl:grid-cols-3',
    4: 'xl:grid-cols-4',
    5: 'xl:grid-cols-5',
  },
}
export function Grid({
  as: Tag = 'div',
  cols = { base: 1 },
  gap = 4,
  className,
  ...rest
}: GridProps) {
  return (
    <Tag
      className={cn(
        'grid',
        cols.base && col.base[cols.base],
        cols.md && col.md[cols.md],
        cols.lg && col.lg[cols.lg],
        cols.xl && col.xl[cols.xl],
        gapClass[gap],
        className,
      )}
      {...rest}
    />
  )
}

export function Divider({
  orientation = 'horizontal',
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        'bg-line/70',
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px self-stretch',
        className,
      )}
      {...rest}
    />
  )
}
