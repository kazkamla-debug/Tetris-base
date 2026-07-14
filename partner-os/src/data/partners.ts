export type OnboardingStatus = 'Onboarding' | 'Active' | 'Enabled'

export interface Partner {
  id: string
  name: string
  type: string
  roleInEcosystem: string
  strengths: string[]
  targetIndustries: string[]
  businessChampion: string
  technicalChampion: string
  executiveSponsor: string
  onboardingStatus: OnboardingStatus
  devinFit: string[]
  currentFocus: string
  nextAction: string
  risks: string[]
}

export const partners: Partner[] = [
  {
    id: 'uls',
    name: 'ULS',
    type: 'Early execution partner',
    roleInEcosystem:
      'Early Devin adoption partner driving engineering transformation and acting as a customer-facing advisor for AI-assisted development.',
    strengths: ['Early Devin adoption', 'Engineering transformation', 'Customer advisory'],
    targetIndustries: ['Manufacturing', 'Enterprise IT', 'Professional services'],
    businessChampion: 'Kenji Nakamura (Business Development Lead)',
    technicalChampion: 'Sho Takahashi (Principal Engineer)',
    executiveSponsor: 'Hiroshi Ueda (Managing Director)',
    onboardingStatus: 'Active',
    devinFit: ['Brownfield PoV', 'Engineering productivity', 'Internal adoption'],
    currentFocus: 'Landing repeatable brownfield PoVs with manufacturing engineering teams.',
    nextAction: 'Co-run a Devin brownfield PoV with Major Manufacturing Company engineering team.',
    risks: ['Limited enterprise coverage vs. large SIers', 'Champion bandwidth during PoV season'],
  },
  {
    id: 'shift',
    name: 'SHIFT',
    type: 'Quality / QA partner',
    roleInEcosystem:
      'Quality assurance specialist positioning Devin for safe AI adoption through testing, QA services and Devin Review.',
    strengths: ['Software testing', 'QA & quality assurance services', 'Large QA delivery workforce'],
    targetIndustries: ['Finance', 'Retail', 'Gaming', 'Enterprise software'],
    businessChampion: 'Aya Fujimoto (Alliance Manager)',
    technicalChampion: 'Ryo Sasaki (QA Architect)',
    executiveSponsor: 'Masato Kobayashi (Executive Officer)',
    onboardingStatus: 'Enabled',
    devinFit: ['Devin Review', 'Test generation', 'AI-generated code quality assurance'],
    currentFocus: 'Attaching Devin Review + test generation to legacy modernization deals in finance.',
    nextAction: 'Finalize joint PoV scope with Large Japanese Financial Institution on test coverage uplift.',
    risks: ['Perceived overlap with existing manual QA revenue', 'Needs clear Devin vs. human QA positioning'],
  },
  {
    id: 'ctc',
    name: 'CTC (Itochu Techno-Solutions)',
    type: 'Enterprise implementation partner',
    roleInEcosystem:
      'Enterprise implementation and infrastructure partner able to operationalize Devin across large customer estates.',
    strengths: ['Large enterprise coverage', 'Infrastructure', 'System integration'],
    targetIndustries: ['Retail', 'Finance', 'Telecom', 'Public sector'],
    businessChampion: 'Daichi Yamamoto (Sales Director)',
    technicalChampion: 'Yuki Matsuda (Solutions Architect)',
    executiveSponsor: 'Takeshi Inoue (Division General Manager)',
    onboardingStatus: 'Active',
    devinFit: ['Enterprise rollout', 'Modernization', 'Operational deployment'],
    currentFocus: 'Standing up a repeatable enterprise deployment motion for retail modernization.',
    nextAction: 'Confirm modernization PoV scope and deployment plan with Large Retail Group.',
    risks: ['Long enterprise procurement cycles', 'Requires strong operational reference story'],
  },
  {
    id: 'nttdata',
    name: 'NTT DATA',
    type: 'Large SIer / transformation partner',
    roleInEcosystem:
      'Global-scale system integrator embedding Devin into internal delivery and Devin-powered service offerings.',
    strengths: ['Large enterprise relationships', 'Mission-critical systems', 'IT transformation'],
    targetIndustries: ['Finance', 'Public sector', 'Manufacturing', 'Enterprise software'],
    businessChampion: 'Naoki Watanabe (Partnership Director)',
    technicalChampion: 'Kaori Ishikawa (Delivery Excellence Lead)',
    executiveSponsor: 'Satoshi Mori (Senior Vice President)',
    onboardingStatus: 'Onboarding',
    devinFit: ['Internal delivery productivity', 'Devin-powered service offerings', 'Modernization'],
    currentFocus: 'Building the internal productivity business case before scaling to client offerings.',
    nextAction: 'Run internal delivery productivity pilot with one enterprise software delivery unit.',
    risks: ['Organizational scale slows decision-making', 'Needs internal proof before external offerings'],
  },
  {
    id: 'fujitsu',
    name: 'Fujitsu',
    type: 'Large SIer / modernization partner',
    roleInEcosystem:
      'Enterprise and public-sector modernization partner focused on legacy transformation at national scale.',
    strengths: ['Enterprise systems', 'Public sector', 'Modernization'],
    targetIndustries: ['Public sector', 'Finance', 'Manufacturing'],
    businessChampion: 'Miki Hayashi (Alliance Lead)',
    technicalChampion: 'Toru Saito (Modernization Architect)',
    executiveSponsor: 'Kazuo Tanaka (Head of Digital Systems)',
    onboardingStatus: 'Onboarding',
    devinFit: ['Legacy modernization', 'Java upgrade', 'COBOL-to-Java preparation'],
    currentFocus: 'Scoping COBOL-to-Java preparation for a public sector modernization program.',
    nextAction: 'Define COBOL-to-Java assessment PoV with Public Sector IT Organization.',
    risks: ['Highly regulated procurement', 'Legacy estate complexity and long timelines'],
  },
]

export const getPartner = (id: string): Partner | undefined => partners.find((p) => p.id === id)
export const getPartnerByName = (name: string): Partner | undefined =>
  partners.find((p) => p.name === name || p.name.startsWith(name))
