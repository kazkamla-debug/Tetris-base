import { PageHeader, Section } from '../components/ui'
import { usePlanPhases } from '../data/pipeline'
import { useI18n } from '../i18n/core'

export default function Plan90() {
  const { t } = useI18n()
  const planPhases = usePlanPhases()
  return (
    <>
      <PageHeader eyebrow={t('plan.eyebrow')} title={t('plan.title')} desc={t('plan.desc')} />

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
