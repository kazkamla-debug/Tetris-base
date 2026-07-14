export type OpportunityType = 'Brownfield' | 'Greenfield'

export interface UseCaseInput {
  partnerName: string
  targetAccount: string
  industry: string
  opportunityType: OpportunityType
  businessPain: string
  technicalPain: string
  systemSituation: string
  desiredOutcome: string
}

export interface UseCaseOutput {
  recommendedUseCases: string[]
  whyRelevant: string[]
  povScope: string
  successMetrics: string[]
  requiredStakeholders: string[]
  partnerRole: string
  cognitionRole: string
  nextAction: string
}

const BROWNFIELD_CATALOG = [
  'Legacy code understanding',
  'Test generation',
  'Security remediation',
  'Java version upgrade support',
  'COBOL-to-Java migration preparation',
  'Maintenance backlog reduction',
  'Modernization preparation',
]

const GREENFIELD_CATALOG = [
  'MVP development',
  'Internal tool development',
  'Prototype development',
  'AI application development support',
  'Developer productivity acceleration',
]

const has = (text: string, ...keywords: string[]): boolean => {
  const t = text.toLowerCase()
  return keywords.some((k) => t.includes(k.toLowerCase()))
}

export const defaultUseCaseInput: UseCaseInput = {
  partnerName: 'SHIFT',
  targetAccount: 'Large Japanese Financial Institution',
  industry: 'Finance',
  opportunityType: 'Brownfield',
  businessPain: 'Slow, expensive and risky release cycles on core systems under rising audit pressure.',
  technicalPain: 'Large legacy Java estate with very low automated test coverage.',
  systemSituation: 'Mission-critical legacy Java services in production; manual regression testing.',
  desiredOutcome: 'Raise test coverage, reduce regression risk and speed up safe releases.',
}

export function generateUseCase(input: UseCaseInput): UseCaseOutput {
  const catalog = input.opportunityType === 'Brownfield' ? BROWNFIELD_CATALOG : GREENFIELD_CATALOG
  const combined = `${input.businessPain} ${input.technicalPain} ${input.systemSituation} ${input.desiredOutcome} ${input.industry}`

  // Rank catalog items by keyword relevance.
  const scored = catalog.map((useCase) => {
    let score = 0
    if (input.opportunityType === 'Brownfield') {
      if (useCase === 'Test generation' && has(combined, 'test', 'coverage', 'qa', 'quality', 'regression')) score += 3
      if (useCase === 'Legacy code understanding' && has(combined, 'legacy', 'understand', 'documentation', 'onboard', 'maintenance')) score += 3
      if (useCase === 'Security remediation' && has(combined, 'security', 'vulnerab', 'audit', 'compliance')) score += 2
      if (useCase === 'Java version upgrade support' && has(combined, 'java', 'upgrade', 'version', 'dependency')) score += 3
      if (useCase === 'COBOL-to-Java migration preparation' && has(combined, 'cobol', 'mainframe', 'migration')) score += 4
      if (useCase === 'Maintenance backlog reduction' && has(combined, 'backlog', 'maintenance', 'bug', 'slow release')) score += 3
      if (useCase === 'Modernization preparation' && has(combined, 'moderniz', 'modern', 'refactor', 'monolith', 'decompos')) score += 3
    } else {
      if (useCase === 'MVP development' && has(combined, 'mvp', 'new product', 'launch', 'minimum')) score += 3
      if (useCase === 'Internal tool development' && has(combined, 'internal', 'tool', 'tooling', 'ops', 'productivity')) score += 3
      if (useCase === 'Prototype development' && has(combined, 'prototype', 'proof of concept', 'experiment', 'idea')) score += 3
      if (useCase === 'AI application development support' && has(combined, 'ai', 'ml', 'genai', 'llm', 'intelligent')) score += 3
      if (useCase === 'Developer productivity acceleration' && has(combined, 'productiv', 'capacity', 'velocity', 'throughput', 'faster')) score += 3
    }
    return { useCase, score }
  })

  scored.sort((a, b) => b.score - a.score)
  const top = scored.filter((s) => s.score > 0).map((s) => s.useCase)
  const recommendedUseCases = (top.length >= 2 ? top : catalog).slice(0, 3)

  const whyRelevant = recommendedUseCases.map((uc) => explainRelevance(uc, input))

  const povScope =
    input.opportunityType === 'Brownfield'
      ? `Run a time-boxed PoV (4–6 weeks) on a bounded slice of ${input.targetAccount}'s existing ${input.industry} systems, applying "${recommendedUseCases[0]}" to demonstrate measurable improvement without touching the full estate.`
      : `Run a time-boxed PoV (3–4 weeks) building a focused ${recommendedUseCases[0].toLowerCase()} deliverable for ${input.targetAccount}, proving speed and quality on a real, scoped requirement.`

  const successMetrics =
    input.opportunityType === 'Brownfield'
      ? [
          'Measurable improvement on the target metric (e.g. test coverage %, backlog items closed).',
          'Reduced manual effort / cycle time on the scoped work.',
          'Positive quality signal validated by the partner (e.g. Devin Review findings addressed).',
          'Stakeholder confidence to expand beyond the PoV scope.',
        ]
      : [
          'Working deliverable shipped within the PoV window.',
          'Development time reduced vs. baseline estimate.',
          'Quality bar met (tests, review) for the new build.',
          'Clear path to expand into further teams / products.',
        ]

  const requiredStakeholders = [
    `Economic buyer at ${input.targetAccount} (budget owner)`,
    'Technical buyer / engineering lead (scope + validation)',
    `${input.partnerName} business champion (partner sponsorship)`,
    `${input.partnerName} technical champion (delivery)`,
    'Cognition account director + forward-deployed engineer',
  ]

  return {
    recommendedUseCases,
    whyRelevant,
    povScope,
    successMetrics,
    requiredStakeholders,
    partnerRole: `${input.partnerName} leads customer relationship, domain framing and co-delivery of the PoV, and provides the credibility and change management to drive adoption.`,
    cognitionRole:
      'Cognition owns the Devin value narrative, provides technical scoping and PoV execution support, and aligns commercial terms with the economic buyer.',
    nextAction: `Confirm PoV scope and success criteria for "${recommendedUseCases[0]}" with ${input.targetAccount} and ${input.partnerName}, and schedule the kickoff.`,
  }
}

function explainRelevance(useCase: string, input: UseCaseInput): string {
  const map: Record<string, string> = {
    'Legacy code understanding': `${input.targetAccount}'s legacy systems are hard to change; Devin accelerates comprehension so teams can move safely.`,
    'Test generation': `Low test coverage drives slow, risky releases; Devin-generated tests raise coverage and de-risk change.`,
    'Security remediation': `Audit/compliance pressure requires safer code; Devin helps identify and remediate issues at scale.`,
    'Java version upgrade support': `Aging Java versions block modernization; Devin automates much of the upgrade and dependency work.`,
    'COBOL-to-Java migration preparation': `A large COBOL estate needs structured migration prep; Devin maps and documents code to reduce migration risk.`,
    'Maintenance backlog reduction': `A growing backlog consumes engineering capacity; Devin clears routine maintenance to free the team.`,
    'Modernization preparation': `The platform needs incremental modernization; Devin prepares safe refactors and test scaffolding.`,
    'MVP development': `${input.targetAccount} needs to prove value fast; Devin accelerates a focused MVP build.`,
    'Internal tool development': `Internal tooling lags team needs; Devin builds it quickly without diverting core engineers.`,
    'Prototype development': `Ideas need validation; Devin turns requirements into working prototypes rapidly.`,
    'AI application development support': `New AI features are on the roadmap; Devin accelerates building and iterating on them.`,
    'Developer productivity acceleration': `Capacity is the constraint; Devin multiplies developer throughput on real work.`,
  }
  return map[useCase] ?? `${useCase} directly addresses the stated pain for ${input.targetAccount}.`
}
