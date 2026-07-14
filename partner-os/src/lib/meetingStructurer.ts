export interface MeetingStructured {
  meetingSummary: string
  opportunityIdentified: string
  useCase: string
  partnerRole: string
  accountDirectorRole: string
  technicalTeamRole: string
  nextAction: string
  owner: string
  dueDate: string
  risk: string
  forecastConfidence: 'High' | 'Medium' | 'Low'
  sourcingClassification: 'Partner-sourced' | 'Partner-influenced'
}

const has = (text: string, ...keywords: string[]): boolean => {
  const t = text.toLowerCase()
  return keywords.some((k) => t.includes(k.toLowerCase()))
}

export function structureMeeting(note: string): MeetingStructured {
  const t = note.toLowerCase()

  const partnerName = has(t, 'shift')
    ? 'SHIFT'
    : has(t, 'uls')
      ? 'ULS'
      : has(t, 'ctc', 'itochu')
        ? 'CTC'
        : has(t, 'ntt data', 'nttdata')
          ? 'NTT DATA'
          : has(t, 'fujitsu')
            ? 'Fujitsu'
            : 'the partner'

  // Detect the dominant use case from keywords.
  let useCase = 'Devin developer productivity'
  if (has(t, 'cobol', 'mainframe')) useCase = 'COBOL-to-Java migration preparation'
  else if (has(t, 'test', 'coverage', 'qa', 'regression', 'devin review')) useCase = 'Test generation + Devin Review on legacy code'
  else if (has(t, 'security', 'vulnerab')) useCase = 'Security remediation'
  else if (has(t, 'legacy', 'java') && has(t, 'upgrade', 'version')) useCase = 'Java version upgrade support'
  else if (has(t, 'legacy', 'maintenance', 'backlog')) useCase = 'Legacy understanding + maintenance backlog reduction'
  else if (has(t, 'modern', 'refactor', 'monolith')) useCase = 'Modernization preparation'
  else if (has(t, 'mvp', 'prototype', 'internal tool', 'greenfield')) useCase = 'Greenfield MVP / internal tool development'

  const opportunityIdentified = has(t, 'legacy', 'java')
    ? 'Improve quality and reduce risk on a legacy Java estate via a bounded Devin PoV.'
    : has(t, 'cobol')
      ? 'Prepare a large COBOL estate for migration to Java with Devin.'
      : 'Accelerate delivery / productivity with a scoped Devin PoV.'

  // Sourcing: if the partner clearly originated / proposed it, treat as sourced.
  const sourcingClassification: MeetingStructured['sourcingClassification'] =
    has(t, 'partner proposed', 'shift proposed', 'proposed using', 'partner brought', 'partner introduced', 'sourced')
      ? 'Partner-sourced'
      : 'Partner-influenced'

  // Confidence heuristic from qualification signals present in the note.
  let score = 0
  if (has(t, 'pain', 'slow', 'risky', 'low', 'backlog', 'audit')) score += 1
  if (has(t, 'budget', 'economic buyer', 'head of')) score += 1
  if (has(t, 'scope', 'pov', 'modules', 'success')) score += 1
  if (has(t, 'action', 'next week', 'agreed', 'kickoff')) score += 1
  if (has(t, 'interested', 'very interested', 'positive')) score += 1
  const forecastConfidence: MeetingStructured['forecastConfidence'] = score >= 4 ? 'High' : score >= 2 ? 'Medium' : 'Low'

  const risk = has(t, 'security', 'compliance', 'audit')
    ? 'Security / compliance review must clear before the PoV can start.'
    : has(t, 'budget')
      ? 'Budget confirmation dependent on PoV results.'
      : has(t, 'bandwidth', 'peak')
        ? 'Customer team bandwidth may delay the PoV.'
        : 'Timeline and stakeholder alignment risk.'

  const dueMatch = note.match(/by\s+(end of next week|next week|[A-Za-z]+ \d{1,2}|\d{4}-\d{2}-\d{2})/i)
  const dueDate = dueMatch ? capitalize(dueMatch[1]) : 'End of next week'

  return {
    meetingSummary:
      `Met with ${partnerName} and the customer to discuss a Devin opportunity. ` +
      (has(t, 'legacy', 'java')
        ? 'The customer has a legacy estate with quality/coverage gaps and wants safer, faster releases. '
        : 'The customer wants to accelerate delivery. ') +
      `${partnerName} is positioned to co-lead, and both sides agreed to move toward a bounded PoV.`,
    opportunityIdentified,
    useCase,
    partnerRole: `${partnerName} leads customer relationship, domain framing and co-delivery (e.g. QA governance / safe-adoption or engineering change management).`,
    accountDirectorRole:
      'Account Director owns the economic buyer relationship, commercial framing and forecast, and keeps the interlock aligned.',
    technicalTeamRole:
      'Cognition technical team / forward-deployed engineer scopes the repositories, defines the baseline and executes the PoV.',
    nextAction: has(t, 'scope')
      ? 'Finalize the joint PoV scope and success criteria with the partner and customer.'
      : 'Confirm next-step meeting and PoV scoping with the partner and customer.',
    owner: `Account Director (Cognition) + ${partnerName} champion`,
    dueDate,
    risk,
    forecastConfidence,
    sourcingClassification,
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
