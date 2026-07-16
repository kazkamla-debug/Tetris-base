import { useLang } from '../i18n/core'
import type { Lang, LocList } from '../i18n/core'
import { resolveOpportunities } from './opportunities'
import type { Opportunity } from './opportunities'
import { accountCount } from './accounts'
import { partnerNames } from './partners'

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
const confidenceLabel: Record<Lang, Record<'High' | 'Medium' | 'Low', string>> = {
  en: { High: 'High', Medium: 'Medium', Low: 'Low' },
  ja: { High: '高', Medium: '中', Low: '低' },
}

const computeMetrics = (lang: Lang): PipelineMetrics => {
  const opportunities = resolveOpportunities(lang)
  const sourced = opportunities.filter((o) => o.sourcing === 'Partner-sourced')
  const influenced = opportunities.filter((o) => o.sourcing === 'Partner-influenced')
  const avgNum =
    opportunities.reduce((t, o) => t + confidenceScore[o.forecastConfidence], 0) / opportunities.length
  const avgKey = avgNum >= 2.5 ? 'High' : avgNum >= 1.75 ? 'Medium' : 'Low'

  return {
    strategicPartners: partnerNames.length,
    targetAccounts: accountCount,
    activeOpportunities: opportunities.length,
    partnerSourcedPipeline: sum(sourced),
    partnerInfluencedPipeline: sum(influenced),
    totalPipeline: sum(opportunities),
    highRiskOpportunities: opportunities.filter((o) => o.forecastConfidence === 'Low').length,
    nextActionsDueThisWeek: opportunities.filter((o) => dueThisWeek(o.dueDate)).length,
    averageForecastConfidence: `${confidenceLabel[lang][avgKey]} (${avgNum.toFixed(1)}/3)`,
    highConfidence: opportunities.filter((o) => o.forecastConfidence === 'High').length,
    mediumConfidence: opportunities.filter((o) => o.forecastConfidence === 'Medium').length,
    lowConfidence: opportunities.filter((o) => o.forecastConfidence === 'Low').length,
  }
}

export function useMetrics(): PipelineMetrics {
  const { lang } = useLang()
  return computeMetrics(lang)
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

const nextWeekPrioritiesRaw: LocList = {
  en: [
    'Lock PoV scope + success criteria for the Large Japanese Financial Institution (SHIFT).',
    'Kick off internal productivity pilot at Enterprise Software Company (NTT DATA).',
    'Unblock COBOL-to-Java opportunity by identifying the economic buyer (Fujitsu).',
    'Run brownfield backlog PoV scoping workshop with Major Manufacturing Company (ULS).',
    'Confirm modernization deployment plan and success metrics with Large Retail Group (CTC).',
  ],
  ja: [
    '大手金融機関（SHIFT）のPoVスコープと成功基準を固める。',
    'エンタープライズソフトウェア企業（NTT DATA）で社内生産性パイロットを開始する。',
    '決裁者を特定してCOBOL-to-Java案件（富士通）の停滞を解消する。',
    '大手製造業（ULS）とブラウンフィールドのバックログPoVスコーピングワークショップを実施する。',
    '大手小売グループ（CTC）とモダナイゼーションの展開計画と成功指標を確認する。',
  ],
}

const buildWeeklyReview = (lang: Lang): WeeklyReview => {
  const opportunities = resolveOpportunities(lang)
  return {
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
    nextWeekPriorities: nextWeekPrioritiesRaw[lang],
  }
}

export function useWeeklyReview(): WeeklyReview {
  const { lang } = useLang()
  return buildWeeklyReview(lang)
}

/* ---------- Sample meeting note (verbatim default) ---------- */
const sampleMeetingNoteRaw: Record<Lang, string> = {
  en: `Meeting with SHIFT alliance team and the Large Japanese Financial Institution.

Attendees: SHIFT Alliance Manager (Aya Fujimoto), SHIFT QA Architect (Ryo Sasaki), customer Head of Application Development, customer QA lead, Cognition Account Director.

Notes:
- The customer runs a large legacy Java estate on core systems. Test coverage is very low and regression testing is largely manual, which makes every release slow and risky.
- Compliance and audit teams are pushing for higher change quality and evidence of testing.
- SHIFT proposed using Devin to generate tests and apply Devin Review on a bounded set of legacy Java modules to raise coverage and reduce regression risk. Customer was very interested.
- The Head of Application Development (economic buyer) indicated there is budget in H2 if a PoV shows a clear coverage uplift.
- Security team will need to review data handling before any PoV can start.
- Agreed to narrow the PoV to about 6 legacy modules and define success as measurable coverage uplift plus reduced manual regression effort.
- SHIFT will lead QA governance and safe-adoption framing; Cognition will provide a forward-deployed engineer for scoping.

Action: finalize joint PoV scope on the bounded legacy Java modules by end of next week.`,
  ja: `SHIFTのアライアンスチームおよび大手金融機関との打ち合わせ。

出席者：SHIFTアライアンスマネージャー（藤本 綾）、SHIFT QAアーキテクト（佐々木 涼）、顧客のアプリケーション開発責任者、顧客のQAリード、Cognitionアカウントディレクター。

メモ：
- 顧客は基幹システムで大規模なレガシーJava資産を運用している。テストカバレッジが非常に低く、回帰テストの多くが手作業のため、すべてのリリースが遅くリスクが高い。
- コンプライアンス・監査チームが、変更品質の向上とテストの証跡を強く求めている。
- SHIFTは、限定したレガシーJavaモジュール群に対してDevinでテストを生成しDevin Reviewを適用し、カバレッジ向上と回帰リスク低減を図る案を提案。顧客は強い関心を示した。
- アプリケーション開発責任者（決裁者）は、PoVで明確なカバレッジ向上が示せれば下期に予算があると示唆。
- PoV開始前に、セキュリティチームによるデータ取り扱いのレビューが必要。
- PoVを約6つのレガシーモジュールに絞り、成功を「計測可能なカバレッジ向上」と「手動回帰テスト工数の削減」と定義することで合意。
- SHIFTがQAガバナンスと安全導入のフレーミングを主導し、Cognitionはスコープ設定のためのフォワードデプロイドエンジニアを提供する。

アクション：翌週末までに、限定したレガシーJavaモジュールでの共同PoVスコープを確定する。`,
}

export function useSampleMeetingNote(): string {
  const { lang } = useLang()
  return sampleMeetingNoteRaw[lang]
}

/* ---------- 90-day action plan ---------- */
export interface PlanPhase {
  days: string
  title: string
  tone: 'strategy' | 'enablement' | 'forecast'
  items: string[]
}

interface PlanPhaseRaw {
  days: { en: string; ja: string }
  title: { en: string; ja: string }
  tone: 'strategy' | 'enablement' | 'forecast'
  items: LocList
}

const planPhasesRaw: PlanPhaseRaw[] = [
  {
    days: { en: 'Days 0–30', ja: '0〜30日目' },
    title: { en: 'Align & prioritize', ja: 'アラインと優先付け' },
    tone: 'strategy',
    items: {
      en: [
        'Confirm the strategic partner list (ULS, SHIFT, CTC, NTT DATA, Fujitsu) and each partner’s role in the ecosystem.',
        'Interlock with each partner’s business, technical and executive champions on shared target accounts.',
        'Agree the top target accounts and a single use-case hypothesis per account.',
        'Establish the weekly partner pipeline review rhythm and forecast definitions (sourced vs. influenced).',
        'Baseline current partner-sourced and partner-influenced pipeline.',
      ],
      ja: [
        '戦略パートナーのリスト（ULS、SHIFT、CTC、NTT DATA、富士通）と、各パートナーのエコシステム内での役割を確認する。',
        '共有するターゲットアカウントについて、各パートナーのビジネス・技術・エグゼクティブチャンピオンとインターロックする。',
        '最優先のターゲットアカウントと、アカウントごとに1つのユースケース仮説を合意する。',
        '週次パートナーパイプラインレビューのリズムと、フォーキャストの定義（発掘／関与）を確立する。',
        '現在のパートナー発掘／関与パイプラインのベースラインを取る。',
      ],
    },
  },
  {
    days: { en: 'Days 30–60', ja: '30〜60日目' },
    title: { en: 'Enable & create pipeline', ja: 'イネーブルとパイプライン創出' },
    tone: 'enablement',
    items: {
      en: [
        'Complete partner onboarding + enablement so each partner can position Devin (Brownfield vs. Greenfield).',
        'Launch 2–3 lighthouse PoVs (e.g. SHIFT test coverage, ULS backlog reduction, NTT DATA internal productivity).',
        'Equip partners with sales plays, discovery questions and demo flows per partner strength.',
        'Convert enablement into qualified pipeline with clear PoV scope and success criteria.',
        'Stand up the use-case and sales-play generators as repeatable partner-facing tools.',
      ],
      ja: [
        '各パートナーがDevinを提案できるよう（ブラウンフィールド／グリーンフィールド）、オンボーディングとイネーブルメントを完了する。',
        'ライトハウスとなるPoVを2〜3件立ち上げる（例：SHIFTのテストカバレッジ、ULSのバックログ削減、NTT DATAの社内生産性）。',
        'パートナーの強みに応じたセールスプレイ、ディスカバリー質問、デモの流れをパートナーに提供する。',
        '明確なPoVスコープと成功基準を伴う、クオリファイされたパイプラインへとイネーブルメントを転換する。',
        '再現性のあるパートナー向けツールとして、ユースケース／セールスプレイのジェネレーターを立ち上げる。',
      ],
    },
  },
  {
    days: { en: 'Days 60–90', ja: '60〜90日目' },
    title: { en: 'Interlock & forecast discipline', ja: 'インターロックとフォーキャスト規律' },
    tone: 'forecast',
    items: {
      en: [
        'Drive forecast discipline: score every opportunity and manage High/Medium/Low confidence transparently.',
        'Close or advance lighthouse PoVs into commercial expansion motions.',
        'Institutionalize sales interlock between partner, account and technical teams.',
        'Package repeatable Devin-powered service offerings with the large SIers (NTT DATA, Fujitsu).',
        'Report on the repeatable partner revenue engine and set the next-quarter growth plan.',
      ],
      ja: [
        'フォーキャスト規律を徹底する：すべての案件をスコアリングし、高／中／低の確度を透明に管理する。',
        'ライトハウスPoVをクローズ、または商談拡大のモーションへと前進させる。',
        'パートナー・アカウント・技術チーム間のセールスインターロックを仕組み化する。',
        '大手SIer（NTT DATA、富士通）と、再現性のあるDevin活用サービスをパッケージ化する。',
        '再現性のあるパートナー・レベニューエンジンについて報告し、次四半期の成長計画を策定する。',
      ],
    },
  },
]

export function usePlanPhases(): PlanPhase[] {
  const { lang } = useLang()
  return planPhasesRaw.map((p) => ({
    days: p.days[lang],
    title: p.title[lang],
    tone: p.tone,
    items: p.items[lang],
  }))
}
