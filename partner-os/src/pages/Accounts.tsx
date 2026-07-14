import { useState } from 'react'
import { PageHeader, Section, Card, Table, OpportunityTypePill, ConfidencePill, Pill } from '../components/ui'
import { accounts } from '../data/accounts'

export default function Accounts() {
  const [openId, setOpenId] = useState<string | null>(accounts[0].id)

  return (
    <>
      <PageHeader
        eyebrow="Repeatable revenue engine"
        title="Target Account Plans"
        desc="Prioritized target accounts with the partner involved, opportunity type, pains, proposed Devin use case, roles and forecast confidence."
      />

      <Section title="Accounts" desc="Click a row to expand the full account plan.">
        <Table columns={['Account', 'Industry', 'Partner', 'Type', 'Proposed Devin use case', 'Confidence']}>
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

      <Section title="Account plan detail">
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
                  <Pill variant="strategy">Partner: {a.partnerInvolved}</Pill>
                </div>
                <dl className="kv">
                  <dt>Business pain</dt>
                  <dd>{a.businessPain}</dd>
                  <dt>Technical pain</dt>
                  <dd>{a.technicalPain}</dd>
                  <dt>Proposed Devin use case</dt>
                  <dd>{a.proposedDevinUseCase}</dd>
                  <dt>Partner role</dt>
                  <dd>{a.partnerRole}</dd>
                  <dt>Cognition sales role</dt>
                  <dd>{a.cognitionSalesRole}</dd>
                  <dt>Technical support needed</dt>
                  <dd>{a.technicalSupportNeeded}</dd>
                  <dt>Next action</dt>
                  <dd>{a.nextAction}</dd>
                  <dt>Risk</dt>
                  <dd>{a.risk}</dd>
                </dl>
              </Card>
            ))}
          {openId === null && <div className="muted small">Select an account above to see its full plan.</div>}
        </div>
      </Section>
    </>
  )
}
