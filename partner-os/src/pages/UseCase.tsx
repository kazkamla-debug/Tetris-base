import { useEffect, useState } from 'react'
import { PageHeader, Section, Card, Pill } from '../components/ui'
import { generateUseCase, defaultUseCaseInput } from '../lib/useCaseGenerator'
import type { UseCaseInput, UseCaseOutput } from '../lib/useCaseGenerator'
import { usePartners } from '../data/partners'
import { useAccounts } from '../data/accounts'
import { useI18n } from '../i18n/core'

export default function UseCase() {
  const { t, lang } = useI18n()
  const partners = usePartners()
  const accounts = useAccounts()
  const [input, setInput] = useState<UseCaseInput>(() => defaultUseCaseInput(lang))
  const [output, setOutput] = useState<UseCaseOutput | null>(() => generateUseCase(defaultUseCaseInput(lang), lang))

  useEffect(() => {
    const next = defaultUseCaseInput(lang)
    setInput(next)
    setOutput(generateUseCase(next, lang))
  }, [lang])

  const set = <K extends keyof UseCaseInput>(key: K, value: UseCaseInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }))

  return (
    <>
      <PageHeader eyebrow={t('uc.eyebrow')} title={t('uc.title')} desc={t('uc.desc')} />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <Card>
          <Section title={t('uc.inputs')}>
            <div className="form-grid">
              <div>
                <label className="field-label">{t('uc.f.partner')}</label>
                <select className="inp" value={input.partnerName} onChange={(e) => set('partnerName', e.target.value)}>
                  {partners.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="field-label">{t('uc.f.account')}</label>
                <select className="inp" value={input.targetAccount} onChange={(e) => set('targetAccount', e.target.value)}>
                  {accounts.map((a) => <option key={a.id} value={a.name}>{a.name}</option>)}
                </select>
              </div>
              <div>
                <label className="field-label">{t('uc.f.industry')}</label>
                <input className="inp" value={input.industry} onChange={(e) => set('industry', e.target.value)} />
              </div>
              <div>
                <label className="field-label">{t('uc.f.type')}</label>
                <select className="inp" value={input.opportunityType} onChange={(e) => set('opportunityType', e.target.value as UseCaseInput['opportunityType'])}>
                  <option value="Brownfield">{t('type.Brownfield')}</option>
                  <option value="Greenfield">{t('type.Greenfield')}</option>
                </select>
              </div>
              <div className="full">
                <label className="field-label">{t('uc.f.businessPain')}</label>
                <textarea className="inp" value={input.businessPain} onChange={(e) => set('businessPain', e.target.value)} />
              </div>
              <div className="full">
                <label className="field-label">{t('uc.f.technicalPain')}</label>
                <textarea className="inp" value={input.technicalPain} onChange={(e) => set('technicalPain', e.target.value)} />
              </div>
              <div className="full">
                <label className="field-label">{t('uc.f.system')}</label>
                <textarea className="inp" value={input.systemSituation} onChange={(e) => set('systemSituation', e.target.value)} />
              </div>
              <div className="full">
                <label className="field-label">{t('uc.f.outcome')}</label>
                <textarea className="inp" value={input.desiredOutcome} onChange={(e) => set('desiredOutcome', e.target.value)} />
              </div>
            </div>
            <div className="row mt-3">
              <button className="btn" onClick={() => setOutput(generateUseCase(input, lang))}>{t('uc.generate')}</button>
              <button
                className="btn btn-secondary"
                onClick={() => { const next = defaultUseCaseInput(lang); setInput(next); setOutput(generateUseCase(next, lang)) }}
              >
                {t('uc.reset')}
              </button>
            </div>
          </Section>
        </Card>

        <div>
          {output ? (
            <div className="output-block">
              <div className="output-item">
                <h4>{t('uc.o.useCases')}</h4>
                <div className="tag-list">
                  {output.recommendedUseCases.map((u) => <Pill key={u} variant="strategy" dot>{u}</Pill>)}
                </div>
              </div>
              <div className="output-item">
                <h4>{t('uc.o.why')}</h4>
                <ul>{output.whyRelevant.map((w, i) => <li key={i}>{w}</li>)}</ul>
              </div>
              <div className="output-item">
                <h4>{t('uc.o.pov')}</h4>
                <p>{output.povScope}</p>
              </div>
              <div className="output-item">
                <h4>{t('uc.o.metrics')}</h4>
                <ul>{output.successMetrics.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <div className="output-item">
                <h4>{t('uc.o.stakeholders')}</h4>
                <ul>{output.requiredStakeholders.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <div className="output-item">
                <h4>{t('uc.o.partnerRole')}</h4>
                <p>{output.partnerRole}</p>
              </div>
              <div className="output-item">
                <h4>{t('uc.o.cognitionRole')}</h4>
                <p>{output.cognitionRole}</p>
              </div>
              <div className="output-item" style={{ marginBottom: 0 }}>
                <h4>{t('uc.o.next')}</h4>
                <p>{output.nextAction}</p>
              </div>
            </div>
          ) : (
            <div className="empty-state">{t('uc.empty')}</div>
          )}
        </div>
      </div>
    </>
  )
}
