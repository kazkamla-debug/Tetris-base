import { useEffect, useState } from 'react'
import { PageHeader, Section, Card } from '../components/ui'
import { generateSalesPlay, defaultSalesPlayInput } from '../lib/salesPlayGenerator'
import type { SalesPlayInput, SalesPlayOutput } from '../lib/salesPlayGenerator'
import { usePartners } from '../data/partners'
import { useAccounts } from '../data/accounts'
import { useI18n } from '../i18n/core'
import type { Lang } from '../i18n/core'

const useCaseOptionsByLang: Record<Lang, string[]> = {
  en: [
    'Test generation + Devin Review on legacy Java',
    'Legacy code understanding + backlog reduction',
    'Modernization preparation',
    'COBOL-to-Java migration preparation',
    'Internal tool + MVP development, productivity acceleration',
  ],
  ja: [
    'レガシーJavaのテスト生成＋Devin Review',
    'レガシーコード理解＋バックログ削減',
    'モダナイゼーション準備',
    'COBOL-to-Java移行準備',
    '社内ツール＋MVP開発、生産性の加速',
  ],
}

export default function SalesPlay() {
  const { t, lang } = useI18n()
  const partners = usePartners()
  const accounts = useAccounts()
  const [input, setInput] = useState<SalesPlayInput>(() => defaultSalesPlayInput(lang))
  const [output, setOutput] = useState<SalesPlayOutput | null>(() => generateSalesPlay(defaultSalesPlayInput(lang), lang))

  useEffect(() => {
    const next = defaultSalesPlayInput(lang)
    setInput(next)
    setOutput(generateSalesPlay(next, lang))
  }, [lang])

  const set = <K extends keyof SalesPlayInput>(key: K, value: SalesPlayInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }))

  const useCaseOptions = useCaseOptionsByLang[lang]

  return (
    <>
      <PageHeader eyebrow={t('sp.eyebrow')} title={t('sp.title')} desc={t('sp.desc')} />

      <Card className="mb-3">
        <Section title={t('sp.inputs')}>
          <div className="form-grid">
            <div>
              <label className="field-label">{t('sp.f.partner')}</label>
              <select className="inp" value={input.partnerName} onChange={(e) => set('partnerName', e.target.value)}>
                {partners.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">{t('sp.f.account')}</label>
              <select className="inp" value={input.targetAccount} onChange={(e) => set('targetAccount', e.target.value)}>
                {accounts.map((a) => <option key={a.id} value={a.name}>{a.name}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">{t('sp.f.type')}</label>
              <select className="inp" value={input.opportunityType} onChange={(e) => set('opportunityType', e.target.value as SalesPlayInput['opportunityType'])}>
                <option value="Brownfield">{t('type.Brownfield')}</option>
                <option value="Greenfield">{t('type.Greenfield')}</option>
              </select>
            </div>
            <div>
              <label className="field-label">{t('sp.f.useCase')}</label>
              <select className="inp" value={input.useCase} onChange={(e) => set('useCase', e.target.value)}>
                {useCaseOptions.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div className="row mt-3">
            <button className="btn" onClick={() => setOutput(generateSalesPlay(input, lang))}>{t('sp.generate')}</button>
            <button
              className="btn btn-secondary"
              onClick={() => { const next = defaultSalesPlayInput(lang); setInput(next); setOutput(generateSalesPlay(next, lang)) }}
            >
              {t('sp.reset')}
            </button>
          </div>
        </Section>
      </Card>

      {output && (
        <div className="output-block">
          <div className="grid-2">
            <div className="output-item"><h4>{t('sp.o.entry')}</h4><p>{output.entryPoint}</p></div>
            <div className="output-item"><h4>{t('sp.o.persona')}</h4><p>{output.targetPersona}</p></div>
          </div>
          <div className="output-item"><h4>{t('sp.o.firstMeeting')}</h4><p>{output.firstMeetingNarrative}</p></div>
          <div className="grid-2">
            <div className="output-item">
              <h4>{t('sp.o.discovery')}</h4>
              <ul>{output.discoveryQuestions.map((q, i) => <li key={i}>{q}</li>)}</ul>
            </div>
            <div className="output-item">
              <h4>{t('sp.o.demo')}</h4>
              <ul>{output.demoFlow.map((d, i) => <li key={i}>{d}</li>)}</ul>
            </div>
          </div>
          <div className="grid-2">
            <div className="output-item"><h4>{t('sp.o.pov')}</h4><p>{output.povProposal}</p></div>
            <div className="output-item"><h4>{t('sp.o.roi')}</h4><p>{output.roiNarrative}</p></div>
          </div>
          <div className="output-item">
            <h4>{t('sp.o.objection')}</h4>
            <ul>
              {output.objectionHandling.map((o, i) => (
                <li key={i}><strong>{o.objection}</strong> — {o.response}</li>
              ))}
            </ul>
          </div>
          <div className="output-item" style={{ marginBottom: 0 }}><h4>{t('sp.o.next')}</h4><p>{output.nextStep}</p></div>
        </div>
      )}
    </>
  )
}
