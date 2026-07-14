import { PageHeader, Section } from '../components/ui'
import { planPhases } from '../data/pipeline'

export default function Plan90() {
  return (
    <>
      <PageHeader
        eyebrow="Operating plan"
        title="90-Day Action Plan"
        desc="From alignment to enablement to forecast discipline — the first 90 days of building a repeatable partner revenue engine in Japan."
      />

      <Section>
        <div className="plan-cols">
          {planPhases.map((phase, idx) => (
            <div key={phase.days} className={`plan-col p${idx + 1}`}>
              <div className="plan-head">
                <div className="ph-days">{phase.days}</div>
                <div className="ph-title">{phase.title}</div>
              </div>
              <div className="plan-body">
                <ul>
                  {phase.items.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
