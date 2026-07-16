import { PageHeader, Section, Card, Pill, ConfidencePill, OpportunityTypePill } from '../components/ui'
import { useWeeklyReview, formatJPY } from '../data/pipeline'
import type { Opportunity } from '../data/opportunities'
import { useI18n } from '../i18n/core'
import type { ReactNode } from 'react'

function OppRow({ o }: { o: Opportunity }) {
  return (
    <div className="spread" style={{ padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontWeight: 600 }}>{o.accountName}</div>
        <div className="muted small">{o.name} · {o.partner}</div>
      </div>
      <div className="row">
        <OpportunityTypePill type={o.opportunityType} />
        <Pill variant="neutral">{formatJPY(o.amountJPY)}</Pill>
        <ConfidencePill level={o.forecastConfidence} />
      </div>
    </div>
  )
}

function ListCard({ title, count, children, tone }: { title: string; count?: number; children: ReactNode; tone?: 'strategy' | 'enablement' | 'forecast' }) {
  return (
    <Card>
      <div className="section-head" style={{ marginBottom: 8 }}>
        <div className="section-title">{title}</div>
        {count !== undefined && <Pill variant={tone ?? 'neutral'}>{count}</Pill>}
      </div>
      {children}
    </Card>
  )
}

export default function WeeklyReview() {
  const { t } = useI18n()
  const w = useWeeklyReview()
  const sourcedTotal = w.partnerSourced.reduce((t, o) => t + o.amountJPY, 0)
  const influencedTotal = w.partnerInfluenced.reduce((t, o) => t + o.amountJPY, 0)

  return (
    <>
      <PageHeader eyebrow={t('wk.eyebrow')} title={t('wk.title')} desc={t('wk.desc')} />

      <Section title={t('wk.movement')}>
        <div className="grid-3">
          <ListCard title={t('wk.new')} count={w.newOpportunities.length} tone="enablement">
            {w.newOpportunities.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title={t('wk.updated')} count={w.updated.length} tone="strategy">
            {w.updated.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title={t('wk.stalled')} count={w.stalled.length} tone="forecast">
            {w.stalled.length ? w.stalled.map((o) => <OppRow key={o.id} o={o} />) : <div className="muted small">{t('common.noneThisWeek')}</div>}
          </ListCard>
        </div>
      </Section>

      <Section title={t('wk.bySourcing')}>
        <div className="grid-2">
          <ListCard title={`${t('sourcing.Partner-sourced')} · ${formatJPY(sourcedTotal)}`}>
            {w.partnerSourced.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title={`${t('sourcing.Partner-influenced')} · ${formatJPY(influencedTotal)}`}>
            {w.partnerInfluenced.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
        </div>
      </Section>

      <Section title={t('wk.byConfidence')}>
        <div className="grid-3">
          <ListCard title={t('wk.high')} count={w.high.length} tone="enablement">
            {w.high.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title={t('wk.medium')} count={w.medium.length} tone="forecast">
            {w.medium.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title={t('wk.low')} count={w.low.length} tone="forecast">
            {w.low.length ? w.low.map((o) => <OppRow key={o.id} o={o} />) : <div className="muted small">{t('common.none')}</div>}
          </ListCard>
        </div>
      </Section>

      <Section title={t('wk.rsf')}>
        <div className="grid-3">
          <ListCard title={t('wk.keyRisks')}>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {w.keyRisks.map((r, i) => <li key={i} className="small"><strong>{r.account}:</strong> <span className="muted">{r.risk}</span></li>)}
            </ul>
          </ListCard>
          <ListCard title={t('wk.support')}>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {w.requiredSupport.map((r, i) => <li key={i} className="small"><strong>{r.account}:</strong> <span className="muted">{r.support}</span></li>)}
            </ul>
          </ListCard>
          <ListCard title={t('wk.changes')}>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {w.forecastChanges.map((r, i) => <li key={i} className="small"><strong>{r.account}:</strong> <span className="muted">{r.change}</span></li>)}
            </ul>
          </ListCard>
        </div>
      </Section>

      <Section title={t('wk.priorities')}>
        <Card>
          <ol style={{ margin: 0, paddingLeft: 18 }}>
            {w.nextWeekPriorities.map((p, i) => <li key={i} style={{ marginBottom: 6 }}>{p}</li>)}
          </ol>
        </Card>
      </Section>
    </>
  )
}
