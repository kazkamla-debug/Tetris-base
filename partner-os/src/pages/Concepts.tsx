import { PageHeader, Section, Card, Pill } from '../components/ui'
import { useConcepts } from '../data/concepts'
import { useI18n } from '../i18n/core'

const toneFor = (id: string): 'strategy' | 'enablement' | 'forecast' =>
  id === 'brownfield' ? 'strategy' : id === 'greenfield' ? 'enablement' : 'forecast'

export default function Concepts() {
  const { t } = useI18n()
  const conceptList = useConcepts()
  return (
    <>
      <PageHeader eyebrow={t('concepts.eyebrow')} title={t('concepts.title')} desc={t('concepts.desc')} />

      <Section>
        <div className="stack" style={{ gap: 16 }}>
          {conceptList.map((c) => (
            <Card key={c.id}>
              <div className="row mb-2">
                <Pill variant={toneFor(c.id)} dot>{c.term}</Pill>
                <span className="muted small">{c.short}</span>
              </div>
              <p className="mb-3">{c.full}</p>
              <div className="field-label">{t('concepts.examples')}</div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {c.examples.map((e, i) => <li key={i} className="muted">{e}</li>)}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
