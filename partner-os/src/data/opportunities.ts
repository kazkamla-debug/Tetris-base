import { useLang } from '../i18n/core'
import type { Loc } from '../i18n/core'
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

/** Resolved (single-language) opportunity shape used across the UI. */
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

interface OpportunityRaw {
  id: string
  name: Loc
  accountId: string
  accountName: Loc
  partner: string
  opportunityType: OpportunityType
  useCase: Loc
  amountJPY: number
  sourcing: Sourcing
  status: OppStatus
  forecastConfidence: ForecastConfidence
  stage: Loc
  nextAction: Loc
  owner: Loc
  dueDate: string
  risk: Loc
  requiredSupport: Loc
  scorecard: ScoreCard
  recentChange: Loc
}

const opportunitiesRaw: OpportunityRaw[] = [
  {
    id: 'opp-fin',
    name: { en: 'Legacy Java test coverage uplift', ja: 'レガシーJavaのテストカバレッジ向上' },
    accountId: 'jp-financial',
    accountName: { en: 'Large Japanese Financial Institution', ja: '大手金融機関' },
    partner: 'SHIFT',
    opportunityType: 'Brownfield',
    useCase: { en: 'Test generation + Devin Review on legacy Java', ja: 'レガシーJavaのテスト生成＋Devin Review' },
    amountJPY: 84_000_000,
    sourcing: 'Partner-sourced',
    status: 'Updated',
    forecastConfidence: 'High',
    stage: { en: 'PoV scoping', ja: 'PoVスコープ策定' },
    nextAction: { en: 'Finalize joint PoV scope on bounded legacy Java modules', ja: '限定したレガシーJavaモジュールの共同PoVスコープを確定' },
    owner: { en: 'Account Director (Cognition) + SHIFT Alliance Manager', ja: 'アカウントディレクター（Cognition）＋SHIFTアライアンスマネージャー' },
    dueDate: '2026-07-17',
    risk: { en: 'Security review approval could delay PoV start', ja: 'セキュリティレビューの承認がPoV開始を遅らせる可能性' },
    requiredSupport: { en: 'Forward-deployed engineer for repo scoping', ja: 'リポジトリのスコープ設定を行うフォワードデプロイドエンジニア' },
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
    recentChange: {
      en: 'Economic buyer confirmed budget line for H2; PoV scope narrowed to 6 modules.',
      ja: '決裁者が下期の予算枠を確認。PoVスコープを6モジュールに絞り込み。',
    },
  },
  {
    id: 'opp-mfg',
    name: { en: 'Maintenance backlog reduction PoV', ja: '保守バックログ削減PoV' },
    accountId: 'manufacturing',
    accountName: { en: 'Major Manufacturing Company', ja: '大手製造業' },
    partner: 'ULS',
    opportunityType: 'Brownfield',
    useCase: { en: 'Legacy code understanding + backlog reduction', ja: 'レガシーコード理解＋バックログ削減' },
    amountJPY: 46_000_000,
    sourcing: 'Partner-sourced',
    status: 'New',
    forecastConfidence: 'Medium',
    stage: { en: 'Discovery', ja: 'ディスカバリー' },
    nextAction: { en: 'Run brownfield PoV on prioritized backlog slice', ja: '優先度の高いバックログの一部でブラウンフィールドPoVを実施' },
    owner: { en: 'ULS Business Champion + Cognition AE', ja: 'ULSビジネスチャンピオン＋Cognition AE' },
    dueDate: '2026-07-21',
    risk: { en: 'Engineering bandwidth during production peak season', ja: '生産繁忙期のエンジニアリング稼働余力' },
    requiredSupport: { en: 'Joint scoping workshop on backlog items', ja: 'バックログ項目に関する共同スコーピングワークショップ' },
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
    recentChange: {
      en: 'New opportunity created from ULS engineering transformation workshop.',
      ja: 'ULSのエンジニアリング変革ワークショップから新規案件を創出。',
    },
  },
  {
    id: 'opp-retail',
    name: { en: 'Retail platform modernization prep', ja: '小売プラットフォームのモダナイゼーション準備' },
    accountId: 'retail',
    accountName: { en: 'Large Retail Group', ja: '大手小売グループ' },
    partner: 'CTC (Itochu Techno-Solutions)',
    opportunityType: 'Brownfield',
    useCase: { en: 'Modernization preparation + test scaffolding', ja: 'モダナイゼーション準備＋テストの土台づくり' },
    amountJPY: 62_000_000,
    sourcing: 'Partner-influenced',
    status: 'Updated',
    forecastConfidence: 'Medium',
    stage: { en: 'PoV scoping', ja: 'PoVスコープ策定' },
    nextAction: { en: 'Confirm modernization PoV scope and deployment plan', ja: 'モダナイゼーションPoVスコープと展開計画を確認' },
    owner: { en: 'CTC Sales Director + Cognition AE', ja: 'CTC営業ディレクター＋Cognition AE' },
    dueDate: '2026-07-24',
    risk: { en: 'Long enterprise procurement cycle may push timeline', ja: '長いエンタープライズ調達サイクルがスケジュールを後ろ倒しにする可能性' },
    requiredSupport: { en: 'Architecture assessment support for sequencing', ja: '順序付けに向けたアーキテクチャ評価の支援' },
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
    recentChange: {
      en: 'Technical buyer engaged; success criteria still under discussion.',
      ja: 'テクニカルバイヤーが関与開始。成功基準は引き続き協議中。',
    },
  },
  {
    id: 'opp-public',
    name: { en: 'COBOL-to-Java assessment PoV', ja: 'COBOL-to-JavaアセスメントPoV' },
    accountId: 'public-sector',
    accountName: { en: 'Public Sector IT Organization', ja: '公共IT機関' },
    partner: 'Fujitsu',
    opportunityType: 'Brownfield',
    useCase: { en: 'COBOL-to-Java migration preparation', ja: 'COBOL-to-Java移行準備' },
    amountJPY: 120_000_000,
    sourcing: 'Partner-influenced',
    status: 'Stalled',
    forecastConfidence: 'Low',
    stage: { en: 'Qualification', ja: 'クオリフィケーション' },
    nextAction: { en: 'Define COBOL-to-Java assessment PoV scope with Fujitsu', ja: '富士通とCOBOL-to-JavaアセスメントPoVスコープを定義' },
    owner: { en: 'Fujitsu Alliance Lead + Cognition AE', ja: '富士通アライアンスリード＋Cognition AE' },
    dueDate: '2026-08-04',
    risk: { en: 'Highly regulated procurement and long approval timelines', ja: '規制の強い調達と長い承認プロセス' },
    requiredSupport: { en: 'COBOL-to-Java assessment methodology + pilot scoping', ja: 'COBOL-to-Javaアセスメント手法＋パイロットのスコーピング' },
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
    recentChange: {
      en: 'Stalled awaiting economic buyer identification and procurement pathway.',
      ja: '決裁者の特定と調達ルートの確定待ちで停滞。',
    },
  },
  {
    id: 'opp-software',
    name: { en: 'Internal productivity + MVP pilot', ja: '社内生産性＋MVPパイロット' },
    accountId: 'software',
    accountName: { en: 'Enterprise Software Company', ja: 'エンタープライズソフトウェア企業' },
    partner: 'NTT DATA',
    opportunityType: 'Greenfield',
    useCase: { en: 'Internal tool + MVP development, productivity acceleration', ja: '社内ツール＋MVP開発、生産性の加速' },
    amountJPY: 38_000_000,
    sourcing: 'Partner-influenced',
    status: 'New',
    forecastConfidence: 'High',
    stage: { en: 'PoV scoping', ja: 'PoVスコープ策定' },
    nextAction: { en: 'Launch internal productivity pilot with one delivery unit', ja: 'デリバリー部門1つで社内生産性パイロットを開始' },
    owner: { en: 'NTT DATA Partnership Director + Cognition AE', ja: 'NTT DATAパートナーシップディレクター＋Cognition AE' },
    dueDate: '2026-07-18',
    risk: { en: 'Internal proof needed before scaling to external offering', ja: '外部提供へ拡大する前に社内実証が必要' },
    requiredSupport: { en: 'Enablement session for pilot delivery team', ja: 'パイロットのデリバリーチーム向けイネーブルメントセッション' },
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
    recentChange: {
      en: 'Pilot delivery unit selected; kickoff scheduled this week.',
      ja: 'パイロットのデリバリー部門を選定。今週キックオフ予定。',
    },
  },
]

export const resolveOpportunity = (o: OpportunityRaw, lang: 'en' | 'ja'): Opportunity => ({
  id: o.id,
  name: o.name[lang],
  accountId: o.accountId,
  accountName: o.accountName[lang],
  partner: o.partner,
  opportunityType: o.opportunityType,
  useCase: o.useCase[lang],
  amountJPY: o.amountJPY,
  sourcing: o.sourcing,
  status: o.status,
  forecastConfidence: o.forecastConfidence,
  stage: o.stage[lang],
  nextAction: o.nextAction[lang],
  owner: o.owner[lang],
  dueDate: o.dueDate,
  risk: o.risk[lang],
  requiredSupport: o.requiredSupport[lang],
  scorecard: o.scorecard,
  recentChange: o.recentChange[lang],
})

export const resolveOpportunities = (lang: 'en' | 'ja'): Opportunity[] =>
  opportunitiesRaw.map((o) => resolveOpportunity(o, lang))

export function useOpportunities(): Opportunity[] {
  const { lang } = useLang()
  return resolveOpportunities(lang)
}
