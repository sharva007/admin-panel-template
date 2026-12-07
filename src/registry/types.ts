import type { ComponentType } from 'react'

export type CategoryId =
  | 'layout'
  | 'navigation'
  | 'actions'
  | 'inputs'
  | 'selection'
  | 'advanced-forms'
  | 'tables'
  | 'data-viz'
  | 'motion'
  | 'data-display'
  | 'feedback'
  | 'overlays'
  | 'admin'
  | 'crm'
  | 'erp'

export type BusinessUseCase = 'Generic' | 'Admin' | 'CRM' | 'ERP' | 'Analytics'

export interface Category {
  id: CategoryId
  name: string
  description: string
}

export interface PropDef {
  name: string
  type: string
  default?: string
  required?: boolean
  description?: string
}

export interface PreviewDef {
  id: string
  title: string
  description?: string
  render: ComponentType
  code: string
}

export type ComponentSource = { kind: 'native'; suite: 'Component Hub v3.0' } | { kind: 'custom' }

export type ComponentStatus = 'stable' | 'planned'

export interface ComponentMeta {
  id: string
  name: string
  category: CategoryId
  summary: string
  purpose: string
  tags: string[]
  useCases: BusinessUseCase[]
  props: PropDef[]
  variants: string[]
  customization: string[]
  status: ComponentStatus
  source: ComponentSource
  previews: PreviewDef[]
  importStatement?: string
}
