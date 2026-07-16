import { useLang } from '../i18n/core'
import type { Loc, LocList } from '../i18n/core'

export type OnboardingStatus = 'Onboarding' | 'Active' | 'Enabled'

/** Resolved (single-language) partner shape used across the UI. */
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

interface PartnerRaw {
  id: string
  name: string
  type: Loc
  roleInEcosystem: Loc
  strengths: LocList
  targetIndustries: LocList
  businessChampion: Loc
  technicalChampion: Loc
  executiveSponsor: Loc
  onboardingStatus: OnboardingStatus
  devinFit: LocList
  currentFocus: Loc
  nextAction: Loc
  risks: LocList
}

const partnersRaw: PartnerRaw[] = [
  {
    id: 'uls',
    name: 'ULS',
    type: { en: 'Early execution partner', ja: 'アーリー実行パートナー' },
    roleInEcosystem: {
      en: 'Early Devin adoption partner driving engineering transformation and acting as a customer-facing advisor for AI-assisted development.',
      ja: 'Devinの早期導入パートナー。エンジニアリング変革を牽引し、AI活用開発における顧客向けアドバイザーの役割を担います。',
    },
    strengths: {
      en: ['Early Devin adoption', 'Engineering transformation', 'Customer advisory'],
      ja: ['Devin早期導入', 'エンジニアリング変革', '顧客アドバイザリー'],
    },
    targetIndustries: {
      en: ['Manufacturing', 'Enterprise IT', 'Professional services'],
      ja: ['製造', 'エンタープライズIT', 'プロフェッショナルサービス'],
    },
    businessChampion: { en: 'Kenji Nakamura (Business Development Lead)', ja: '中村 健二（事業開発リード）' },
    technicalChampion: { en: 'Sho Takahashi (Principal Engineer)', ja: '髙橋 翔（プリンシパルエンジニア）' },
    executiveSponsor: { en: 'Hiroshi Ueda (Managing Director)', ja: '上田 浩（マネージングディレクター）' },
    onboardingStatus: 'Active',
    devinFit: {
      en: ['Brownfield PoV', 'Engineering productivity', 'Internal adoption'],
      ja: ['ブラウンフィールドPoV', 'エンジニアリング生産性', '社内定着'],
    },
    currentFocus: {
      en: 'Landing repeatable brownfield PoVs with manufacturing engineering teams.',
      ja: '製造業のエンジニアリングチームと、再現性のあるブラウンフィールドPoVを実現する。',
    },
    nextAction: {
      en: 'Co-run a Devin brownfield PoV with Major Manufacturing Company engineering team.',
      ja: '大手製造業のエンジニアリングチームとDevinブラウンフィールドPoVを共同実施する。',
    },
    risks: {
      en: ['Limited enterprise coverage vs. large SIers', 'Champion bandwidth during PoV season'],
      ja: ['大手SIerに比べエンタープライズのカバレッジが限定的', 'PoV繁忙期のチャンピオンの稼働余力'],
    },
  },
  {
    id: 'shift',
    name: 'SHIFT',
    type: { en: 'Quality / QA partner', ja: '品質／QAパートナー' },
    roleInEcosystem: {
      en: 'Quality assurance specialist positioning Devin for safe AI adoption through testing, QA services and Devin Review.',
      ja: '品質保証のスペシャリスト。テスト、QAサービス、Devin Reviewを通じて、安全なAI導入としてDevinを位置づけます。',
    },
    strengths: {
      en: ['Software testing', 'QA & quality assurance services', 'Large QA delivery workforce'],
      ja: ['ソフトウェアテスト', 'QA・品質保証サービス', '大規模なQA提供体制'],
    },
    targetIndustries: {
      en: ['Finance', 'Retail', 'Gaming', 'Enterprise software'],
      ja: ['金融', '小売', 'ゲーム', 'エンタープライズソフトウェア'],
    },
    businessChampion: { en: 'Aya Fujimoto (Alliance Manager)', ja: '藤本 綾（アライアンスマネージャー）' },
    technicalChampion: { en: 'Ryo Sasaki (QA Architect)', ja: '佐々木 涼（QAアーキテクト）' },
    executiveSponsor: { en: 'Masato Kobayashi (Executive Officer)', ja: '小林 正人（執行役員）' },
    onboardingStatus: 'Enabled',
    devinFit: {
      en: ['Devin Review', 'Test generation', 'AI-generated code quality assurance'],
      ja: ['Devin Review', 'テスト生成', 'AI生成コードの品質保証'],
    },
    currentFocus: {
      en: 'Attaching Devin Review + test generation to legacy modernization deals in finance.',
      ja: '金融業界のレガシーモダナイゼーション案件に、Devin Review＋テスト生成を組み込む。',
    },
    nextAction: {
      en: 'Finalize joint PoV scope with Large Japanese Financial Institution on test coverage uplift.',
      ja: '大手金融機関とのテストカバレッジ向上に関する共同PoVスコープを確定する。',
    },
    risks: {
      en: ['Perceived overlap with existing manual QA revenue', 'Needs clear Devin vs. human QA positioning'],
      ja: ['既存の手動QA売上とのカニバリ懸念', 'Devinと人手QAの棲み分けの明確化が必要'],
    },
  },
  {
    id: 'ctc',
    name: 'CTC (Itochu Techno-Solutions)',
    type: { en: 'Enterprise implementation partner', ja: 'エンタープライズ実装パートナー' },
    roleInEcosystem: {
      en: 'Enterprise implementation and infrastructure partner able to operationalize Devin across large customer estates.',
      ja: 'エンタープライズの実装・インフラパートナー。大規模な顧客システム群にわたってDevinを運用に乗せられます。',
    },
    strengths: {
      en: ['Large enterprise coverage', 'Infrastructure', 'System integration'],
      ja: ['大手エンタープライズのカバレッジ', 'インフラ', 'システムインテグレーション'],
    },
    targetIndustries: {
      en: ['Retail', 'Finance', 'Telecom', 'Public sector'],
      ja: ['小売', '金融', '通信', '公共'],
    },
    businessChampion: { en: 'Daichi Yamamoto (Sales Director)', ja: '山本 大地（営業ディレクター）' },
    technicalChampion: { en: 'Yuki Matsuda (Solutions Architect)', ja: '松田 悠生（ソリューションアーキテクト）' },
    executiveSponsor: { en: 'Takeshi Inoue (Division General Manager)', ja: '井上 剛（事業部長）' },
    onboardingStatus: 'Active',
    devinFit: {
      en: ['Enterprise rollout', 'Modernization', 'Operational deployment'],
      ja: ['エンタープライズ展開', 'モダナイゼーション', '運用デプロイ'],
    },
    currentFocus: {
      en: 'Standing up a repeatable enterprise deployment motion for retail modernization.',
      ja: '小売モダナイゼーション向けに、再現性のあるエンタープライズ展開モーションを立ち上げる。',
    },
    nextAction: {
      en: 'Confirm modernization PoV scope and deployment plan with Large Retail Group.',
      ja: '大手小売グループとモダナイゼーションPoVスコープと展開計画を確認する。',
    },
    risks: {
      en: ['Long enterprise procurement cycles', 'Requires strong operational reference story'],
      ja: ['エンタープライズ調達サイクルが長い', '強固な運用リファレンス事例が必要'],
    },
  },
  {
    id: 'nttdata',
    name: 'NTT DATA',
    type: { en: 'Large SIer / transformation partner', ja: '大手SIer／変革パートナー' },
    roleInEcosystem: {
      en: 'Global-scale system integrator embedding Devin into internal delivery and Devin-powered service offerings.',
      ja: 'グローバル規模のシステムインテグレーター。自社デリバリーとDevin活用のサービス提供にDevinを組み込みます。',
    },
    strengths: {
      en: ['Large enterprise relationships', 'Mission-critical systems', 'IT transformation'],
      ja: ['大手エンタープライズとの関係', 'ミッションクリティカルシステム', 'IT変革'],
    },
    targetIndustries: {
      en: ['Finance', 'Public sector', 'Manufacturing', 'Enterprise software'],
      ja: ['金融', '公共', '製造', 'エンタープライズソフトウェア'],
    },
    businessChampion: { en: 'Naoki Watanabe (Partnership Director)', ja: '渡辺 直樹（パートナーシップディレクター）' },
    technicalChampion: { en: 'Kaori Ishikawa (Delivery Excellence Lead)', ja: '石川 香織（デリバリーエクセレンスリード）' },
    executiveSponsor: { en: 'Satoshi Mori (Senior Vice President)', ja: '森 聡（シニアヴァイスプレジデント）' },
    onboardingStatus: 'Onboarding',
    devinFit: {
      en: ['Internal delivery productivity', 'Devin-powered service offerings', 'Modernization'],
      ja: ['社内デリバリー生産性', 'Devin活用サービス提供', 'モダナイゼーション'],
    },
    currentFocus: {
      en: 'Building the internal productivity business case before scaling to client offerings.',
      ja: '顧客向け提供に拡大する前に、社内生産性のビジネスケースを構築する。',
    },
    nextAction: {
      en: 'Run internal delivery productivity pilot with one enterprise software delivery unit.',
      ja: 'エンタープライズソフトのデリバリー部門1つで、社内デリバリー生産性のパイロットを実施する。',
    },
    risks: {
      en: ['Organizational scale slows decision-making', 'Needs internal proof before external offerings'],
      ja: ['組織規模ゆえに意思決定が遅い', '外部提供の前に社内実績が必要'],
    },
  },
  {
    id: 'fujitsu',
    name: 'Fujitsu',
    type: { en: 'Large SIer / modernization partner', ja: '大手SIer／モダナイゼーションパートナー' },
    roleInEcosystem: {
      en: 'Enterprise and public-sector modernization partner focused on legacy transformation at national scale.',
      ja: 'エンタープライズと公共のモダナイゼーションパートナー。国家規模のレガシー変革に注力します。',
    },
    strengths: {
      en: ['Enterprise systems', 'Public sector', 'Modernization'],
      ja: ['エンタープライズシステム', '公共', 'モダナイゼーション'],
    },
    targetIndustries: {
      en: ['Public sector', 'Finance', 'Manufacturing'],
      ja: ['公共', '金融', '製造'],
    },
    businessChampion: { en: 'Miki Hayashi (Alliance Lead)', ja: '林 美紀（アライアンスリード）' },
    technicalChampion: { en: 'Toru Saito (Modernization Architect)', ja: '斉藤 徹（モダナイゼーションアーキテクト）' },
    executiveSponsor: { en: 'Kazuo Tanaka (Head of Digital Systems)', ja: '田中 和夫（デジタルシステム統括）' },
    onboardingStatus: 'Onboarding',
    devinFit: {
      en: ['Legacy modernization', 'Java upgrade', 'COBOL-to-Java preparation'],
      ja: ['レガシーモダナイゼーション', 'Javaバージョンアップ', 'COBOL-to-Java準備'],
    },
    currentFocus: {
      en: 'Scoping COBOL-to-Java preparation for a public sector modernization program.',
      ja: '公共のモダナイゼーションプログラム向けにCOBOL-to-Java準備をスコーピングする。',
    },
    nextAction: {
      en: 'Define COBOL-to-Java assessment PoV with Public Sector IT Organization.',
      ja: '公共IT機関とCOBOL-to-JavaアセスメントPoVを定義する。',
    },
    risks: {
      en: ['Highly regulated procurement', 'Legacy estate complexity and long timelines'],
      ja: ['規制の強い調達プロセス', 'レガシー資産の複雑さと長期化する期間'],
    },
  },
]

const resolvePartner = (p: PartnerRaw, lang: 'en' | 'ja'): Partner => ({
  id: p.id,
  name: p.name,
  type: p.type[lang],
  roleInEcosystem: p.roleInEcosystem[lang],
  strengths: p.strengths[lang],
  targetIndustries: p.targetIndustries[lang],
  businessChampion: p.businessChampion[lang],
  technicalChampion: p.technicalChampion[lang],
  executiveSponsor: p.executiveSponsor[lang],
  onboardingStatus: p.onboardingStatus,
  devinFit: p.devinFit[lang],
  currentFocus: p.currentFocus[lang],
  nextAction: p.nextAction[lang],
  risks: p.risks[lang],
})

export function usePartners(): Partner[] {
  const { lang } = useLang()
  return partnersRaw.map((p) => resolvePartner(p, lang))
}

/** Partner names are language-stable (used for generator matching). */
export const partnerNames: string[] = partnersRaw.map((p) => p.name)
