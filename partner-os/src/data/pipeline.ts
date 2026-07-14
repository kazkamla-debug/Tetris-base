import { opportunities } from './opportunities'
import type { Opportunity } from './opportunities'
import { accounts } from './accounts'
import { partners } from './partners'

export const formatJPY = (amount: number): string => {
  if (amount >= 100_000_000) return `¥${(amount / 100_000_000).toFixed(1)}億`
  if (amount >= 10_000) return `¥${(amount / 10_000).toFixed(0)}万`
  return `¥${amount.toLocaleString()}`
}

export const formatJPYFull = (amount: number): string => `¥${amount.toLocaleString()}`

const sum = (opps: Opportunity[]): number => opps.reduce((t, o) => t + o.amountJPY, 0)

export interface PipelineMetrics {
  strategicPartners: number
  targetAccounts: number
  activeOpportunities: number
  partnerSourcedPipeline: number
  partnerInfluencedPipeline: number
  totalPipeline: number
  highRiskOpportunities: number
  nextActionsDueThisWeek: number
  averageForecastConfidence: string
  highConfidence: number
  mediumConfidence: number
  lowConfidence: number
}

const WEEK_START = new Date('2026-07-14')
const WEEK_END = new Date('2026-07-20')

const dueThisWeek = (dateStr: string): boolean => {
  const d = new Date(dateStr)
  return d >= WEEK_START && d <= WEEK_END
}

const confidenceScore = { High: 3, Medium: 2, Low: 1 } as const

export const computeMetrics = (): PipelineMetrics => {
  const sourced = opportunities.filter((o) => o.sourcing === 'Partner-sourced')
  const influenced = opportunities.filter((o) => o.sourcing === 'Partner-influenced')
  const avgNum =
    opportunities.reduce((t, o) => t + confidenceScore[o.forecastConfidence], 0) / opportunities.length
  const avgLabel = avgNum >= 2.5 ? 'High' : avgNum >= 1.75 ? 'Medium' : 'Low'

  return {
    strategicPartners: partners.length,
    targetAccounts: accounts.length,
    activeOpportunities: opportunities.length,
    partnerSourcedPipeline: sum(sourced),
    partnerInfluencedPipeline: sum(influenced),
    totalPipeline: sum(opportunities),
    highRiskOpportunities: opportunities.filter((o) => o.forecastConfidence === 'Low').length,
    nextActionsDueThisWeek: opportunities.filter((o) => dueThisWeek(o.dueDate)).length,
    averageForecastConfidence: `${avgLabel} (${avgNum.toFixed(1)}/3)`,
    highConfidence: opportunities.filter((o) => o.forecastConfidence === 'High').length,
    mediumConfidence: opportunities.filter((o) => o.forecastConfidence === 'Medium').length,
    lowConfidence: opportunities.filter((o) => o.forecastConfidence === 'Low').length,
  }
}

/* ---------- Weekly review groupings ---------- */
export interface WeeklyReview {
  newOpportunities: Opportunity[]
  updated: Opportunity[]
  stalled: Opportunity[]
  partnerSourced: Opportunity[]
  partnerInfluenced: Opportunity[]
  high: Opportunity[]
  medium: Opportunity[]
  low: Opportunity[]
  keyRisks: { account: string; risk: string }[]
  requiredSupport: { account: string; support: string }[]
  forecastChanges: { account: string; change: string }[]
  nextWeekPriorities: string[]
}

export const buildWeeklyReview = (): WeeklyReview => ({
  newOpportunities: opportunities.filter((o) => o.status === 'New'),
  updated: opportunities.filter((o) => o.status === 'Updated'),
  stalled: opportunities.filter((o) => o.status === 'Stalled'),
  partnerSourced: opportunities.filter((o) => o.sourcing === 'Partner-sourced'),
  partnerInfluenced: opportunities.filter((o) => o.sourcing === 'Partner-influenced'),
  high: opportunities.filter((o) => o.forecastConfidence === 'High'),
  medium: opportunities.filter((o) => o.forecastConfidence === 'Medium'),
  low: opportunities.filter((o) => o.forecastConfidence === 'Low'),
  keyRisks: opportunities.map((o) => ({ account: o.accountName, risk: o.risk })),
  requiredSupport: opportunities.map((o) => ({ account: o.accountName, support: o.requiredSupport })),
  forecastChanges: opportunities.map((o) => ({ account: o.accountName, change: o.recentChange })),
  nextWeekPriorities: [
    'Lock PoV scope + success criteria for the Large Japanese Financial Institution (SHIFT).',
    'Kick off internal productivity pilot at Enterprise Software Company (NTT DATA).',
    'Unblock COBOL-to-Java opportunity by identifying the economic buyer (Fujitsu).',
    'Run brownfield backlog PoV scoping workshop with Major Manufacturing Company (ULS).',
    'Confirm modernization deployment plan and success metrics with Large Retail Group (CTC).',
  ],
})

/* ---------- Sample SHIFT meeting note (verbatim default) ---------- */
export const sampleMeetingNote = `Meeting with SHIFT alliance team and the Large Japanese Financial Institution.

Attendees: SHIFT Alliance Manager (Aya Fujimoto), SHIFT QA Architect (Ryo Sasaki), customer Head of Application Development, customer QA lead, Cognition Account Director.

Notes:
- The customer runs a large legacy Java estate on core systems. Test coverage is very low and regression testing is largely manual, which makes every release slow and risky.
- Compliance and audit teams are pushing for higher change quality and evidence of testing.
- SHIFT proposed using Devin to generate tests and apply Devin Review on a bounded set of legacy Java modules to raise coverage and reduce regression risk. Customer was very interested.
- The Head of Application Development (economic buyer) indicated there is budget in H2 if a PoV shows a clear coverage uplift.
- Security team will need to review data handling before any PoV can start.
- Agreed to narrow the PoV to about 6 legacy modules and define success as measurable coverage uplift plus reduced manual regression effort.
- SHIFT will lead QA governance and safe-adoption framing; Cognition will provide a forward-deployed engineer for scoping.

Action: finalize joint PoV scope on the bounded legacy Java modules by end of next week.`

/* ---------- 90-day action plan (exact content) ---------- */
export interface PlanPhase {
  days: string
  title: string
  tone: 'strategy' | 'enablement' | 'forecast'
  items: string[]
}

export const planPhases: PlanPhase[] = [
  {
    days: 'Days 0–30',
    title: 'Align & prioritize',
    tone: 'strategy',
    items: [
      'Confirm the strategic partner list (ULS, SHIFT, CTC, NTT DATA, Fujitsu) and each partner’s role in the ecosystem.',
      'Interlock with each partner’s business, technical and executive champions on shared target accounts.',
      'Agree the top target accounts and a single use-case hypothesis per account.',
      'Establish the weekly partner pipeline review rhythm and forecast definitions (sourced vs. influenced).',
      'Baseline current partner-sourced and partner-influenced pipeline.',
    ],
  },
  {
    days: 'Days 30–60',
    title: 'Enable & create pipeline',
    tone: 'enablement',
    items: [
      'Complete partner onboarding + enablement so each partner can position Devin (Brownfield vs. Greenfield).',
      'Launch 2–3 lighthouse PoVs (e.g. SHIFT test coverage, ULS backlog reduction, NTT DATA internal productivity).',
      'Equip partners with sales plays, discovery questions and demo flows per partner strength.',
      'Convert enablement into qualified pipeline with clear PoV scope and success criteria.',
      'Stand up the use-case and sales-play generators as repeatable partner-facing tools.',
    ],
  },
  {
    days: 'Days 60–90',
    title: 'Interlock & forecast discipline',
    tone: 'forecast',
    items: [
      'Drive forecast discipline: score every opportunity and manage High/Medium/Low confidence transparently.',
      'Close or advance lighthouse PoVs into commercial expansion motions.',
      'Institutionalize sales interlock between partner, account and technical teams.',
      'Package repeatable Devin-powered service offerings with the large SIers (NTT DATA, Fujitsu).',
      'Report on the repeatable partner revenue engine and set the next-quarter growth plan.',
    ],
  },
]
