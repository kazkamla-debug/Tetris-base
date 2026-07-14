import { useState } from 'react'
import { PageHeader, Section, Card, Pill } from '../components/ui'
import { generateUseCase, defaultUseCaseInput } from '../lib/useCaseGenerator'
import type { UseCaseInput, UseCaseOutput } from '../lib/useCaseGenerator'
import { partners } from '../data/partners'
import { accounts } from '../data/accounts'

export default function UseCase() {
  const [input, setInput] = useState<UseCaseInput>(defaultUseCaseInput)
  const [output, setOutput] = useState<UseCaseOutput | null>(() => generateUseCase(defaultUseCaseInput))

  const set = <K extends keyof UseCaseInput>(key: K, value: UseCaseInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }))

  return (
    <>
      <PageHeader
        eyebrow="Enablement → pipeline"
        title="Use Case Hypothesis Generator"
        desc="Turn a partner + account context into a structured Devin use-case hypothesis. Rule-based; runs entirely client-side."
      />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <Card>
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
                <label className="field-label">Industry</label>
                <input className="inp" value={input.industry} onChange={(e) => set('industry', e.target.value)} />
              </div>
              <div>
                <label className="field-label">Opportunity type</label>
                <select className="inp" value={input.opportunityType} onChange={(e) => set('opportunityType', e.target.value as UseCaseInput['opportunityType'])}>
                  <option value="Brownfield">Brownfield</option>
                  <option value="Greenfield">Greenfield</option>
                </select>
              </div>
              <div className="full">
                <label className="field-label">Business pain</label>
                <textarea className="inp" value={input.businessPain} onChange={(e) => set('businessPain', e.target.value)} />
              </div>
              <div className="full">
                <label className="field-label">Technical pain</label>
                <textarea className="inp" value={input.technicalPain} onChange={(e) => set('technicalPain', e.target.value)} />
              </div>
              <div className="full">
                <label className="field-label">Existing system / codebase situation</label>
                <textarea className="inp" value={input.systemSituation} onChange={(e) => set('systemSituation', e.target.value)} />
              </div>
              <div className="full">
                <label className="field-label">Desired business outcome</label>
                <textarea className="inp" value={input.desiredOutcome} onChange={(e) => set('desiredOutcome', e.target.value)} />
              </div>
            </div>
            <div className="row mt-3">
              <button className="btn" onClick={() => setOutput(generateUseCase(input))}>Generate Use Case Hypothesis</button>
              <button className="btn btn-secondary" onClick={() => { setInput(defaultUseCaseInput); setOutput(generateUseCase(defaultUseCaseInput)) }}>Reset example</button>
            </div>
          </Section>
        </Card>

        <div>
          {output ? (
            <div className="output-block">
              <div className="output-item">
                <h4>Recommended Devin use cases</h4>
                <div className="tag-list">
                  {output.recommendedUseCases.map((u) => <Pill key={u} variant="strategy" dot>{u}</Pill>)}
                </div>
              </div>
              <div className="output-item">
                <h4>Why relevant</h4>
                <ul>{output.whyRelevant.map((w, i) => <li key={i}>{w}</li>)}</ul>
              </div>
              <div className="output-item">
                <h4>Suggested PoV scope</h4>
                <p>{output.povScope}</p>
              </div>
              <div className="output-item">
                <h4>Success metrics</h4>
                <ul>{output.successMetrics.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <div className="output-item">
                <h4>Required stakeholders</h4>
                <ul>{output.requiredStakeholders.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <div className="output-item">
                <h4>Partner role</h4>
                <p>{output.partnerRole}</p>
              </div>
              <div className="output-item">
                <h4>Cognition role</h4>
                <p>{output.cognitionRole}</p>
              </div>
              <div className="output-item" style={{ marginBottom: 0 }}>
                <h4>Recommended next action</h4>
                <p>{output.nextAction}</p>
              </div>
            </div>
          ) : (
            <div className="empty-state">Fill in the inputs and generate a hypothesis.</div>
          )}
        </div>
      </div>
    </>
  )
}
