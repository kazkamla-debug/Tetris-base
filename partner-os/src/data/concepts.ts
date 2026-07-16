import { useLang } from '../i18n/core'
import type { Loc, LocList } from '../i18n/core'

export interface Concept {
  id: string
  term: string
  short: string
  full: string
  examples: string[]
}

interface ConceptRaw {
  id: string
  term: Loc
  short: Loc
  full: Loc
  examples: LocList
}

const conceptsRaw: Record<string, ConceptRaw> = {
  interlock: {
    id: 'interlock',
    term: { en: 'Interlock', ja: 'インターロック' },
    short: {
      en: 'Aligning the partner team, account team, technical team and the partner organization around the same target accounts, use cases, next actions and forecast assumptions.',
      ja: 'パートナーチーム、アカウントチーム、技術チーム、そしてパートナー企業を、同じターゲットアカウント・ユースケース・ネクストアクション・フォーキャスト前提のもとに揃えること。',
    },
    full: {
      en: 'Interlock is the operating discipline of getting everyone pointed at the same thing. The Cognition partner team, the account director, the technical/forward-deployed team and the partner organization all agree on which accounts we pursue, which Devin use cases we lead with, who owns the next action, and what we are forecasting. Interlock is what turns individual relationships into a repeatable revenue engine.',
      ja: 'インターロックとは、全員の照準を同じ方向に合わせるためのオペレーティング規律です。Cognitionのパートナーチーム、アカウントディレクター、技術／フォワードデプロイドチーム、そしてパートナー企業が、どのアカウントを追い、どのDevinユースケースで攻め、誰がネクストアクションを担い、何をフォーキャストするのかを合意します。インターロックこそが、個々の関係を再現性のあるレベニューエンジンへと変えるものです。',
    },
    examples: {
      en: [
        'Weekly review where partner + account + technical leads confirm the same next actions',
        'Shared forecast assumptions so partner-sourced pipeline is not double-counted',
        'One agreed use-case hypothesis per target account',
      ],
      ja: [
        'パートナー・アカウント・技術のリードが同じネクストアクションを確認する週次レビュー',
        'パートナー発掘パイプラインが二重計上されないよう、フォーキャスト前提を共有',
        'ターゲットアカウントごとに合意した1つのユースケース仮説',
      ],
    },
  },
  brownfield: {
    id: 'brownfield',
    term: { en: 'Brownfield', ja: 'ブラウンフィールド' },
    short: {
      en: 'Work on an existing codebase / legacy / production system: legacy understanding, maintenance, testing, security remediation, version upgrades and modernization.',
      ja: '既存のコードベース／レガシー／本番システムに対する作業。レガシー理解、保守、テスト、セキュリティ改修、バージョンアップ、モダナイゼーションなど。',
    },
    full: {
      en: 'Brownfield opportunities involve software that already exists and often runs in production. The value is in understanding legacy code, reducing maintenance backlog, generating tests to raise coverage, remediating security issues, upgrading language/framework versions (e.g. Java upgrades), and preparing large modernization or migration efforts (e.g. COBOL-to-Java). Most Japanese enterprise IT estates are brownfield, which makes Devin especially relevant.',
      ja: 'ブラウンフィールド案件は、すでに存在し多くの場合本番稼働しているソフトウェアを対象とします。価値は、レガシーコードの理解、保守バックログの削減、カバレッジ向上のためのテスト生成、セキュリティ問題の改修、言語／フレームワークのバージョンアップ（例：Javaのアップグレード）、大規模なモダナイゼーションや移行（例：COBOL-to-Java）の準備にあります。日本のエンタープライズITの多くはブラウンフィールドであり、Devinが特に有効です。',
    },
    examples: {
      en: [
        'Raising test coverage on a legacy Java banking system',
        'Java version upgrade / dependency modernization',
        'COBOL-to-Java migration preparation for public sector',
      ],
      ja: [
        'レガシーJavaの銀行システムでテストカバレッジを向上',
        'Javaのバージョンアップ／依存関係のモダナイゼーション',
        '公共向けのCOBOL-to-Java移行準備',
      ],
    },
  },
  greenfield: {
    id: 'greenfield',
    term: { en: 'Greenfield', ja: 'グリーンフィールド' },
    short: {
      en: 'Building something new from scratch: new applications, prototypes, MVPs and internal tools.',
      ja: 'ゼロから新しく構築するもの。新規アプリケーション、プロトタイプ、MVP、社内ツールなど。',
    },
    full: {
      en: 'Greenfield opportunities are net-new builds where there is no existing code to work around. Devin accelerates MVP and prototype development, internal tooling, AI application development and overall developer productivity. Greenfield deals typically move faster and are useful for demonstrating value quickly before expanding into the larger brownfield estate.',
      ja: 'グリーンフィールド案件は、既存コードの制約がない完全な新規構築です。DevinはMVPやプロトタイプ開発、社内ツール、AIアプリケーション開発、そして開発者生産性全般を加速します。グリーンフィールド案件は概して進みが速く、より大きなブラウンフィールド資産へ展開する前に、素早く価値を示すのに有効です。',
    },
    examples: {
      en: [
        'Building an internal productivity tool or MVP',
        'Prototyping an AI-powered application',
        'Accelerating a new product team’s developer throughput',
      ],
      ja: [
        '社内生産性ツールやMVPの構築',
        'AI活用アプリケーションのプロトタイピング',
        '新規プロダクトチームの開発スループットを加速',
      ],
    },
  },
}

const resolveConcept = (c: ConceptRaw, lang: 'en' | 'ja'): Concept => ({
  id: c.id,
  term: c.term[lang],
  short: c.short[lang],
  full: c.full[lang],
  examples: c.examples[lang],
})

export function useConceptMap(): Record<string, Concept> {
  const { lang } = useLang()
  return Object.fromEntries(
    Object.entries(conceptsRaw).map(([key, c]) => [key, resolveConcept(c, lang)]),
  )
}

export function useConcepts(): Concept[] {
  const map = useConceptMap()
  return Object.values(map)
}
