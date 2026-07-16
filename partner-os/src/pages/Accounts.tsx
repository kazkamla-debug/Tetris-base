import { useState } from 'react'
import { PageHeader, Section, Card, Table, OpportunityTypePill, ConfidencePill, Pill } from '../components/ui'
import { useAccounts } from '../data/accounts'
import { useI18n } from '../i18n/core'

export default function Accounts() {
  const { t } = useI18n()
  const accounts = useAccounts()
  const [openId, setOpenId] = useState<string | null>(accounts[0].id)

  return (
    <>
      <PageHeader
        eyebrow={t('accounts.eyebrow')}
        title={t('accounts.title')}
        desc={t('accounts.desc')}
      />

      <Section title={t('accounts.section')} desc={t('accounts.section.desc')}>
        <Table
          columns={[
            t('accounts.col.account'),
            t('accounts.col.industry'),
            t('accounts.col.partner'),
            t('accounts.col.type'),
            t('accounts.col.useCase'),
            t('accounts.col.confidence'),
          ]}
        >
          {accounts.map((a) => (
            <tr key={a.id} style={{ cursor: 'pointer' }} onClick={() => setOpenId(openId === a.id ? null : a.id)}>
              <td><strong>{a.name}</strong></td>
              <td>{a.industry}</td>
              <td>{a.partnerInvolved}</td>
              <td><OpportunityTypePill type={a.opportunityType} /></td>
              <td className="muted">{a.proposedDevinUseCase}</td>
              <td><ConfidencePill level={a.forecastConfidence} /></td>
            </tr>
          ))}
        </Table>
      </Section>

      <Section title={t('accounts.detail')}>
        <div className="stack" style={{ gap: 14 }}>
          {accounts
            .filter((a) => a.id === openId)
            .map((a) => (
              <Card key={a.id}>
                <div className="spread mb-3">
                  <h2 style={{ fontSize: 18 }}>{a.name}</h2>
                  <div className="row">
                    <OpportunityTypePill type={a.opportunityType} />
                    <ConfidencePill level={a.forecastConfidence} />
                  </div>
                </div>
                <div className="row mb-3">
                  <Pill variant="neutral">{a.industry}</Pill>
                  <Pill variant="strategy">{t('common.partner')}: {a.partnerInvolved}</Pill>
                </div>
                <dl className="kv">
                  <dt>{t('accounts.businessPain')}</dt>
                  <dd>{a.businessPain}</dd>
                  <dt>{t('accounts.technicalPain')}</dt>
                  <dd>{a.technicalPain}</dd>
                  <dt>{t('accounts.useCase')}</dt>
                  <dd>{a.proposedDevinUseCase}</dd>
                  <dt>{t('accounts.partnerRole')}</dt>
                  <dd>{a.partnerRole}</dd>
                  <dt>{t('accounts.cognitionRole')}</dt>
                  <dd>{a.cognitionSalesRole}</dd>
                  <dt>{t('accounts.support')}</dt>
                  <dd>{a.technicalSupportNeeded}</dd>
                  <dt>{t('accounts.nextAction')}</dt>
                  <dd>{a.nextAction}</dd>
                  <dt>{t('accounts.risk')}</dt>
                  <dd>{a.risk}</dd>
                </dl>
              </Card>
            ))}
          {openId === null && <div className="muted small">{t('accounts.empty')}</div>}
        </div>
      </Section>
    </>
  )
}
