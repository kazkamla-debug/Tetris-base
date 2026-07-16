import type { ScoreCard } from '../data/opportunities'
import type { Lang, Loc } from '../i18n/core'

export type ForecastConfidence = 'High' | 'Medium' | 'Low'

export interface ScoreItem {
  key: keyof ScoreCard
  label: Loc
  hint: Loc
}

export const scoreItems: ScoreItem[] = [
  {
    key: 'customerPainClear',
    label: { en: 'Customer pain is clear', ja: '顧客の課題が明確' },
    hint: { en: 'A concrete, quantifiable business/technical pain is articulated.', ja: '具体的で定量化できるビジネス／技術課題が言語化されている。' },
  },
  {
    key: 'economicBuyerIdentified',
    label: { en: 'Economic buyer identified', ja: '決裁者を特定' },
    hint: { en: 'The budget owner who can approve spend is known and engaged.', ja: '支出を承認できる予算保有者が特定され、関与している。' },
  },
  {
    key: 'technicalBuyerIdentified',
    label: { en: 'Technical buyer identified', ja: 'テクニカルバイヤーを特定' },
    hint: { en: 'The engineering/technical decision maker is known and engaged.', ja: 'エンジニアリング／技術面の意思決定者が特定され、関与している。' },
  },
  {
    key: 'partnerInfluenceStrong',
    label: { en: 'Partner influence is strong', ja: 'パートナーの影響力が強い' },
    hint: { en: 'The partner has real credibility and access in the account.', ja: 'パートナーがそのアカウントで実質的な信頼とアクセスを持っている。' },
  },
  {
    key: 'povScopeDefined',
    label: { en: 'PoV scope defined', ja: 'PoVスコープを定義' },
    hint: { en: 'A bounded, time-boxed PoV scope is agreed.', ja: '範囲と期間を区切ったPoVスコープが合意されている。' },
  },
  {
    key: 'successCriteriaDefined',
    label: { en: 'Success criteria defined', ja: '成功基準を定義' },
    hint: { en: 'Measurable success metrics for the PoV are agreed.', ja: 'PoVの計測可能な成功指標が合意されている。' },
  },
  {
    key: 'budgetIdentified',
    label: { en: 'Budget identified', ja: '予算を特定' },
    hint: { en: 'A budget source / path to funding is identified.', ja: '予算の出所／資金化の道筋が特定されている。' },
  },
  {
    key: 'timelineConfirmed',
    label: { en: 'Timeline confirmed', ja: 'スケジュールを確認' },
    hint: { en: 'A realistic timeline with customer commitment exists.', ja: '顧客のコミットメントを伴う現実的なスケジュールがある。' },
  },
  {
    key: 'nextActionConfirmed',
    label: { en: 'Next action confirmed', ja: 'ネクストアクションを確認' },
    hint: { en: 'A specific next action with an owner and date is agreed.', ja: '担当と期日を伴う具体的なネクストアクションが合意されている。' },
  },
]

export interface ForecastResult {
  score: number
  total: number
  confidence: ForecastConfidence
  rationale: string
}

export function scoreForecast(card: ScoreCard, lang: Lang = 'en'): ForecastResult {
  const total = scoreItems.length
  const score = scoreItems.reduce((t, item) => t + (card[item.key] ? 1 : 0), 0)
  const confidence: ForecastConfidence = score >= 7 ? 'High' : score >= 4 ? 'Medium' : 'Low'

  const missing = scoreItems.filter((i) => !card[i.key]).map((i) => i.label[lang])
  const rationale =
    lang === 'ja'
      ? missing.length === 0
        ? 'すべてのクオリフィケーション基準を満たしており、確度の高い、十分にクオリファイされた案件です。'
        : `${total}項目中${score}項目を達成。フォーキャストを強化するには次を埋めましょう：${missing.join('、')}。`
      : missing.length === 0
        ? 'All qualification criteria met — strong, well-qualified opportunity.'
        : `${score}/${total} criteria met. To strengthen the forecast, close: ${missing.map((m) => m.toLowerCase()).join(', ')}.`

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
