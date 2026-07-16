import { useState } from 'react'
import { PageHeader, Section, Card, ConfidencePill, Tooltip } from '../components/ui'
import { scoreItems, scoreForecast, emptyScoreCard } from '../lib/forecastScoring'
import type { ScoreCard } from '../data/opportunities'
import { useOpportunities } from '../data/opportunities'
import { useI18n } from '../i18n/core'

export default function Forecast() {
  const { t, lang, L } = useI18n()
  const opportunities = useOpportunities()
  const [card, setCard] = useState<ScoreCard>(() => ({ ...opportunities[0].scorecard }))
  const [selectedOpp, setSelectedOpp] = useState(opportunities[0].id)

  const result = scoreForecast(card, lang)

  const toggle = (key: keyof ScoreCard) => setCard((prev) => ({ ...prev, [key]: !prev[key] }))

  const prefill = (id: string) => {
    setSelectedOpp(id)
    const opp = opportunities.find((o) => o.id === id)
    if (opp) setCard({ ...opp.scorecard })
  }

  return (
    <>
      <PageHeader eyebrow={t('fc.eyebrow')} title={t('fc.title')} desc={t('fc.desc')} />

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 320px', alignItems: 'start' }}>
        <Card>
          <Section
            title={t('fc.scorecard')}
            right={
              <select className="inp" style={{ width: 260 }} value={selectedOpp} onChange={(e) => prefill(e.target.value)}>
                {opportunities.map((o) => <option key={o.id} value={o.id}>{o.accountName}</option>)}
              </select>
            }
          >
            <ul className="list-check">
              {scoreItems.map((item) => (
                <li key={item.key}>
                  <input type="checkbox" checked={card[item.key]} onChange={() => toggle(item.key)} id={item.key} />
                  <label htmlFor={item.key} style={{ cursor: 'pointer', flex: 1 }}>
                    <strong>{L(item.label)}</strong>
                    <Tooltip text={L(item.hint)} />
                  </label>
                </li>
              ))}
            </ul>
            <div className="row mt-3">
              <button className="btn btn-secondary" onClick={() => setCard({ ...emptyScoreCard })}>{t('fc.clear')}</button>
            </div>
          </Section>
        </Card>

        <Card>
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div className="muted small">{t('fc.confidence')}</div>
            <div style={{ fontSize: 44, fontWeight: 800, margin: '8px 0', letterSpacing: '-0.02em' }}>
              {result.score}<span className="soft" style={{ fontSize: 22 }}>/{result.total}</span>
            </div>
            <ConfidencePill level={result.confidence} />
          </div>
          <p className="muted small mt-3">{result.rationale}</p>
          <Section title={t('fc.thresholds')}>
            <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
              <li>{t('fc.th.high')}</li>
              <li>{t('fc.th.medium')}</li>
              <li>{t('fc.th.low')}</li>
            </ul>
          </Section>
        </Card>
      </div>
    </>
  )
}
