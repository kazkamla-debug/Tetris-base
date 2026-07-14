import { useState } from 'react'
import { PageHeader, Section, Card, ConfidencePill, Tooltip } from '../components/ui'
import { scoreItems, scoreForecast, emptyScoreCard } from '../lib/forecastScoring'
import type { ScoreCard } from '../data/opportunities'
import { opportunities } from '../data/opportunities'

export default function Forecast() {
  const [card, setCard] = useState<ScoreCard>({ ...opportunities[0].scorecard })
  const [selectedOpp, setSelectedOpp] = useState(opportunities[0].id)

  const result = scoreForecast(card)

  const toggle = (key: keyof ScoreCard) => setCard((prev) => ({ ...prev, [key]: !prev[key] }))

  const prefill = (id: string) => {
    setSelectedOpp(id)
    const opp = opportunities.find((o) => o.id === id)
    if (opp) setCard({ ...opp.scorecard })
  }

  return (
    <>
      <PageHeader
        eyebrow="Forecast discipline"
        title="Forecast Confidence Scoring"
        desc="Score an opportunity against 9 qualification criteria. 7+ = High, 4–6 = Medium, else Low."
      />

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 320px', alignItems: 'start' }}>
        <Card>
          <Section
            title="Scorecard"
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
                    <strong>{item.label}</strong>
                    <Tooltip text={item.hint} />
                  </label>
                </li>
              ))}
            </ul>
            <div className="row mt-3">
              <button className="btn btn-secondary" onClick={() => setCard({ ...emptyScoreCard })}>Clear all</button>
            </div>
          </Section>
        </Card>

        <Card>
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div className="muted small">Forecast confidence</div>
            <div style={{ fontSize: 44, fontWeight: 800, margin: '8px 0', letterSpacing: '-0.02em' }}>
              {result.score}<span className="soft" style={{ fontSize: 22 }}>/{result.total}</span>
            </div>
            <ConfidencePill level={result.confidence} />
          </div>
          <p className="muted small mt-3">{result.rationale}</p>
          <Section title="Thresholds">
            <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
              <li>High — 7 or more criteria met</li>
              <li>Medium — 4 to 6 criteria met</li>
              <li>Low — 3 or fewer criteria met</li>
            </ul>
          </Section>
        </Card>
      </div>
    </>
  )
}
