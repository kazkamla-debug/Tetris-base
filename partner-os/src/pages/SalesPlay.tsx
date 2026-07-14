import { useState } from 'react'
import { PageHeader, Section, Card } from '../components/ui'
import { generateSalesPlay, defaultSalesPlayInput } from '../lib/salesPlayGenerator'
import type { SalesPlayInput, SalesPlayOutput } from '../lib/salesPlayGenerator'
import { partners } from '../data/partners'
import { accounts } from '../data/accounts'

const useCaseOptions = [
  'Test generation + Devin Review on legacy Java',
  'Legacy code understanding + backlog reduction',
  'Modernization preparation',
  'COBOL-to-Java migration preparation',
  'Internal tool + MVP development, productivity acceleration',
]

export default function SalesPlay() {
  const [input, setInput] = useState<SalesPlayInput>(defaultSalesPlayInput)
  const [output, setOutput] = useState<SalesPlayOutput | null>(() => generateSalesPlay(defaultSalesPlayInput))

  const set = <K extends keyof SalesPlayInput>(key: K, value: SalesPlayInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }))

  return (
    <>
      <PageHeader
        eyebrow="Enablement → pipeline"
        title="Partner Sales Play Generator"
        desc="Generate a partner-specific sales play for the Japanese enterprise IT market. Emphasis adapts to each partner's strengths."
      />

      <Card className="mb-3">
        <Section title="Inputs">
          <div className="form-grid">
            <div>
              <label className="field-label">Partner</label>
              <select className="inp" value={input.partnerName} onChange={(e) => set('partnerName', e.target.value)}>
                {partners.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Target account</label>
              <select className="inp" value={input.targetAccount} onChange={(e) => set('targetAccount', e.target.value)}>
                {accounts.map((a) => <option key={a.id} value={a.name}>{a.name}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Opportunity type</label>
              <select className="inp" value={input.opportunityType} onChange={(e) => set('opportunityType', e.target.value as SalesPlayInput['opportunityType'])}>
                <option value="Brownfield">Brownfield</option>
                <option value="Greenfield">Greenfield</option>
              </select>
            </div>
            <div>
              <label className="field-label">Use case</label>
              <select className="inp" value={input.useCase} onChange={(e) => set('useCase', e.target.value)}>
                {useCaseOptions.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div className="row mt-3">
            <button className="btn" onClick={() => setOutput(generateSalesPlay(input))}>Generate Sales Play</button>
            <button className="btn btn-secondary" onClick={() => { setInput(defaultSalesPlayInput); setOutput(generateSalesPlay(defaultSalesPlayInput)) }}>Reset example</button>
          </div>
        </Section>
      </Card>

      {output && (
        <div className="output-block">
          <div className="grid-2">
            <div className="output-item"><h4>Entry point</h4><p>{output.entryPoint}</p></div>
            <div className="output-item"><h4>Target persona</h4><p>{output.targetPersona}</p></div>
          </div>
          <div className="output-item"><h4>First meeting narrative</h4><p>{output.firstMeetingNarrative}</p></div>
          <div className="grid-2">
            <div className="output-item">
              <h4>Discovery questions</h4>
              <ul>{output.discoveryQuestions.map((q, i) => <li key={i}>{q}</li>)}</ul>
            </div>
            <div className="output-item">
              <h4>Demo flow</h4>
              <ul>{output.demoFlow.map((d, i) => <li key={i}>{d}</li>)}</ul>
            </div>
          </div>
          <div className="grid-2">
            <div className="output-item"><h4>PoV proposal</h4><p>{output.povProposal}</p></div>
            <div className="output-item"><h4>ROI narrative</h4><p>{output.roiNarrative}</p></div>
          </div>
          <div className="output-item">
            <h4>Objection handling</h4>
            <ul>
              {output.objectionHandling.map((o, i) => (
                <li key={i}><strong>{o.objection}</strong> — {o.response}</li>
              ))}
            </ul>
          </div>
          <div className="output-item" style={{ marginBottom: 0 }}><h4>Next step</h4><p>{output.nextStep}</p></div>
        </div>
      )}
    </>
  )
}
