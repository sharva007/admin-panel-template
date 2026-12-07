import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Sparkles } from 'lucide-react'
import { GlassSurface } from '@/components/ui'
import { HubModule } from '@/components/HubModule'
import { SPRING_SNAPPY } from '@/components/MotionPrimitives'
import type { AdminPageId } from '@/data/adminData'
import { cn } from '@/lib/cn'

function PageTabHeader({
  groupId,
  eyebrow,
  titleLead,
  titleAccent,
  tabs,
  activeTab,
  onTabChange,
}: {
  groupId: string
  eyebrow: string
  titleLead: string
  titleAccent: string
  tabs: { id: string; label: string }[]
  activeTab: string
  onTabChange: (id: string) => void
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">{eyebrow}</p>
        <h1 className="text-2xl font-extrabold text-ink mt-0.5">
          {titleLead} <span className="text-brand">{titleAccent}</span>
        </h1>
      </div>
      <div className="floating-pill-capsule p-1 inline-flex flex-wrap items-center gap-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'relative px-3.5 py-1.5 rounded-pill text-xs font-semibold transition-colors',
                isActive ? 'text-white' : 'text-content-muted hover:text-ink',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={`ent-tab-${groupId}`}
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-pill active-navy-pill"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function AnalyticsPage({ onNavigate }: { onNavigate: (page: AdminPageId) => void }) {
  const [tab, setTab] = useState('charts')
  return (
    <div className="space-y-6">
      <PageTabHeader
        groupId="analytics"
        eyebrow="Telemetry & Business Intelligence"
        titleLead="Analytics &"
        titleAccent="Observability"
        tabs={[
          { id: 'charts', label: 'Charts & KPIs' },
          { id: 'funnel', label: 'Funnels, Heatmaps & Pivot' },
          { id: 'traces', label: 'APM Traces & Topology' },
        ]}
        activeTab={tab}
        onTabChange={setTab}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {tab === 'charts' && (
            <>
              <HubModule
                source="dataViz"
                componentKey="sparkline-kpi-grid"
                title="Real-Time Sparkline KPI Matrix"
                subtitle="Multi-metric live executive KPI overview"
                actionLabel="DevOps Console"
                onAction={() => onNavigate('devops')}
                badge="Live"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="dataViz"
                  componentKey="line-area-chart"
                  title="Net Revenue & Active Sessions Trend"
                  subtitle="Interactive time-series comparison across periods"
                  badge="Time-Series"
                />
                <HubModule
                  source="dataViz"
                  componentKey="bar-column-chart"
                  title="Regional Revenue Comparison"
                  subtitle="Grouped column breakdown across territories"
                  badge="Quarterly"
                />
              </div>
            </>
          )}

          {tab === 'funnel' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="dataViz"
                  componentKey="funnel-chart"
                  title="Enterprise Conversion Funnel"
                  subtitle="Lead-to-closed-won stage velocity"
                  badge="Growth"
                />
                <HubModule
                  source="dataViz"
                  componentKey="heatmap-matrix"
                  title="Traffic & Incident Density Heatmap"
                  subtitle="Hourly intensity matrix across days of week"
                  badge="7×24"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="dataViz"
                  componentKey="treemap-chart"
                  title="Revenue Contribution Treemap"
                  subtitle="Proportional ARR distribution by product line"
                  badge="Breakdown"
                />
                <HubModule
                  source="dataViz"
                  componentKey="pivot-table"
                  title="Multi-Dimensional Revenue Pivot Table"
                  subtitle="Slice ARR & expansion metrics by region, segment & quarter"
                  badge="BI Pivot"
                />
              </div>
            </>
          )}

          {tab === 'traces' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <HubModule
                source="flagshipAdmin20"
                componentKey="api-trace-waterfall"
                title="Distributed API Trace Waterfall"
                subtitle="Inspect span timings, DB latency & edge hops"
                badge="APM"
              />
              <HubModule
                source="flagshipAdmin20"
                componentKey="service-topology-map"
                title="Microservice Topology Map"
                subtitle="Interactive service dependency & health graph"
                badge="Mesh"
                badgeVariant="success"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function CrmPage({ onNavigate }: { onNavigate: (page: AdminPageId) => void }) {
  const [tab, setTab] = useState('pipeline')
  return (
    <div className="space-y-6">
      <PageTabHeader
        groupId="crm"
        eyebrow="Revenue Operations"
        titleLead="CRM &"
        titleAccent="Customer Intelligence"
        tabs={[
          { id: 'pipeline', label: 'Deal Pipeline' },
          { id: 'accounts', label: 'Account 360 & Health' },
          { id: 'support', label: 'Tickets, SLA & Risk' },
        ]}
        activeTab={tab}
        onTabChange={setTab}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {tab === 'pipeline' && (
            <>
              <HubModule
                source="flagship"
                componentKey="deal-pipeline-board"
                title="Interactive Deal Pipeline (Drag & Drop)"
                subtitle="Move 12 active enterprise deals across stages and forecast revenue"
                actionLabel="Orders & Billing"
                onAction={() => onNavigate('commerce')}
                badge="12 Deals · Drag & Drop"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="crmSuite"
                  componentKey="forecast-category-rollup"
                  title="Quarterly Forecast Rollup"
                  subtitle="Commit, best-case & weighted pipeline totals"
                  badge="Q4 Forecast"
                  badgeVariant="success"
                />
                <HubModule
                  source="dataViz"
                  componentKey="funnel-chart"
                  title="Pipeline Stage Conversion Funnel"
                  subtitle="Stage-by-stage win rates from Lead to Closed Won"
                  badge="Conversion"
                />
              </div>
            </>
          )}

          {tab === 'accounts' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="enterprise"
                  componentKey="customer-profile-header"
                  title="Key Account Profile Header"
                  subtitle="Executive summary, ARR tier, renewal date & contacts"
                  badge="Enterprise"
                />
                <HubModule
                  source="enterprise"
                  componentKey="account-health-score"
                  title="Account Health Score Breakdown"
                  subtitle="Product adoption, support sentiment & executive alignment"
                  badge="Health 92"
                  badgeVariant="success"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="crmSuite"
                  componentKey="sales-quota-tracker"
                  title="Sales Quota Attainment"
                  subtitle="Rep-by-rep achievement against quarterly targets"
                  badge="Leaderboard"
                />
                <HubModule
                  source="crmSuite"
                  componentKey="customer-360-timeline"
                  title="Customer 360 Activity Timeline"
                  subtitle="Unified emails, renewals, calls & executive notes"
                  badge="Unified"
                />
              </div>
            </>
          )}

          {tab === 'support' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="crmSuite"
                  componentKey="support-ticket-triage"
                  title="Enterprise Ticket Triage"
                  subtitle="SLA-prioritized escalation queue"
                  actionLabel="Open Inbox"
                  onAction={() => onNavigate('inbox')}
                  badge="SLA Queue"
                  badgeVariant="warning"
                />
                <HubModule
                  source="crmSuite"
                  componentKey="sla-breach-countdown"
                  title="Live SLA Breach Countdown"
                  subtitle="Track first-response & resolution timers on Sev-1/Sev-2 tickets"
                  badge="Active Timers"
                  badgeVariant="danger"
                />
              </div>
              <HubModule
                source="crmSuite"
                componentKey="churn-risk-alert-panel"
                title="Account Churn Risk Radar"
                subtitle="Early warning health indicators for renewing enterprise accounts"
                badge="Retention"
                badgeVariant="danger"
              />
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function DevOpsPage({ onNavigate }: { onNavigate: (page: AdminPageId) => void }) {
  const [tab, setTab] = useState('releases')
  return (
    <div className="space-y-6">
      <PageTabHeader
        groupId="devops"
        eyebrow="Engineering, SRE & Developer Platform"
        titleLead="DevOps &"
        titleAccent="API Infrastructure"
        tabs={[
          { id: 'releases', label: 'Releases & Incidents' },
          { id: 'apis', label: 'API Keys & Webhooks' },
          { id: 'data', label: 'SQL, Flags & Env' },
        ]}
        activeTab={tab}
        onTabChange={setTab}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {tab === 'releases' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="release-rollback-pipeline"
                  title="Release & Instant Rollback Pipeline"
                  subtitle="Promote canary builds or roll back to verified snapshots"
                  actionLabel="APM Traces"
                  onAction={() => onNavigate('analytics')}
                  badge="CI/CD"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="incident-response-console"
                  title="Incident Response Console"
                  subtitle="Coordinate war rooms, severity & status updates"
                  badge="On-Call"
                  badgeVariant="warning"
                />
              </div>
              <HubModule
                source="flagshipAdmin20"
                componentKey="alert-escalation-builder"
                title="Alert Escalation Policy Builder"
                subtitle="Configure PagerDuty, Slack & on-call fallback routing tiers"
                badge="Escalation"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="adminSuite"
                  componentKey="log-stream-tail"
                  title="Live Log Stream Tail"
                  subtitle="Filter production stdout, errors & latency spikes"
                  badge="Streaming"
                  badgeVariant="success"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="background-job-queue"
                  title="Background Worker Queue"
                  subtitle="Monitor retries, dead-letter jobs & throughput"
                  badge="Workers"
                />
              </div>
            </>
          )}

          {tab === 'apis' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="enterprise"
                  componentKey="api-key-manager"
                  title="Scoped API Key Manager"
                  subtitle="Issue, rotate & revoke production bearer tokens"
                  actionLabel="Security Vault"
                  onAction={() => onNavigate('security')}
                  badge="Active Keys"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="rate-limit-controller"
                  title="API Rate Limit & Throttling"
                  subtitle="Configure burst quotas per tenant & endpoint tier"
                  badge="Edge Guard"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="enterprise"
                  componentKey="webhook-monitor"
                  title="Webhook Delivery Monitor"
                  subtitle="Inspect payloads, HTTP status codes & retries"
                  badge="99.9% OK"
                  badgeVariant="success"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="webhook-secret-rotator"
                  title="HMAC Webhook Secret Rotator"
                  subtitle="Zero-downtime signing secret rotation"
                  badge="HMAC-SHA256"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="oauth-integrations-hub"
                  title="Connected OAuth Apps Hub"
                  subtitle="Slack, GitHub, Salesforce, Jira & Stripe connectors"
                  badge="OAuth 2.0"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="custom-domain-verifier"
                  title="Custom Domain & DNS Verifier"
                  subtitle="Verify CNAME/TXT records and auto-provision TLS"
                  badge="DNS Ready"
                />
              </div>
            </>
          )}

          {tab === 'data' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="sql-query-console"
                  title="Interactive SQL Query Console"
                  subtitle="Execute read-only analytics queries with tabular output"
                  badge="Postgres"
                />
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="json-config-diff-viewer"
                  title="JSON Config Diff Viewer"
                  subtitle="Compare staging vs. production manifest changes"
                  badge="Diff"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="enterprise"
                  componentKey="feature-flag-panel"
                  title="Feature Flag Rollouts"
                  subtitle="Toggle progressive percentage rollouts per segment"
                  badge="Live Flags"
                />
                <HubModule
                  source="enterprise"
                  componentKey="env-config-editor"
                  title="Environment Secrets & Config"
                  subtitle="Manage encrypted runtime environment variables"
                  badge="Vault"
                />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function SecuritySettingsPage({
  onNavigate,
  theme,
  onSelectTheme,
}: {
  onNavigate: (page: AdminPageId) => void
  theme: 'light' | 'dark' | 'cirrel'
  onSelectTheme: (
    next: 'light' | 'dark' | 'cirrel',
    ev?: React.MouseEvent<HTMLButtonElement>,
  ) => void
}) {
  const [tab, setTab] = useState('threats')
  return (
    <div className="space-y-6">
      <PageTabHeader
        groupId="security"
        eyebrow="Security, Governance & Workspace Configuration"
        titleLead="Security &"
        titleAccent="Platform Settings"
        tabs={[
          { id: 'threats', label: 'Threats, SSL & SSO' },
          { id: 'audit', label: 'Audit, Retention & GDPR' },
          { id: 'platform', label: 'Branding & Maintenance' },
        ]}
        activeTab={tab}
        onTabChange={setTab}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {tab === 'threats' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="threat-login-monitor"
                  title="Threat & Anomalous Login Monitor"
                  subtitle="Detect geo-velocity anomalies and quarantine IPs"
                  actionLabel="Users & MFA"
                  onAction={() => onNavigate('users')}
                  badge="Active Guard"
                  badgeVariant="danger"
                />
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="ssl-certificate-vault"
                  title="SSL / TLS Certificate Vault"
                  subtitle="Monitor auto-renewals, domains & expiry windows"
                  badge="TLS 1.3"
                  badgeVariant="success"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="adminSuite"
                  componentKey="sso-saml-config"
                  title="Enterprise SSO / SAML 2.0"
                  subtitle="Configure Okta, Entra ID & Google Workspace IdPs"
                  badge="SAML"
                />
                <HubModule
                  source="enterprise"
                  componentKey="ip-allowlist-manager"
                  title="CIDR IP Allowlist"
                  subtitle="Restrict admin console access to trusted networks"
                  badge="Firewall"
                />
              </div>
            </>
          )}

          {tab === 'audit' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="enterprise"
                  componentKey="audit-log-viewer"
                  title="Immutable Audit Log Viewer"
                  subtitle="Searchable cryptographic record of admin actions"
                  badge="Verified"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="compliance-checklist"
                  title="SOC 2 & ISO 27001 Readiness"
                  subtitle="Track control evidence & auditor sign-offs"
                  badge="Compliant"
                  badgeVariant="success"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="adminSuite"
                  componentKey="data-retention-policy"
                  title="Data Retention & Archival Policy"
                  subtitle="Configure automated purge schedules for logs & exports"
                  badge="Governance"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="data-export-gdpr-hub"
                  title="GDPR & Privacy Export Hub"
                  subtitle="Process right-to-access & erasure requests"
                  badge="Privacy"
                />
              </div>
            </>
          )}

          {tab === 'platform' && (
            <>
              <GlassSurface variant="strong" className="rounded-xl p-5 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-ink">Appearance</h3>
                  <p className="text-xs text-content-muted mt-0.5">
                    Switch between Light, Dark, and Cirrel Glass modes.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_SNAPPY}
                    type="button"
                    onClick={(e) => onSelectTheme('light', e)}
                    className={cn(
                      'text-left p-3.5 rounded-xl border transition-all flex flex-col gap-2',
                      theme === 'light'
                        ? 'border-brand bg-brand-soft/45'
                        : 'border-line/70 bg-surface/45 hover:border-line-strong',
                    )}
                  >
                    <div className="h-11 w-full rounded-lg border border-slate-300 bg-gradient-to-br from-slate-200 via-amber-100/70 to-teal-100/70" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-ink inline-flex items-center gap-1.5">
                        <Sun className="w-3.5 h-3.5 text-brand" /> Light Mode
                      </span>
                      {theme === 'light' && (
                        <span className="text-[11px] font-semibold text-brand">Active</span>
                      )}
                    </div>
                    <p className="text-[11px] text-content-muted">
                      Crisp frosted light cards with deep obsidian sidebar &amp; KPIs
                    </p>
                  </motion.button>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_SNAPPY}
                    type="button"
                    onClick={(e) => onSelectTheme('dark', e)}
                    className={cn(
                      'text-left p-3.5 rounded-xl border transition-all flex flex-col gap-2',
                      theme === 'dark'
                        ? 'border-brand bg-brand-soft/45'
                        : 'border-line/70 bg-surface/45 hover:border-line-strong',
                    )}
                  >
                    <div className="h-11 w-full rounded-lg border border-zinc-700 bg-gradient-to-br from-zinc-900 via-slate-800 to-zinc-900" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-ink inline-flex items-center gap-1.5">
                        <Moon className="w-3.5 h-3.5 text-brand" /> Dark Mode
                      </span>
                      {theme === 'dark' && (
                        <span className="text-[11px] font-semibold text-brand">Active</span>
                      )}
                    </div>
                    <p className="text-[11px] text-content-muted">
                      Calm matte graphite workspace with subtle silk depth
                    </p>
                  </motion.button>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_SNAPPY}
                    type="button"
                    onClick={(e) => onSelectTheme('cirrel', e)}
                    className={cn(
                      'text-left p-3.5 rounded-xl border transition-all flex flex-col gap-2',
                      theme === 'cirrel'
                        ? 'border-brand bg-brand-soft/45'
                        : 'border-line/70 bg-surface/45 hover:border-line-strong',
                    )}
                  >
                    <div
                      className="h-11 w-full rounded-lg border border-white/70 relative overflow-hidden"
                      style={{
                        background:
                          'linear-gradient(140deg, #dce8f8 0%, #edf2f9 45%, #e2f1ee 100%)',
                      }}
                    >
                      <span
                        className="absolute -left-2 top-2 h-9 w-9 rounded-full blur-[3px]"
                        style={{
                          background: 'radial-gradient(circle at 32% 28%, #b9dcff, #0a5ad6)',
                        }}
                      />
                      <span
                        className="absolute right-3 -top-2 h-7 w-7 rounded-full blur-[3px]"
                        style={{
                          background: 'radial-gradient(circle at 30% 28%, #dbeafe, #2563eb)',
                        }}
                      />
                      <span
                        className="absolute right-0 -bottom-3 h-8 w-8 rounded-full blur-[3px]"
                        style={{
                          background: 'radial-gradient(circle at 34% 30%, #dcfbff, #129cb6)',
                        }}
                      />
                      <span
                        className="absolute left-1/2 bottom-0 h-5 w-5 rounded-full blur-[2px]"
                        style={{
                          background: 'radial-gradient(circle at 34% 30%, #e1fff0, #1fae79)',
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-ink inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-brand" /> Cirrel Glass
                      </span>
                      {theme === 'cirrel' && (
                        <span className="text-[11px] font-semibold text-brand">Active</span>
                      )}
                    </div>
                    <p className="text-[11px] text-content-muted">
                      Softly blurred sculpted spheres showcasing frosted glassmorphism
                    </p>
                  </motion.button>
                </div>
              </GlassSurface>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="whitelabel-branding-studio"
                  title="White-Label Branding Studio"
                  subtitle="Customize tenant accents, logos & custom domains"
                  badge="Studio"
                />
                <HubModule
                  source="flagshipAdmin20"
                  componentKey="email-template-studio"
                  title="Transactional Email Studio"
                  subtitle="Edit welcome, invoice & MFA templates live"
                  badge="Templates"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <HubModule
                  source="adminSuite"
                  componentKey="backup-snapshot-manager"
                  title="Automated Backup Snapshots"
                  subtitle="Create point-in-time DB snapshots & verify restores"
                  badge="Snapshots"
                />
                <HubModule
                  source="adminSuite"
                  componentKey="maintenance-mode-switch"
                  title="Maintenance Mode & Status Banner"
                  subtitle="Schedule planned downtime notices & read-only mode"
                  badge="Operations"
                  badgeVariant="warning"
                />
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
