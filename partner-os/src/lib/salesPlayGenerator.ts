export type OpportunityType = 'Brownfield' | 'Greenfield'

export interface SalesPlayInput {
  partnerName: string
  targetAccount: string
  opportunityType: OpportunityType
  useCase: string
}

export interface SalesPlayOutput {
  entryPoint: string
  targetPersona: string
  firstMeetingNarrative: string
  discoveryQuestions: string[]
  demoFlow: string[]
  povProposal: string
  roiNarrative: string
  objectionHandling: { objection: string; response: string }[]
  nextStep: string
}

interface PartnerAngle {
  emphasis: string
  entry: string
  persona: string
  demoLead: string
}

const partnerAngle = (partner: string): PartnerAngle => {
  const p = partner.toLowerCase()
  if (p.includes('shift')) {
    return {
      emphasis: 'quality, testing, Devin Review, test generation and safe AI adoption',
      entry: 'quality and test-coverage risk on legacy systems',
      persona: 'QA / quality leadership and Head of Application Development',
      demoLead: 'Devin generating tests and Devin Review flagging issues on legacy code',
    }
  }
  if (p.includes('uls')) {
    return {
      emphasis: 'engineering transformation, internal developer productivity and early success patterns',
      entry: 'engineering productivity and maintenance backlog',
      persona: 'VP of Engineering / engineering transformation lead',
      demoLead: 'Devin understanding a legacy codebase and clearing backlog tasks end-to-end',
    }
  }
  if (p.includes('ctc')) {
    return {
      emphasis: 'enterprise implementation, modernization and operational deployment',
      entry: 'modernization and operational scale',
      persona: 'IT division head / enterprise architecture leadership',
      demoLead: 'Devin preparing safe, incremental modernization on a monolithic platform',
    }
  }
  // NTT DATA & Fujitsu
  return {
    emphasis: 'large-scale SI transformation, internal delivery productivity and Devin-powered service offerings',
    entry: 'delivery productivity and modernization at enterprise scale',
    persona: 'Delivery excellence / transformation executive',
    demoLead: 'Devin accelerating delivery inside a real project and packaging it as a service offering',
  }
}

export const defaultSalesPlayInput: SalesPlayInput = {
  partnerName: 'SHIFT',
  targetAccount: 'Large Japanese Financial Institution',
  opportunityType: 'Brownfield',
  useCase: 'Test generation + Devin Review on legacy Java',
}

export function generateSalesPlay(input: SalesPlayInput): SalesPlayOutput {
  const angle = partnerAngle(input.partnerName)
  const isBrown = input.opportunityType === 'Brownfield'

  const entryPoint = `Enter through ${angle.entry} at ${input.targetAccount}, led jointly with ${input.partnerName}, whose credibility in ${angle.emphasis} opens the door.`

  const targetPersona = `${angle.persona} (technical buyer), plus the economic buyer who owns the ${isBrown ? 'modernization / maintenance' : 'new product / productivity'} budget.`

  const firstMeetingNarrative = `Open with the customer's own reality in the Japanese enterprise IT market: ${
    isBrown
      ? 'large, mission-critical estates that are expensive and risky to change, with scarce senior engineers.'
      : 'pressure to ship new digital products faster than current engineering capacity allows.'
  } Position ${input.partnerName} + Cognition as a combined answer — ${input.partnerName} brings ${angle.emphasis}, and Devin provides an autonomous engineer that ${
    isBrown ? 'safely works inside existing code' : 'builds new software quickly'
  }. Anchor on "${input.useCase}" as the concrete first step, not a broad platform pitch.`

  const discoveryQuestions = isBrown
    ? [
        'Where is change slowest or riskiest in your current systems, and why?',
        'What is your current automated test coverage, and how much regression testing is manual?',
        'How large is the maintenance backlog, and what does it cost you in engineering capacity?',
        'Which systems are on aging language/framework versions (e.g. Java, COBOL)?',
        'What compliance, audit or security constraints shape how you can adopt AI tooling?',
        'If we proved value on a bounded scope in 4–6 weeks, who would need to see the results?',
      ]
    : [
        'Which new products or internal tools are blocked purely by engineering capacity?',
        'What would shipping an MVP weeks earlier be worth to the business?',
        'Where do your engineers spend time that is not differentiated product work?',
        'What quality bar (tests, review) must new software meet here?',
        'Who owns the budget for accelerating this build, and what proof do they need?',
        'If a scoped build succeeded in 3–4 weeks, how would you want to expand it?',
      ]

  const demoFlow = [
    `Frame the scenario using ${input.targetAccount}'s context and the "${input.useCase}" use case.`,
    `Show ${angle.demoLead}.`,
    isBrown
      ? 'Walk through Devin working on a real legacy task: understanding the code, making the change, and generating/passing tests.'
      : 'Walk through Devin building a scoped new feature end-to-end: plan, implement, test.',
    'Show Devin Review / quality gates so the customer sees safety and control, not just speed.',
    'Close the demo by mapping what they saw to a bounded PoV they could run next.',
  ]

  const povProposal = isBrown
    ? `Propose a 4–6 week PoV on a bounded slice of existing systems, delivering "${input.useCase}" with measurable improvement (e.g. coverage uplift, backlog cleared). ${input.partnerName} co-delivers; Cognition provides scoping and a forward-deployed engineer.`
    : `Propose a 3–4 week PoV building a scoped ${input.useCase.toLowerCase()} deliverable, proving speed and quality on a real requirement, with ${input.partnerName} co-delivering.`

  const roiNarrative = isBrown
    ? 'Frame ROI as capacity reclaimed and risk reduced: fewer engineer-hours on maintenance/testing, faster and safer releases, and audit-ready quality evidence — recurring value that compounds across the estate.'
    : 'Frame ROI as time-to-market and capacity: shipping revenue-generating or efficiency-generating software weeks earlier, without hiring, and freeing senior engineers for differentiated work.'

  const objectionHandling = [
    {
      objection: '"We already have QA / SI partners for this."',
      response: `Devin complements them. ${input.partnerName} stays in the lead on ${angle.emphasis}; Devin multiplies their throughput and quality rather than replacing the relationship.`,
    },
    {
      objection: '"Can we trust AI with our production / regulated code?"',
      response: 'Adoption is bounded and reviewable: scoped PoV, human-in-the-loop, Devin Review and quality gates. We start where risk is controlled and expand as trust builds.',
    },
    {
      objection: '"Our systems are too legacy / complex."',
      response: isBrown
        ? 'That is exactly the fit. Devin excels at understanding unfamiliar legacy code; we prove it on a bounded slice first.'
        : 'The greenfield build stays isolated from legacy; we prove value fast, then discuss the broader estate.',
    },
    {
      objection: '"We do not have budget right now."',
      response: 'The PoV is scoped and low-risk; its purpose is to produce the evidence the economic buyer needs to justify budget for expansion.',
    },
  ]

  const nextStep = `Agree a bounded PoV scope and success criteria for "${input.useCase}" with ${input.targetAccount}, confirm stakeholders, and set the kickoff date jointly with ${input.partnerName}.`

  return {
    entryPoint,
    targetPersona,
    firstMeetingNarrative,
    discoveryQuestions,
    demoFlow,
    povProposal,
    roiNarrative,
    objectionHandling,
    nextStep,
  }
}
