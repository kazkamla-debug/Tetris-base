import type { Lang, Loc } from '../i18n/core'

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

/** Localized display labels for catalog use-case names. */
const UC_LABEL: Record<string, Loc> = {
  'Legacy code understanding': { en: 'Legacy code understanding', ja: 'レガシーコード理解' },
  'Test generation': { en: 'Test generation', ja: 'テスト生成' },
  'Security remediation': { en: 'Security remediation', ja: 'セキュリティ改修' },
  'Java version upgrade support': { en: 'Java version upgrade support', ja: 'Javaバージョンアップ支援' },
  'COBOL-to-Java migration preparation': { en: 'COBOL-to-Java migration preparation', ja: 'COBOL-to-Java移行準備' },
  'Maintenance backlog reduction': { en: 'Maintenance backlog reduction', ja: '保守バックログ削減' },
  'Modernization preparation': { en: 'Modernization preparation', ja: 'モダナイゼーション準備' },
  'MVP development': { en: 'MVP development', ja: 'MVP開発' },
  'Internal tool development': { en: 'Internal tool development', ja: '社内ツール開発' },
  'Prototype development': { en: 'Prototype development', ja: 'プロトタイプ開発' },
  'AI application development support': { en: 'AI application development support', ja: 'AIアプリケーション開発支援' },
  'Developer productivity acceleration': { en: 'Developer productivity acceleration', ja: '開発者生産性の加速' },
}

const label = (key: string, lang: Lang): string => UC_LABEL[key]?.[lang] ?? key

const has = (text: string, ...keywords: string[]): boolean => {
  const t = text.toLowerCase()
  return keywords.some((k) => t.includes(k.toLowerCase()))
}

export function defaultUseCaseInput(lang: Lang): UseCaseInput {
  return lang === 'ja'
    ? {
        partnerName: 'SHIFT',
        targetAccount: '大手金融機関',
        industry: '金融',
        opportunityType: 'Brownfield',
        businessPain: '監査対応の圧力が高まる中、基幹システムのリリースが遅く、コスト高でリスクも大きい。',
        technicalPain: '大規模なレガシーJava資産で自動テストのカバレッジが非常に低い。',
        systemSituation: '本番稼働中のミッションクリティカルなレガシーJavaサービス。回帰テストは手作業。',
        desiredOutcome: 'テストカバレッジを高め、回帰リスクを下げ、安全なリリースを速める。',
      }
    : {
        partnerName: 'SHIFT',
        targetAccount: 'Large Japanese Financial Institution',
        industry: 'Finance',
        opportunityType: 'Brownfield',
        businessPain: 'Slow, expensive and risky release cycles on core systems under rising audit pressure.',
        technicalPain: 'Large legacy Java estate with very low automated test coverage.',
        systemSituation: 'Mission-critical legacy Java services in production; manual regression testing.',
        desiredOutcome: 'Raise test coverage, reduce regression risk and speed up safe releases.',
      }
}

export function generateUseCase(input: UseCaseInput, lang: Lang = 'en'): UseCaseOutput {
  const catalog = input.opportunityType === 'Brownfield' ? BROWNFIELD_CATALOG : GREENFIELD_CATALOG
  const combined = `${input.businessPain} ${input.technicalPain} ${input.systemSituation} ${input.desiredOutcome} ${input.industry}`

  const scored = catalog.map((useCase) => {
    let score = 0
    if (input.opportunityType === 'Brownfield') {
      if (useCase === 'Test generation' && has(combined, 'test', 'coverage', 'qa', 'quality', 'regression', 'テスト', 'カバレッジ', '品質', '回帰')) score += 3
      if (useCase === 'Legacy code understanding' && has(combined, 'legacy', 'understand', 'documentation', 'onboard', 'maintenance', 'レガシー', '理解', 'ドキュメント', '保守')) score += 3
      if (useCase === 'Security remediation' && has(combined, 'security', 'vulnerab', 'audit', 'compliance', 'セキュリティ', '脆弱', '監査', 'コンプライアンス')) score += 2
      if (useCase === 'Java version upgrade support' && has(combined, 'java', 'upgrade', 'version', 'dependency', 'アップグレード', 'バージョン', '依存')) score += 3
      if (useCase === 'COBOL-to-Java migration preparation' && has(combined, 'cobol', 'mainframe', 'migration', '移行', 'メインフレーム')) score += 4
      if (useCase === 'Maintenance backlog reduction' && has(combined, 'backlog', 'maintenance', 'bug', 'slow release', 'バックログ', '保守', 'リリース')) score += 3
      if (useCase === 'Modernization preparation' && has(combined, 'moderniz', 'modern', 'refactor', 'monolith', 'decompos', 'モダナイ', 'リファクタ', 'モノリス')) score += 3
    } else {
      if (useCase === 'MVP development' && has(combined, 'mvp', 'new product', 'launch', 'minimum', '新製品', '新規', 'ローンチ')) score += 3
      if (useCase === 'Internal tool development' && has(combined, 'internal', 'tool', 'tooling', 'ops', 'productivity', '社内', 'ツール', '生産性')) score += 3
      if (useCase === 'Prototype development' && has(combined, 'prototype', 'proof of concept', 'experiment', 'idea', 'プロトタイプ', '実験', 'アイデア')) score += 3
      if (useCase === 'AI application development support' && has(combined, 'ai', 'ml', 'genai', 'llm', 'intelligent', '生成ai', '機械学習')) score += 3
      if (useCase === 'Developer productivity acceleration' && has(combined, 'productiv', 'capacity', 'velocity', 'throughput', 'faster', '生産性', 'キャパ', 'スループット', '速')) score += 3
    }
    return { useCase, score }
  })

  scored.sort((a, b) => b.score - a.score)
  const top = scored.filter((s) => s.score > 0).map((s) => s.useCase)
  const topKeys = (top.length >= 2 ? top : catalog).slice(0, 3)
  const recommendedUseCases = topKeys.map((k) => label(k, lang))
  const uc0 = recommendedUseCases[0]

  const whyRelevant = topKeys.map((key) => explainRelevance(key, input, lang))

  const isBrown = input.opportunityType === 'Brownfield'

  const povScope = isBrown
    ? lang === 'ja'
      ? `${input.targetAccount}の既存の${input.industry}システムの限定した一部を対象に、4〜6週間の期間限定PoVを実施し、「${uc0}」を適用して全体に手を入れずに計測可能な改善を示す。`
      : `Run a time-boxed PoV (4–6 weeks) on a bounded slice of ${input.targetAccount}'s existing ${input.industry} systems, applying "${uc0}" to demonstrate measurable improvement without touching the full estate.`
    : lang === 'ja'
      ? `${input.targetAccount}向けに「${uc0}」に絞った成果物を3〜4週間の期間限定PoVで構築し、実際に範囲を区切った要件でスピードと品質を実証する。`
      : `Run a time-boxed PoV (3–4 weeks) building a focused ${uc0.toLowerCase()} deliverable for ${input.targetAccount}, proving speed and quality on a real, scoped requirement.`

  const successMetrics = isBrown
    ? lang === 'ja'
      ? [
          '対象指標での計測可能な改善（例：テストカバレッジ率、クローズした保守項目数）。',
          '対象作業における手作業／サイクルタイムの削減。',
          'パートナーが検証した品質面のポジティブなシグナル（例：Devin Reviewの指摘への対応）。',
          'PoVの範囲を超えて拡大するためのステークホルダーの確信。',
        ]
      : [
          'Measurable improvement on the target metric (e.g. test coverage %, backlog items closed).',
          'Reduced manual effort / cycle time on the scoped work.',
          'Positive quality signal validated by the partner (e.g. Devin Review findings addressed).',
          'Stakeholder confidence to expand beyond the PoV scope.',
        ]
    : lang === 'ja'
      ? [
          'PoV期間内に動く成果物を出荷。',
          'ベースライン見積りに対する開発時間の短縮。',
          '新規構築に求められる品質基準（テスト、レビュー）を満たす。',
          '他チーム／他製品へ拡大する明確な道筋。',
        ]
      : [
          'Working deliverable shipped within the PoV window.',
          'Development time reduced vs. baseline estimate.',
          'Quality bar met (tests, review) for the new build.',
          'Clear path to expand into further teams / products.',
        ]

  const requiredStakeholders = lang === 'ja'
    ? [
        `${input.targetAccount}の決裁者（予算保有者）`,
        'テクニカルバイヤー／エンジニアリングリード（スコープと検証）',
        `${input.partnerName}のビジネスチャンピオン（パートナー側スポンサー）`,
        `${input.partnerName}のテクニカルチャンピオン（提供）`,
        'Cognitionのアカウントディレクター＋フォワードデプロイドエンジニア',
      ]
    : [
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
    partnerRole: lang === 'ja'
      ? `${input.partnerName}が顧客との関係、ドメインのフレーミング、PoVの共同提供を主導し、導入を推進する信頼とチェンジマネジメントを提供する。`
      : `${input.partnerName} leads customer relationship, domain framing and co-delivery of the PoV, and provides the credibility and change management to drive adoption.`,
    cognitionRole: lang === 'ja'
      ? 'CognitionはDevinの価値ストーリーを担い、技術的なスコーピングとPoV実行の支援を行い、決裁者との商談条件を整える。'
      : 'Cognition owns the Devin value narrative, provides technical scoping and PoV execution support, and aligns commercial terms with the economic buyer.',
    nextAction: lang === 'ja'
      ? `${input.targetAccount}および${input.partnerName}と「${uc0}」のPoVスコープと成功基準を確定し、キックオフを設定する。`
      : `Confirm PoV scope and success criteria for "${uc0}" with ${input.targetAccount} and ${input.partnerName}, and schedule the kickoff.`,
  }
}

function explainRelevance(key: string, input: UseCaseInput, lang: Lang): string {
  const acc = input.targetAccount
  const en: Record<string, string> = {
    'Legacy code understanding': `${acc}'s legacy systems are hard to change; Devin accelerates comprehension so teams can move safely.`,
    'Test generation': `Low test coverage drives slow, risky releases; Devin-generated tests raise coverage and de-risk change.`,
    'Security remediation': `Audit/compliance pressure requires safer code; Devin helps identify and remediate issues at scale.`,
    'Java version upgrade support': `Aging Java versions block modernization; Devin automates much of the upgrade and dependency work.`,
    'COBOL-to-Java migration preparation': `A large COBOL estate needs structured migration prep; Devin maps and documents code to reduce migration risk.`,
    'Maintenance backlog reduction': `A growing backlog consumes engineering capacity; Devin clears routine maintenance to free the team.`,
    'Modernization preparation': `The platform needs incremental modernization; Devin prepares safe refactors and test scaffolding.`,
    'MVP development': `${acc} needs to prove value fast; Devin accelerates a focused MVP build.`,
    'Internal tool development': `Internal tooling lags team needs; Devin builds it quickly without diverting core engineers.`,
    'Prototype development': `Ideas need validation; Devin turns requirements into working prototypes rapidly.`,
    'AI application development support': `New AI features are on the roadmap; Devin accelerates building and iterating on them.`,
    'Developer productivity acceleration': `Capacity is the constraint; Devin multiplies developer throughput on real work.`,
  }
  const ja: Record<string, string> = {
    'Legacy code understanding': `${acc}のレガシーシステムは変更が難しい。Devinが理解を加速し、チームが安全に動けるようにする。`,
    'Test generation': `テストカバレッジが低くリリースが遅くリスクも高い。Devinが生成するテストでカバレッジを高め、変更リスクを下げる。`,
    'Security remediation': `監査・コンプライアンスの圧力から、より安全なコードが求められる。Devinが問題の特定と改修を大規模に支援する。`,
    'Java version upgrade support': `古いJavaバージョンがモダナイゼーションを妨げている。Devinがアップグレードと依存関係の作業の多くを自動化する。`,
    'COBOL-to-Java migration preparation': `大規模なCOBOL資産には構造化された移行準備が必要。Devinがコードをマッピング・文書化し、移行リスクを下げる。`,
    'Maintenance backlog reduction': `増え続けるバックログがエンジニアリングリソースを消費する。Devinが定型的な保守を片付け、チームを解放する。`,
    'Modernization preparation': `プラットフォームには段階的なモダナイゼーションが必要。Devinが安全なリファクタリングとテストの土台を準備する。`,
    'MVP development': `${acc}は素早く価値を示す必要がある。Devinが的を絞ったMVP構築を加速する。`,
    'Internal tool development': `社内ツールがチームのニーズに追いついていない。Devinが主力エンジニアの手を借りずに素早く構築する。`,
    'Prototype development': `アイデアには検証が必要。Devinが要件を素早く動くプロトタイプにする。`,
    'AI application development support': `新しいAI機能がロードマップにある。Devinがその構築と反復を加速する。`,
    'Developer productivity acceleration': `制約はキャパシティ。Devinが実務における開発者のスループットを倍増させる。`,
  }
  const map = lang === 'ja' ? ja : en
  return map[key] ?? (lang === 'ja' ? `${label(key, lang)}は${acc}の課題に直接応える。` : `${label(key, lang)} directly addresses the stated pain for ${acc}.`)
}
