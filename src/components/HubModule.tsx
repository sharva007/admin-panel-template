import { Component, type ComponentType, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Layers, RotateCcw, ArrowUpRight } from 'lucide-react'
import { GlassSurface } from '@/components/ui'
import { cn } from '@/lib/cn'
import { adminSuitePreviewMap } from '@/registry/previews/adminSuitePreviews'
import { crmSuitePreviewMap } from '@/registry/previews/crmSuitePreviews'
import { dataPreviewMap } from '@/registry/previews/dataPreviews'
import { dataVizPreviewMap } from '@/registry/previews/dataVizPreviews'
import { dndAndEnterprisePreviewMap } from '@/registry/previews/dndAndEnterprisePreviews'
import { enterprisePreviewMap } from '@/registry/previews/enterprisePreviews'
import { erpSuitePreviewMap } from '@/registry/previews/erpSuitePreviews'
import { flagshipAdmin20PreviewMap } from '@/registry/previews/flagshipAdmin20Previews'
import { flagshipPreviewMap } from '@/registry/previews/flagshipPreviews'

export type HubRegistryKey =
  | 'flagshipAdmin20'
  | 'adminSuite'
  | 'data'
  | 'dataViz'
  | 'crmSuite'
  | 'erpSuite'
  | 'dndEnterprise'
  | 'enterprise'
  | 'flagship'

class ModuleErrorBoundary extends Component<
  { title: string; children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { title: string; children: ReactNode }) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected render error' }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-5 rounded-lg border border-warning/40 bg-warning/10 text-xs space-y-2">
          <p className="font-bold text-ink">{this.props.title} encountered an issue</p>
          <p className="text-content-muted font-mono text-[11px]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md active-navy-pill text-[11px] font-semibold"
          >
            <RotateCcw className="w-3 h-3" /> Retry Module
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function resolveHubComponent(
  source: HubRegistryKey,
  componentKey: string,
  variantIdx: number,
): ComponentType | undefined {
  if (source === 'dataViz') {
    const list = dataVizPreviewMap[componentKey] ?? []
    return list[Math.min(variantIdx, Math.max(0, list.length - 1))]?.render
  }
  if (source === 'flagship') {
    const list = flagshipPreviewMap[componentKey] ?? []
    return list[Math.min(variantIdx, Math.max(0, list.length - 1))]?.render
  }
  const mapLookup: Record<string, Record<string, [ComponentType, ComponentType]>> = {
    flagshipAdmin20: flagshipAdmin20PreviewMap,
    adminSuite: adminSuitePreviewMap,
    data: dataPreviewMap,
    crmSuite: crmSuitePreviewMap,
    erpSuite: erpSuitePreviewMap,
    dndEnterprise: dndAndEnterprisePreviewMap,
    enterprise: enterprisePreviewMap,
  }
  const pair = mapLookup[source]?.[componentKey]
  if (!pair) return undefined
  return pair[Math.min(variantIdx, pair.length - 1)]
}

export interface HubModuleProps {
  source: HubRegistryKey
  componentKey: string
  title: string
  subtitle?: string
  badge?: string
  badgeVariant?: 'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'dark'
  darkHeader?: boolean
  className?: string
  defaultVariant?: number
  actionLabel?: string
  onAction?: () => void
}

export function HubModule({
  source,
  componentKey,
  title,
  subtitle,
  badge,
  className,
  defaultVariant = 0,
  actionLabel,
  onAction,
}: HubModuleProps) {
  const ActiveComponent = resolveHubComponent(source, componentKey, defaultVariant)

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 175, damping: 20, mass: 0.9 }}
      className={cn('h-full', className)}
    >
      <GlassSurface
        variant="strong"
        interactive
        className="flex flex-col rounded-xl overflow-hidden h-full"
      >
        {/* Clean Architectural Card Header (Uniform across Light & Dark — zero sci-fi navy bar) */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-line/60 bg-surface/40">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold tracking-tight text-ink truncate">{title}</h3>
              {badge && (
                <span className="text-[11px] font-medium text-content-subtle">· {badge}</span>
              )}
            </div>
            {subtitle && <p className="text-xs text-content-muted truncate mt-0.5">{subtitle}</p>}
          </div>

          {actionLabel && onAction && (
            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onAction}
                className="group px-2.5 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition bg-surface-raised text-ink hover:text-brand border border-line hover:border-brand/40"
              >
                {actionLabel}
                <ArrowUpRight className="w-3 h-3 text-content-muted group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>
            </div>
          )}
        </div>

        <div className="p-4 overflow-auto admin-scroll flex-1">
          <ModuleErrorBoundary title={title}>
            {ActiveComponent ? (
              <ActiveComponent />
            ) : (
              <div className="flex items-center gap-2 text-xs text-content-muted py-6 justify-center">
                <Layers className="w-4 h-4 text-brand" />
                <span>Module ready</span>
              </div>
            )}
          </ModuleErrorBoundary>
        </div>
      </GlassSurface>
    </motion.div>
  )
}
