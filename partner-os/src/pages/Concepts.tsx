import { PageHeader, Section, Card, Pill } from '../components/ui'
import { conceptList } from '../data/concepts'

const toneFor = (term: string): 'strategy' | 'enablement' | 'forecast' =>
  term === 'Brownfield' ? 'strategy' : term === 'Greenfield' ? 'enablement' : 'forecast'

export default function Concepts() {
  return (
    <>
      <PageHeader
        eyebrow="Reference"
        title="Concept Guide"
        desc="Plain-language definitions for the core terms used across the operating system. These also appear as tooltips where the terms are used."
      />

      <Section>
        <div className="stack" style={{ gap: 16 }}>
          {conceptList.map((c) => (
            <Card key={c.term}>
              <div className="row mb-2">
                <Pill variant={toneFor(c.term)} dot>{c.term}</Pill>
                <span className="muted small">{c.short}</span>
              </div>
              <p className="mb-3">{c.full}</p>
              <div className="field-label">Examples</div>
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
