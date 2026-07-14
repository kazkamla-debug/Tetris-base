export interface Concept {
  term: string
  short: string
  full: string
  examples: string[]
}

export const concepts: Record<string, Concept> = {
  interlock: {
    term: 'Interlock',
    short:
      'Aligning the partner team, account team, technical team and the partner organization around the same target accounts, use cases, next actions and forecast assumptions.',
    full:
      'Interlock is the operating discipline of getting everyone pointed at the same thing. The Cognition partner team, the account director, the technical/forward-deployed team and the partner organization all agree on which accounts we pursue, which Devin use cases we lead with, who owns the next action, and what we are forecasting. Interlock is what turns individual relationships into a repeatable revenue engine.',
    examples: [
      'Weekly review where partner + account + technical leads confirm the same next actions',
      'Shared forecast assumptions so partner-sourced pipeline is not double-counted',
      'One agreed use-case hypothesis per target account',
    ],
  },
  brownfield: {
    term: 'Brownfield',
    short:
      'Work on an existing codebase / legacy / production system: legacy understanding, maintenance, testing, security remediation, version upgrades and modernization.',
    full:
      'Brownfield opportunities involve software that already exists and often runs in production. The value is in understanding legacy code, reducing maintenance backlog, generating tests to raise coverage, remediating security issues, upgrading language/framework versions (e.g. Java upgrades), and preparing large modernization or migration efforts (e.g. COBOL-to-Java). Most Japanese enterprise IT estates are brownfield, which makes Devin especially relevant.',
    examples: [
      'Raising test coverage on a legacy Java banking system',
      'Java version upgrade / dependency modernization',
      'COBOL-to-Java migration preparation for public sector',
    ],
  },
  greenfield: {
    term: 'Greenfield',
    short:
      'Building something new from scratch: new applications, prototypes, MVPs and internal tools.',
    full:
      'Greenfield opportunities are net-new builds where there is no existing code to work around. Devin accelerates MVP and prototype development, internal tooling, AI application development and overall developer productivity. Greenfield deals typically move faster and are useful for demonstrating value quickly before expanding into the larger brownfield estate.',
    examples: [
      'Building an internal productivity tool or MVP',
      'Prototyping an AI-powered application',
      'Accelerating a new product team’s developer throughput',
    ],
  },
}

export const conceptList: Concept[] = Object.values(concepts)
