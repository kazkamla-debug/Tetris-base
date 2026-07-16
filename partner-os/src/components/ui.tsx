import type { ReactNode } from 'react'
import { useI18n } from '../i18n/core'
import type { ui } from '../i18n/ui'

/* ---------- PageHeader ---------- */
export function PageHeader({ eyebrow, title, desc }: { eyebrow?: string; title: string; desc?: ReactNode }) {
  return (
    <header className="page-header">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      {desc && <div className="desc">{desc}</div>}
    </header>
  )
}

/* ---------- Section ---------- */
export function Section({ title, desc, children, right }: { title?: string; desc?: ReactNode; children: ReactNode; right?: ReactNode }) {
  return (
    <section className="section">
      {(title || right) && (
        <div className="section-head">
          <div>
            {title && <div className="section-title">{title}</div>}
            {desc && <div className="section-desc">{desc}</div>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  )
}

/* ---------- Card ---------- */
export function Card({ children, className = '', pad = true }: { children: ReactNode; className?: string; pad?: boolean }) {
  return <div className={`card ${pad ? 'card-pad' : ''} ${className}`}>{children}</div>
}

/* ---------- StatCard ---------- */
type Tone = 'strategy' | 'enablement' | 'forecast' | 'risk'
export function StatCard({ label, value, sub, tone = 'strategy', info }: { label: string; value: ReactNode; sub?: ReactNode; tone?: Tone; info?: string }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div className="stat-label">
        {label}
        {info && <Tooltip text={info} />}
      </div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  )
}

/* ---------- Badge / StatusPill ---------- */
type PillVariant =
  | 'strategy' | 'enablement' | 'forecast' | 'neutral'
  | 'ok' | 'warn' | 'risk' | 'brownfield' | 'greenfield'

export function Pill({ children, variant = 'neutral', dot = false }: { children: ReactNode; variant?: PillVariant; dot?: boolean }) {
  return (
    <span className={`pill pill-${variant}`}>
      {dot && <span className="dot" />}
      {children}
    </span>
  )
}

export function ConfidencePill({ level }: { level: 'High' | 'Medium' | 'Low' }) {
  const { t } = useI18n()
  const variant: PillVariant = level === 'High' ? 'ok' : level === 'Medium' ? 'warn' : 'risk'
  return <Pill variant={variant} dot>{t(`conf.${level}` as keyof typeof ui)}</Pill>
}

export function OpportunityTypePill({ type }: { type: 'Brownfield' | 'Greenfield' }) {
  const { t } = useI18n()
  return (
    <Tooltip variant="wrap" text={type === 'Brownfield' ? t('tip.brownfield') : t('tip.greenfield')}>
      <Pill variant={type === 'Brownfield' ? 'brownfield' : 'greenfield'} dot>
        {t(`type.${type}` as keyof typeof ui)}
      </Pill>
    </Tooltip>
  )
}

export function SourcingPill({ sourcing }: { sourcing: 'Partner-sourced' | 'Partner-influenced' }) {
  const { t } = useI18n()
  return (
    <Pill variant={sourcing === 'Partner-sourced' ? 'strategy' : 'enablement'}>
      {t(`sourcing.${sourcing}` as keyof typeof ui)}
    </Pill>
  )
}

export function OnboardingPill({ status }: { status: string }) {
  const { t } = useI18n()
  const s = status.toLowerCase()
  const variant: PillVariant = s === 'enabled' || s === 'active' ? 'ok' : s === 'onboarding' ? 'warn' : 'neutral'
  return <Pill variant={variant} dot>{t(`onboarding.${status}` as keyof typeof ui)}</Pill>
}

/* ---------- Tooltip ---------- */
export function Tooltip({ text, children, variant = 'icon' }: { text: ReactNode; children?: ReactNode; variant?: 'icon' | 'wrap' }) {
  return (
    <span className="tooltip">
      {variant === 'wrap' && children ? (
        <span className="tip-trigger-wrap">{children}</span>
      ) : (
        <span className="tip-info" aria-label="More info">i</span>
      )}
      <span className="tip-body" role="tooltip">{text}</span>
    </span>
  )
}

/* ---------- Table ---------- */
export function Table({ columns, children }: { columns: string[]; children: ReactNode }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

/* ---------- EmptyState ---------- */
export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty-state">{children}</div>
}
