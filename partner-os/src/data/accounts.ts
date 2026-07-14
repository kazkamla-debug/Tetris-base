export type OpportunityType = 'Brownfield' | 'Greenfield'
export type ForecastConfidence = 'High' | 'Medium' | 'Low'

export interface Account {
  id: string
  name: string
  industry: string
  partnerInvolved: string
  opportunityType: OpportunityType
  businessPain: string
  technicalPain: string
  proposedDevinUseCase: string
  partnerRole: string
  cognitionSalesRole: string
  technicalSupportNeeded: string
  nextAction: string
  risk: string
  forecastConfidence: ForecastConfidence
}

export const accounts: Account[] = [
  {
    id: 'jp-financial',
    name: 'Large Japanese Financial Institution',
    industry: 'Finance',
    partnerInvolved: 'SHIFT',
    opportunityType: 'Brownfield',
    businessPain:
      'Slow, expensive release cycles on core systems and rising audit/compliance pressure on change quality.',
    technicalPain: 'Large legacy Java estate with low automated test coverage and fragile regression testing.',
    proposedDevinUseCase:
      'Devin-generated test suites + Devin Review to raise coverage and de-risk changes on legacy Java services.',
    partnerRole: 'SHIFT leads test strategy, QA governance and safe-adoption framing.',
    cognitionSalesRole: 'Cognition owns economic buyer relationship and PoV commercial framing.',
    technicalSupportNeeded: 'Forward-deployed engineer to scope repos and define coverage baseline.',
    nextAction: 'Finalize joint PoV scope on a bounded set of legacy Java modules.',
    risk: 'Security review and data-handling approval could delay PoV start.',
    forecastConfidence: 'High',
  },
  {
    id: 'manufacturing',
    name: 'Major Manufacturing Company',
    industry: 'Manufacturing',
    partnerInvolved: 'ULS',
    opportunityType: 'Brownfield',
    businessPain: 'Growing maintenance backlog and slow releases limiting new digital product delivery.',
    technicalPain: 'Aging in-house systems with sparse documentation and heavy manual maintenance effort.',
    proposedDevinUseCase:
      'Legacy code understanding + maintenance backlog reduction to free engineering capacity.',
    partnerRole: 'ULS co-delivers the PoV and drives internal engineering change management.',
    cognitionSalesRole: 'Cognition supports business case and executive alignment.',
    technicalSupportNeeded: 'Joint scoping workshop on backlog items and codebase onboarding.',
    nextAction: 'Run brownfield PoV on a prioritized maintenance backlog slice.',
    risk: 'Engineering team bandwidth during production peak season.',
    forecastConfidence: 'Medium',
  },
  {
    id: 'retail',
    name: 'Large Retail Group',
    industry: 'Retail',
    partnerInvolved: 'CTC (Itochu Techno-Solutions)',
    opportunityType: 'Brownfield',
    businessPain: 'E-commerce and store systems are hard to change, slowing seasonal campaign delivery.',
    technicalPain: 'Monolithic legacy platform needing modernization and incremental decomposition.',
    proposedDevinUseCase:
      'Modernization preparation: legacy understanding, test scaffolding and safe incremental refactors.',
    partnerRole: 'CTC leads implementation, infrastructure and operational deployment.',
    cognitionSalesRole: 'Cognition co-develops modernization roadmap and PoV commercial terms.',
    technicalSupportNeeded: 'Architecture assessment support for modernization sequencing.',
    nextAction: 'Confirm modernization PoV scope and deployment plan with CTC.',
    risk: 'Long enterprise procurement cycle may push timeline.',
    forecastConfidence: 'Medium',
  },
  {
    id: 'public-sector',
    name: 'Public Sector IT Organization',
    industry: 'Public sector',
    partnerInvolved: 'Fujitsu',
    opportunityType: 'Brownfield',
    businessPain: 'Mandated modernization of aging systems under strict budget and compliance constraints.',
    technicalPain: 'Large COBOL codebase requiring migration to modern Java-based platforms.',
    proposedDevinUseCase:
      'COBOL-to-Java migration preparation: code understanding, mapping and test generation.',
    partnerRole: 'Fujitsu leads program governance, compliance and modernization delivery.',
    cognitionSalesRole: 'Cognition supports feasibility framing and success metrics.',
    technicalSupportNeeded: 'COBOL-to-Java assessment methodology and pilot scoping.',
    nextAction: 'Define COBOL-to-Java assessment PoV scope with Fujitsu.',
    risk: 'Highly regulated procurement and long approval timelines.',
    forecastConfidence: 'Low',
  },
  {
    id: 'software',
    name: 'Enterprise Software Company',
    industry: 'Software',
    partnerInvolved: 'NTT DATA',
    opportunityType: 'Greenfield',
    businessPain: 'Product roadmap is capacity-constrained; internal tooling lags behind team needs.',
    technicalPain: 'Limited engineering capacity to build internal tools and new MVPs quickly.',
    proposedDevinUseCase:
      'Greenfield internal tool + MVP development and developer productivity acceleration.',
    partnerRole: 'NTT DATA co-delivers and packages a Devin-powered productivity offering.',
    cognitionSalesRole: 'Cognition drives value narrative and expansion into delivery units.',
    technicalSupportNeeded: 'Enablement session for the pilot delivery team.',
    nextAction: 'Launch internal productivity pilot with one delivery unit.',
    risk: 'Internal proof needed before scaling to external service offering.',
    forecastConfidence: 'High',
  },
]

export const getAccount = (id: string): Account | undefined => accounts.find((a) => a.id === id)
