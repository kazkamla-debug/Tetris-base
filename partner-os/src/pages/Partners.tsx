import { useState } from 'react'
import { PageHeader, Section, Card, Pill, OnboardingPill } from '../components/ui'
import { usePartners } from '../data/partners'
import { useI18n } from '../i18n/core'

export default function Partners() {
  const { t } = useI18n()
  const partners = usePartners()
  const [selectedId, setSelectedId] = useState(partners[0].id)
  const selected = partners.find((p) => p.id === selectedId) ?? partners[0]

  return (
    <>
      <PageHeader
        eyebrow={t('partners.eyebrow')}
        title={t('partners.title')}
        desc={t('partners.desc')}
      />

      <div className="grid-2" style={{ gridTemplateColumns: '340px 1fr', alignItems: 'start' }}>
        <div className="stack">
          {partners.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className="card card-pad"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: p.id === selectedId ? 'var(--color-strategy)' : 'var(--border)',
                borderWidth: p.id === selectedId ? 2 : 1,
                background: p.id === selectedId ? 'var(--color-strategy-soft)' : 'var(--card)',
              }}
            >
              <div className="spread">
                <strong style={{ fontSize: 14 }}>{p.name}</strong>
                <OnboardingPill status={p.onboardingStatus} />
              </div>
              <div className="muted small mt-2">{p.type}</div>
              <div className="tag-list mt-2">
                {p.devinFit.slice(0, 2).map((f) => (
                  <Pill key={f} variant="enablement">{f}</Pill>
                ))}
              </div>
            </button>
          ))}
        </div>

        <Card>
          <div className="spread mb-3">
            <div>
              <h2 style={{ fontSize: 20 }}>{selected.name}</h2>
              <div className="muted small mt-2">{selected.type}</div>
            </div>
            <OnboardingPill status={selected.onboardingStatus} />
          </div>

          <p className="muted mb-3">{selected.roleInEcosystem}</p>

          <Section title={t('partners.devinFit')}>
            <div className="tag-list">
              {selected.devinFit.map((f) => (
                <Pill key={f} variant="enablement" dot>{f}</Pill>
              ))}
            </div>
          </Section>

          <div className="grid-2">
            <div>
              <div className="field-label">{t('partners.strengths')}</div>
              <div className="tag-list">
                {selected.strengths.map((s) => (
                  <Pill key={s} variant="strategy">{s}</Pill>
                ))}
              </div>
            </div>
            <div>
              <div className="field-label">{t('partners.industries')}</div>
              <div className="tag-list">
                {selected.targetIndustries.map((s) => (
                  <Pill key={s} variant="neutral">{s}</Pill>
                ))}
              </div>
            </div>
          </div>

          <dl className="kv mt-4">
            <dt>{t('partners.businessChampion')}</dt>
            <dd>{selected.businessChampion}</dd>
            <dt>{t('partners.technicalChampion')}</dt>
            <dd>{selected.technicalChampion}</dd>
            <dt>{t('partners.executiveSponsor')}</dt>
            <dd>{selected.executiveSponsor}</dd>
            <dt>{t('partners.currentFocus')}</dt>
            <dd>{selected.currentFocus}</dd>
            <dt>{t('partners.nextAction')}</dt>
            <dd>{selected.nextAction}</dd>
          </dl>

          <Section title={t('partners.risks')} >
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {selected.risks.map((r) => (
                <li key={r} className="muted">{r}</li>
              ))}
            </ul>
          </Section>
        </Card>
      </div>
    </>
  )
}
