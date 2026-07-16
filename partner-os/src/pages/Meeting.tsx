import { useEffect, useState } from 'react'
import { PageHeader, Section, Card, ConfidencePill, SourcingPill } from '../components/ui'
import { structureMeeting } from '../lib/meetingStructurer'
import type { MeetingStructured } from '../lib/meetingStructurer'
import { useSampleMeetingNote } from '../data/pipeline'
import { useI18n } from '../i18n/core'

export default function Meeting() {
  const { t, lang } = useI18n()
  const sampleMeetingNote = useSampleMeetingNote()
  const [note, setNote] = useState(sampleMeetingNote)
  const [result, setResult] = useState<MeetingStructured | null>(() => structureMeeting(sampleMeetingNote, lang))

  useEffect(() => {
    setNote(sampleMeetingNote)
    setResult(structureMeeting(sampleMeetingNote, lang))
  }, [lang, sampleMeetingNote])

  return (
    <>
      <PageHeader eyebrow={t('mtg.eyebrow')} title={t('mtg.title')} desc={t('mtg.desc')} />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <Card>
          <Section title={t('mtg.notes')}>
            <textarea
              className="inp"
              style={{ minHeight: 340 }}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="row mt-3">
              <button className="btn" onClick={() => setResult(structureMeeting(note, lang))}>{t('mtg.structure')}</button>
              <button
                className="btn btn-secondary"
                onClick={() => { setNote(sampleMeetingNote); setResult(structureMeeting(sampleMeetingNote, lang)) }}
              >
                {t('mtg.reset')}
              </button>
            </div>
          </Section>
        </Card>

        <div>
          {result ? (
            <div className="output-block">
              <div className="row mb-3">
                <SourcingPill sourcing={result.sourcingClassification} />
                <span className="small muted">{t('mtg.forecast')}</span>
                <ConfidencePill level={result.forecastConfidence} />
              </div>
              <dl className="kv">
                <dt>{t('mtg.o.summary')}</dt>
                <dd>{result.meetingSummary}</dd>
                <dt>{t('mtg.o.opportunity')}</dt>
                <dd>{result.opportunityIdentified}</dd>
                <dt>{t('mtg.o.useCase')}</dt>
                <dd>{result.useCase}</dd>
                <dt>{t('mtg.o.partnerRole')}</dt>
                <dd>{result.partnerRole}</dd>
                <dt>{t('mtg.o.adRole')}</dt>
                <dd>{result.accountDirectorRole}</dd>
                <dt>{t('mtg.o.techRole')}</dt>
                <dd>{result.technicalTeamRole}</dd>
                <dt>{t('mtg.o.next')}</dt>
                <dd>{result.nextAction}</dd>
                <dt>{t('mtg.o.owner')}</dt>
                <dd>{result.owner}</dd>
                <dt>{t('mtg.o.due')}</dt>
                <dd>{result.dueDate}</dd>
                <dt>{t('mtg.o.risk')}</dt>
                <dd>{result.risk}</dd>
              </dl>
            </div>
          ) : (
            <div className="empty-state">{t('mtg.empty')}</div>
          )}
        </div>
      </div>
    </>
  )
}
