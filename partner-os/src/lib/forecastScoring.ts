import type { ScoreCard } from '../data/opportunities'

export type ForecastConfidence = 'High' | 'Medium' | 'Low'

export interface ScoreItem {
  key: keyof ScoreCard
  label: string
  hint: string
}

export const scoreItems: ScoreItem[] = [
  { key: 'customerPainClear', label: 'Customer pain is clear', hint: 'A concrete, quantifiable business/technical pain is articulated.' },
  { key: 'economicBuyerIdentified', label: 'Economic buyer identified', hint: 'The budget owner who can approve spend is known and engaged.' },
  { key: 'technicalBuyerIdentified', label: 'Technical buyer identified', hint: 'The engineering/technical decision maker is known and engaged.' },
  { key: 'partnerInfluenceStrong', label: 'Partner influence is strong', hint: 'The partner has real credibility and access in the account.' },
  { key: 'povScopeDefined', label: 'PoV scope defined', hint: 'A bounded, time-boxed PoV scope is agreed.' },
  { key: 'successCriteriaDefined', label: 'Success criteria defined', hint: 'Measurable success metrics for the PoV are agreed.' },
  { key: 'budgetIdentified', label: 'Budget identified', hint: 'A budget source / path to funding is identified.' },
  { key: 'timelineConfirmed', label: 'Timeline confirmed', hint: 'A realistic timeline with customer commitment exists.' },
  { key: 'nextActionConfirmed', label: 'Next action confirmed', hint: 'A specific next action with an owner and date is agreed.' },
]

export interface ForecastResult {
  score: number
  total: number
  confidence: ForecastConfidence
  rationale: string
}

export function scoreForecast(card: ScoreCard): ForecastResult {
  const total = scoreItems.length
  const score = scoreItems.reduce((t, item) => t + (card[item.key] ? 1 : 0), 0)
  const confidence: ForecastConfidence = score >= 7 ? 'High' : score >= 4 ? 'Medium' : 'Low'

  const missing = scoreItems.filter((i) => !card[i.key]).map((i) => i.label.toLowerCase())
  const rationale =
    missing.length === 0
      ? 'All qualification criteria met — strong, well-qualified opportunity.'
      : `${score}/${total} criteria met. To strengthen the forecast, close: ${missing.join(', ')}.`

  return { score, total, confidence, rationale }
}

export const emptyScoreCard: ScoreCard = {
  customerPainClear: false,
  economicBuyerIdentified: false,
  technicalBuyerIdentified: false,
  partnerInfluenceStrong: false,
  povScopeDefined: false,
  successCriteriaDefined: false,
  budgetIdentified: false,
  timelineConfirmed: false,
  nextActionConfirmed: false,
}
