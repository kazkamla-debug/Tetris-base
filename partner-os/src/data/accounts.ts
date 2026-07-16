import { useLang } from '../i18n/core'
import type { Loc } from '../i18n/core'

export type OpportunityType = 'Brownfield' | 'Greenfield'
export type ForecastConfidence = 'High' | 'Medium' | 'Low'

/** Resolved (single-language) account shape used across the UI. */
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

interface AccountRaw {
  id: string
  name: Loc
  industry: Loc
  partnerInvolved: string
  opportunityType: OpportunityType
  businessPain: Loc
  technicalPain: Loc
  proposedDevinUseCase: Loc
  partnerRole: Loc
  cognitionSalesRole: Loc
  technicalSupportNeeded: Loc
  nextAction: Loc
  risk: Loc
  forecastConfidence: ForecastConfidence
}

const accountsRaw: AccountRaw[] = [
  {
    id: 'jp-financial',
    name: { en: 'Large Japanese Financial Institution', ja: '大手金融機関' },
    industry: { en: 'Finance', ja: '金融' },
    partnerInvolved: 'SHIFT',
    opportunityType: 'Brownfield',
    businessPain: {
      en: 'Slow, expensive release cycles on core systems and rising audit/compliance pressure on change quality.',
      ja: '基幹システムのリリースサイクルが遅くコスト高で、変更品質に対する監査・コンプライアンスの要求が高まっている。',
    },
    technicalPain: {
      en: 'Large legacy Java estate with low automated test coverage and fragile regression testing.',
      ja: '大規模なレガシーJava資産で自動テストのカバレッジが低く、回帰テストが脆弱。',
    },
    proposedDevinUseCase: {
      en: 'Devin-generated test suites + Devin Review to raise coverage and de-risk changes on legacy Java services.',
      ja: 'Devinによるテストスイート生成＋Devin Reviewで、レガシーJavaサービスのカバレッジ向上と変更リスク低減を図る。',
    },
    partnerRole: {
      en: 'SHIFT leads test strategy, QA governance and safe-adoption framing.',
      ja: 'SHIFTがテスト戦略、QAガバナンス、安全導入のフレーミングを主導。',
    },
    cognitionSalesRole: {
      en: 'Cognition owns economic buyer relationship and PoV commercial framing.',
      ja: 'Cognitionが決裁者との関係とPoVの商談フレーミングを担う。',
    },
    technicalSupportNeeded: {
      en: 'Forward-deployed engineer to scope repos and define coverage baseline.',
      ja: 'リポジトリのスコープ設定とカバレッジ基準の定義を行うフォワードデプロイドエンジニア。',
    },
    nextAction: {
      en: 'Finalize joint PoV scope on a bounded set of legacy Java modules.',
      ja: '限定したレガシーJavaモジュール群での共同PoVスコープを確定する。',
    },
    risk: {
      en: 'Security review and data-handling approval could delay PoV start.',
      ja: 'セキュリティレビューとデータ取り扱い承認がPoV開始を遅らせる可能性。',
    },
    forecastConfidence: 'High',
  },
  {
    id: 'manufacturing',
    name: { en: 'Major Manufacturing Company', ja: '大手製造業' },
    industry: { en: 'Manufacturing', ja: '製造' },
    partnerInvolved: 'ULS',
    opportunityType: 'Brownfield',
    businessPain: {
      en: 'Growing maintenance backlog and slow releases limiting new digital product delivery.',
      ja: '保守バックログの増大とリリースの遅さが、新しいデジタル製品の提供を制約している。',
    },
    technicalPain: {
      en: 'Aging in-house systems with sparse documentation and heavy manual maintenance effort.',
      ja: 'ドキュメントが乏しく手作業の保守負荷が高い、老朽化した内製システム。',
    },
    proposedDevinUseCase: {
      en: 'Legacy code understanding + maintenance backlog reduction to free engineering capacity.',
      ja: 'レガシーコード理解＋保守バックログの削減で、エンジニアのリソースを解放する。',
    },
    partnerRole: {
      en: 'ULS co-delivers the PoV and drives internal engineering change management.',
      ja: 'ULSがPoVを共同提供し、社内エンジニアリングのチェンジマネジメントを推進。',
    },
    cognitionSalesRole: {
      en: 'Cognition supports business case and executive alignment.',
      ja: 'Cognitionがビジネスケースと経営層のアラインメントを支援。',
    },
    technicalSupportNeeded: {
      en: 'Joint scoping workshop on backlog items and codebase onboarding.',
      ja: 'バックログ項目とコードベース理解のための共同スコーピングワークショップ。',
    },
    nextAction: {
      en: 'Run brownfield PoV on a prioritized maintenance backlog slice.',
      ja: '優先度の高い保守バックログの一部でブラウンフィールドPoVを実施する。',
    },
    risk: {
      en: 'Engineering team bandwidth during production peak season.',
      ja: '生産繁忙期におけるエンジニアリングチームの稼働余力。',
    },
    forecastConfidence: 'Medium',
  },
  {
    id: 'retail',
    name: { en: 'Large Retail Group', ja: '大手小売グループ' },
    industry: { en: 'Retail', ja: '小売' },
    partnerInvolved: 'CTC (Itochu Techno-Solutions)',
    opportunityType: 'Brownfield',
    businessPain: {
      en: 'E-commerce and store systems are hard to change, slowing seasonal campaign delivery.',
      ja: 'ECと店舗システムが変更しづらく、季節キャンペーンの展開が遅れている。',
    },
    technicalPain: {
      en: 'Monolithic legacy platform needing modernization and incremental decomposition.',
      ja: 'モダナイゼーションと段階的な分割が必要な、モノリシックなレガシー基盤。',
    },
    proposedDevinUseCase: {
      en: 'Modernization preparation: legacy understanding, test scaffolding and safe incremental refactors.',
      ja: 'モダナイゼーション準備：レガシー理解、テストの土台づくり、安全な段階的リファクタリング。',
    },
    partnerRole: {
      en: 'CTC leads implementation, infrastructure and operational deployment.',
      ja: 'CTCが実装、インフラ、運用デプロイを主導。',
    },
    cognitionSalesRole: {
      en: 'Cognition co-develops modernization roadmap and PoV commercial terms.',
      ja: 'CognitionがモダナイゼーションのロードマップとPoV商談条件を共同で策定。',
    },
    technicalSupportNeeded: {
      en: 'Architecture assessment support for modernization sequencing.',
      ja: 'モダナイゼーションの順序付けに向けたアーキテクチャ評価の支援。',
    },
    nextAction: {
      en: 'Confirm modernization PoV scope and deployment plan with CTC.',
      ja: 'CTCとモダナイゼーションPoVスコープと展開計画を確認する。',
    },
    risk: {
      en: 'Long enterprise procurement cycle may push timeline.',
      ja: '長いエンタープライズ調達サイクルがスケジュールを後ろ倒しにする可能性。',
    },
    forecastConfidence: 'Medium',
  },
  {
    id: 'public-sector',
    name: { en: 'Public Sector IT Organization', ja: '公共IT機関' },
    industry: { en: 'Public sector', ja: '公共' },
    partnerInvolved: 'Fujitsu',
    opportunityType: 'Brownfield',
    businessPain: {
      en: 'Mandated modernization of aging systems under strict budget and compliance constraints.',
      ja: '厳しい予算とコンプライアンス制約の下で、老朽システムのモダナイゼーションが義務付けられている。',
    },
    technicalPain: {
      en: 'Large COBOL codebase requiring migration to modern Java-based platforms.',
      ja: 'モダンなJavaベース基盤への移行が必要な、大規模COBOLコードベース。',
    },
    proposedDevinUseCase: {
      en: 'COBOL-to-Java migration preparation: code understanding, mapping and test generation.',
      ja: 'COBOL-to-Java移行準備：コード理解、マッピング、テスト生成。',
    },
    partnerRole: {
      en: 'Fujitsu leads program governance, compliance and modernization delivery.',
      ja: '富士通がプログラムガバナンス、コンプライアンス、モダナイゼーション提供を主導。',
    },
    cognitionSalesRole: {
      en: 'Cognition supports feasibility framing and success metrics.',
      ja: 'Cognitionが実現可能性のフレーミングと成功指標を支援。',
    },
    technicalSupportNeeded: {
      en: 'COBOL-to-Java assessment methodology and pilot scoping.',
      ja: 'COBOL-to-Javaアセスメント手法とパイロットのスコーピング。',
    },
    nextAction: {
      en: 'Define COBOL-to-Java assessment PoV scope with Fujitsu.',
      ja: '富士通とCOBOL-to-JavaアセスメントPoVのスコープを定義する。',
    },
    risk: {
      en: 'Highly regulated procurement and long approval timelines.',
      ja: '規制の強い調達と、長い承認プロセス。',
    },
    forecastConfidence: 'Low',
  },
  {
    id: 'software',
    name: { en: 'Enterprise Software Company', ja: 'エンタープライズソフトウェア企業' },
    industry: { en: 'Software', ja: 'ソフトウェア' },
    partnerInvolved: 'NTT DATA',
    opportunityType: 'Greenfield',
    businessPain: {
      en: 'Product roadmap is capacity-constrained; internal tooling lags behind team needs.',
      ja: '製品ロードマップがリソース制約を受け、社内ツールがチームのニーズに追いついていない。',
    },
    technicalPain: {
      en: 'Limited engineering capacity to build internal tools and new MVPs quickly.',
      ja: '社内ツールや新規MVPを素早く構築するためのエンジニアリングリソースが不足。',
    },
    proposedDevinUseCase: {
      en: 'Greenfield internal tool + MVP development and developer productivity acceleration.',
      ja: 'グリーンフィールドの社内ツール＋MVP開発と、開発者生産性の加速。',
    },
    partnerRole: {
      en: 'NTT DATA co-delivers and packages a Devin-powered productivity offering.',
      ja: 'NTT DATAが共同提供し、Devin活用の生産性サービスとしてパッケージ化。',
    },
    cognitionSalesRole: {
      en: 'Cognition drives value narrative and expansion into delivery units.',
      ja: 'Cognitionが価値ストーリーを牽引し、デリバリー部門への展開を推進。',
    },
    technicalSupportNeeded: {
      en: 'Enablement session for the pilot delivery team.',
      ja: 'パイロットのデリバリーチーム向けイネーブルメントセッション。',
    },
    nextAction: {
      en: 'Launch internal productivity pilot with one delivery unit.',
      ja: 'デリバリー部門1つで社内生産性パイロットを開始する。',
    },
    risk: {
      en: 'Internal proof needed before scaling to external service offering.',
      ja: '外部サービス提供へ拡大する前に社内での実証が必要。',
    },
    forecastConfidence: 'High',
  },
]

const resolveAccount = (a: AccountRaw, lang: 'en' | 'ja'): Account => ({
  id: a.id,
  name: a.name[lang],
  industry: a.industry[lang],
  partnerInvolved: a.partnerInvolved,
  opportunityType: a.opportunityType,
  businessPain: a.businessPain[lang],
  technicalPain: a.technicalPain[lang],
  proposedDevinUseCase: a.proposedDevinUseCase[lang],
  partnerRole: a.partnerRole[lang],
  cognitionSalesRole: a.cognitionSalesRole[lang],
  technicalSupportNeeded: a.technicalSupportNeeded[lang],
  nextAction: a.nextAction[lang],
  risk: a.risk[lang],
  forecastConfidence: a.forecastConfidence,
})

export function useAccounts(): Account[] {
  const { lang } = useLang()
  return accountsRaw.map((a) => resolveAccount(a, lang))
}

export const accountCount = accountsRaw.length
