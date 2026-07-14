import type { ForecastConfidence, OpportunityType } from './accounts'

export type Sourcing = 'Partner-sourced' | 'Partner-influenced'
export type OppStatus = 'New' | 'Updated' | 'Stalled'

export interface ScoreCard {
  customerPainClear: boolean
  economicBuyerIdentified: boolean
  technicalBuyerIdentified: boolean
  partnerInfluenceStrong: boolean
  povScopeDefined: boolean
  successCriteriaDefined: boolean
  budgetIdentified: boolean
  timelineConfirmed: boolean
  nextActionConfirmed: boolean
}

export interface Opportunity {
  id: string
  name: string
  accountId: string
  accountName: string
  partner: string
  opportunityType: OpportunityType
  useCase: string
  amountJPY: number
  sourcing: Sourcing
  status: OppStatus
  forecastConfidence: ForecastConfidence
  stage: string
  nextAction: string
  owner: string
  dueDate: string
  risk: string
  requiredSupport: string
  scorecard: ScoreCard
  recentChange: string
}

export const opportunities: Opportunity[] = [
  {
    id: 'opp-fin',
    name: 'Legacy Java test coverage uplift',
    accountId: 'jp-financial',
    accountName: 'Large Japanese Financial Institution',
    partner: 'SHIFT',
    opportunityType: 'Brownfield',
    useCase: 'Test generation + Devin Review on legacy Java',
    amountJPY: 84_000_000,
    sourcing: 'Partner-sourced',
    status: 'Updated',
    forecastConfidence: 'High',
    stage: 'PoV scoping',
    nextAction: 'Finalize joint PoV scope on bounded legacy Java modules',
    owner: 'Account Director (Cognition) + SHIFT Alliance Manager',
    dueDate: '2026-07-17',
    risk: 'Security review approval could delay PoV start',
    requiredSupport: 'Forward-deployed engineer for repo scoping',
    scorecard: {
      customerPainClear: true,
      economicBuyerIdentified: true,
      technicalBuyerIdentified: true,
      partnerInfluenceStrong: true,
      povScopeDefined: true,
      successCriteriaDefined: true,
      budgetIdentified: true,
      timelineConfirmed: true,
      nextActionConfirmed: true,
    },
    recentChange: 'Economic buyer confirmed budget line for H2; PoV scope narrowed to 6 modules.',
  },
  {
    id: 'opp-mfg',
    name: 'Maintenance backlog reduction PoV',
    accountId: 'manufacturing',
    accountName: 'Major Manufacturing Company',
    partner: 'ULS',
    opportunityType: 'Brownfield',
    useCase: 'Legacy code understanding + backlog reduction',
    amountJPY: 46_000_000,
    sourcing: 'Partner-sourced',
    status: 'New',
    forecastConfidence: 'Medium',
    stage: 'Discovery',
    nextAction: 'Run brownfield PoV on prioritized backlog slice',
    owner: 'ULS Business Champion + Cognition AE',
    dueDate: '2026-07-21',
    risk: 'Engineering bandwidth during production peak season',
    requiredSupport: 'Joint scoping workshop on backlog items',
    scorecard: {
      customerPainClear: true,
      economicBuyerIdentified: true,
      technicalBuyerIdentified: true,
      partnerInfluenceStrong: true,
      povScopeDefined: true,
      successCriteriaDefined: true,
      budgetIdentified: false,
      timelineConfirmed: false,
      nextActionConfirmed: true,
    },
    recentChange: 'New opportunity created from ULS engineering transformation workshop.',
  },
  {
    id: 'opp-retail',
    name: 'Retail platform modernization prep',
    accountId: 'retail',
    accountName: 'Large Retail Group',
    partner: 'CTC (Itochu Techno-Solutions)',
    opportunityType: 'Brownfield',
    useCase: 'Modernization preparation + test scaffolding',
    amountJPY: 62_000_000,
    sourcing: 'Partner-influenced',
    status: 'Updated',
    forecastConfidence: 'Medium',
    stage: 'PoV scoping',
    nextAction: 'Confirm modernization PoV scope and deployment plan',
    owner: 'CTC Sales Director + Cognition AE',
    dueDate: '2026-07-24',
    risk: 'Long enterprise procurement cycle may push timeline',
    requiredSupport: 'Architecture assessment support for sequencing',
    scorecard: {
      customerPainClear: true,
      economicBuyerIdentified: true,
      technicalBuyerIdentified: true,
      partnerInfluenceStrong: true,
      povScopeDefined: true,
      successCriteriaDefined: false,
      budgetIdentified: true,
      timelineConfirmed: false,
      nextActionConfirmed: true,
    },
    recentChange: 'Technical buyer engaged; success criteria still under discussion.',
  },
  {
    id: 'opp-public',
    name: 'COBOL-to-Java assessment PoV',
    accountId: 'public-sector',
    accountName: 'Public Sector IT Organization',
    partner: 'Fujitsu',
    opportunityType: 'Brownfield',
    useCase: 'COBOL-to-Java migration preparation',
    amountJPY: 120_000_000,
    sourcing: 'Partner-influenced',
    status: 'Stalled',
    forecastConfidence: 'Low',
    stage: 'Qualification',
    nextAction: 'Define COBOL-to-Java assessment PoV scope with Fujitsu',
    owner: 'Fujitsu Alliance Lead + Cognition AE',
    dueDate: '2026-08-04',
    risk: 'Highly regulated procurement and long approval timelines',
    requiredSupport: 'COBOL-to-Java assessment methodology + pilot scoping',
    scorecard: {
      customerPainClear: true,
      economicBuyerIdentified: false,
      technicalBuyerIdentified: true,
      partnerInfluenceStrong: true,
      povScopeDefined: false,
      successCriteriaDefined: false,
      budgetIdentified: false,
      timelineConfirmed: false,
      nextActionConfirmed: false,
    },
    recentChange: 'Stalled awaiting economic buyer identification and procurement pathway.',
  },
  {
    id: 'opp-software',
    name: 'Internal productivity + MVP pilot',
    accountId: 'software',
    accountName: 'Enterprise Software Company',
    partner: 'NTT DATA',
    opportunityType: 'Greenfield',
    useCase: 'Internal tool + MVP development, productivity acceleration',
    amountJPY: 38_000_000,
    sourcing: 'Partner-influenced',
    status: 'New',
    forecastConfidence: 'High',
    stage: 'PoV scoping',
    nextAction: 'Launch internal productivity pilot with one delivery unit',
    owner: 'NTT DATA Partnership Director + Cognition AE',
    dueDate: '2026-07-18',
    risk: 'Internal proof needed before scaling to external offering',
    requiredSupport: 'Enablement session for pilot delivery team',
    scorecard: {
      customerPainClear: true,
      economicBuyerIdentified: true,
      technicalBuyerIdentified: true,
      partnerInfluenceStrong: true,
      povScopeDefined: true,
      successCriteriaDefined: true,
      budgetIdentified: true,
      timelineConfirmed: true,
      nextActionConfirmed: true,
    },
    recentChange: 'Pilot delivery unit selected; kickoff scheduled this week.',
  },
]

export const getOpportunity = (id: string): Opportunity | undefined =>
  opportunities.find((o) => o.id === id)
