import { PageHeader, Section, Card, Pill, ConfidencePill, OpportunityTypePill } from '../components/ui'
import { buildWeeklyReview, formatJPY } from '../data/pipeline'
import type { Opportunity } from '../data/opportunities'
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
  const w = buildWeeklyReview()
  const sourcedTotal = w.partnerSourced.reduce((t, o) => t + o.amountJPY, 0)
  const influencedTotal = w.partnerInfluenced.reduce((t, o) => t + o.amountJPY, 0)

  return (
    <>
      <PageHeader
        eyebrow="Forecast discipline"
        title="Weekly Partner Pipeline Review"
        desc="The operating rhythm: what's new, what moved, what's stalled, pipeline by sourcing and confidence, risks, required support and next-week priorities."
      />

      <Section title="Pipeline movement">
        <div className="grid-3">
          <ListCard title="New opportunities" count={w.newOpportunities.length} tone="enablement">
            {w.newOpportunities.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title="Updated" count={w.updated.length} tone="strategy">
            {w.updated.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title="Stalled" count={w.stalled.length} tone="forecast">
            {w.stalled.length ? w.stalled.map((o) => <OppRow key={o.id} o={o} />) : <div className="muted small">None this week.</div>}
          </ListCard>
        </div>
      </Section>

      <Section title="Pipeline by sourcing">
        <div className="grid-2">
          <ListCard title={`Partner-sourced · ${formatJPY(sourcedTotal)}`}>
            {w.partnerSourced.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title={`Partner-influenced · ${formatJPY(influencedTotal)}`}>
            {w.partnerInfluenced.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
        </div>
      </Section>

      <Section title="Pipeline by forecast confidence">
        <div className="grid-3">
          <ListCard title="High confidence" count={w.high.length} tone="enablement">
            {w.high.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title="Medium confidence" count={w.medium.length} tone="forecast">
            {w.medium.map((o) => <OppRow key={o.id} o={o} />)}
          </ListCard>
          <ListCard title="Low confidence" count={w.low.length} tone="forecast">
            {w.low.length ? w.low.map((o) => <OppRow key={o.id} o={o} />) : <div className="muted small">None.</div>}
          </ListCard>
        </div>
      </Section>

      <Section title="Risks, support & forecast changes">
        <div className="grid-3">
          <ListCard title="Key risks">
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {w.keyRisks.map((r, i) => <li key={i} className="small"><strong>{r.account}:</strong> <span className="muted">{r.risk}</span></li>)}
            </ul>
          </ListCard>
          <ListCard title="Required support">
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {w.requiredSupport.map((r, i) => <li key={i} className="small"><strong>{r.account}:</strong> <span className="muted">{r.support}</span></li>)}
            </ul>
          </ListCard>
          <ListCard title="Forecast changes">
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {w.forecastChanges.map((r, i) => <li key={i} className="small"><strong>{r.account}:</strong> <span className="muted">{r.change}</span></li>)}
            </ul>
          </ListCard>
        </div>
      </Section>

      <Section title="Next week priorities">
        <Card>
          <ol style={{ margin: 0, paddingLeft: 18 }}>
            {w.nextWeekPriorities.map((p, i) => <li key={i} style={{ marginBottom: 6 }}>{p}</li>)}
          </ol>
        </Card>
      </Section>
    </>
  )
}
