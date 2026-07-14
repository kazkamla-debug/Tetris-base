import { useState } from 'react'
import { PageHeader, Section, Card, ConfidencePill, SourcingPill } from '../components/ui'
import { structureMeeting } from '../lib/meetingStructurer'
import type { MeetingStructured } from '../lib/meetingStructurer'
import { sampleMeetingNote } from '../data/pipeline'

export default function Meeting() {
  const [note, setNote] = useState(sampleMeetingNote)
  const [result, setResult] = useState<MeetingStructured | null>(() => structureMeeting(sampleMeetingNote))

  return (
    <>
      <PageHeader
        eyebrow="Forecast discipline"
        title="Meeting Summary / Next Action Tracker"
        desc="Paste a partner meeting note and structure it into an opportunity, roles, next action and forecast signal. Keyword-based rules."
      />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <Card>
          <Section title="Meeting notes">
            <textarea
              className="inp"
              style={{ minHeight: 340 }}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="row mt-3">
              <button className="btn" onClick={() => setResult(structureMeeting(note))}>Structure Meeting Notes</button>
              <button className="btn btn-secondary" onClick={() => { setNote(sampleMeetingNote); setResult(structureMeeting(sampleMeetingNote)) }}>Reset sample</button>
            </div>
          </Section>
        </Card>

        <div>
          {result ? (
            <div className="output-block">
              <div className="row mb-3">
                <SourcingPill sourcing={result.sourcingClassification} />
                <span className="small muted">Forecast:</span>
                <ConfidencePill level={result.forecastConfidence} />
              </div>
              <dl className="kv">
                <dt>Meeting summary</dt>
                <dd>{result.meetingSummary}</dd>
                <dt>Opportunity identified</dt>
                <dd>{result.opportunityIdentified}</dd>
                <dt>Use case</dt>
                <dd>{result.useCase}</dd>
                <dt>Partner role</dt>
                <dd>{result.partnerRole}</dd>
                <dt>Account Director role</dt>
                <dd>{result.accountDirectorRole}</dd>
                <dt>Technical team role</dt>
                <dd>{result.technicalTeamRole}</dd>
                <dt>Next action</dt>
                <dd>{result.nextAction}</dd>
                <dt>Owner</dt>
                <dd>{result.owner}</dd>
                <dt>Due date</dt>
                <dd>{result.dueDate}</dd>
                <dt>Risk</dt>
                <dd>{result.risk}</dd>
              </dl>
            </div>
          ) : (
            <div className="empty-state">Structure a note to see the output.</div>
          )}
        </div>
      </div>
    </>
  )
}
