import type { Lang } from '../i18n/core'

export type OpportunityType = 'Brownfield' | 'Greenfield'

export interface SalesPlayInput {
  partnerName: string
  targetAccount: string
  opportunityType: OpportunityType
  useCase: string
}

export interface SalesPlayOutput {
  entryPoint: string
  targetPersona: string
  firstMeetingNarrative: string
  discoveryQuestions: string[]
  demoFlow: string[]
  povProposal: string
  roiNarrative: string
  objectionHandling: { objection: string; response: string }[]
  nextStep: string
}

interface PartnerAngle {
  emphasis: string
  entry: string
  persona: string
  demoLead: string
}

const partnerAngle = (partner: string, lang: Lang): PartnerAngle => {
  const p = partner.toLowerCase()
  const ja = lang === 'ja'
  if (p.includes('shift')) {
    return ja
      ? {
          emphasis: '品質、テスト、Devin Review、テスト生成、そして安全なAI導入',
          entry: 'レガシーシステムの品質・テストカバレッジのリスク',
          persona: 'QA／品質のリーダーおよびアプリケーション開発責任者',
          demoLead: 'Devinがテストを生成し、Devin Reviewがレガシーコードの問題を指摘する様子',
        }
      : {
          emphasis: 'quality, testing, Devin Review, test generation and safe AI adoption',
          entry: 'quality and test-coverage risk on legacy systems',
          persona: 'QA / quality leadership and Head of Application Development',
          demoLead: 'Devin generating tests and Devin Review flagging issues on legacy code',
        }
  }
  if (p.includes('uls')) {
    return ja
      ? {
          emphasis: 'エンジニアリング変革、社内の開発者生産性、そして初期の成功パターン',
          entry: 'エンジニアリング生産性と保守バックログ',
          persona: 'VP of Engineering／エンジニアリング変革のリード',
          demoLead: 'Devinがレガシーコードベースを理解し、バックログのタスクを片付ける様子',
        }
      : {
          emphasis: 'engineering transformation, internal developer productivity and early success patterns',
          entry: 'engineering productivity and maintenance backlog',
          persona: 'VP of Engineering / engineering transformation lead',
          demoLead: 'Devin understanding a legacy codebase and clearing backlog tasks end-to-end',
        }
  }
  if (p.includes('ctc')) {
    return ja
      ? {
          emphasis: 'エンタープライズ実装、モダナイゼーション、そして運用デプロイ',
          entry: 'モダナイゼーションと運用スケール',
          persona: 'IT部門長／エンタープライズアーキテクチャのリーダー',
          demoLead: 'Devinがモノリシックな基盤に対して安全で段階的なモダナイゼーションを準備する様子',
        }
      : {
          emphasis: 'enterprise implementation, modernization and operational deployment',
          entry: 'modernization and operational scale',
          persona: 'IT division head / enterprise architecture leadership',
          demoLead: 'Devin preparing safe, incremental modernization on a monolithic platform',
        }
  }
  // NTT DATA & Fujitsu
  return ja
    ? {
        emphasis: '大規模SI変革、社内デリバリー生産性、そしてDevin活用のサービス提供',
        entry: 'エンタープライズ規模でのデリバリー生産性とモダナイゼーション',
        persona: 'デリバリーエクセレンス／変革担当のエグゼクティブ',
        demoLead: 'Devinが実際のプロジェクト内でデリバリーを加速し、それをサービスとしてパッケージ化する様子',
      }
    : {
        emphasis: 'large-scale SI transformation, internal delivery productivity and Devin-powered service offerings',
        entry: 'delivery productivity and modernization at enterprise scale',
        persona: 'Delivery excellence / transformation executive',
        demoLead: 'Devin accelerating delivery inside a real project and packaging it as a service offering',
      }
}

export function defaultSalesPlayInput(lang: Lang): SalesPlayInput {
  return lang === 'ja'
    ? {
        partnerName: 'SHIFT',
        targetAccount: '大手金融機関',
        opportunityType: 'Brownfield',
        useCase: 'レガシーJavaのテスト生成＋Devin Review',
      }
    : {
        partnerName: 'SHIFT',
        targetAccount: 'Large Japanese Financial Institution',
        opportunityType: 'Brownfield',
        useCase: 'Test generation + Devin Review on legacy Java',
      }
}

export function generateSalesPlay(input: SalesPlayInput, lang: Lang = 'en'): SalesPlayOutput {
  const angle = partnerAngle(input.partnerName, lang)
  const isBrown = input.opportunityType === 'Brownfield'
  const ja = lang === 'ja'

  const entryPoint = ja
    ? `${input.targetAccount}において「${angle.entry}」から入る。${angle.emphasis}における${input.partnerName}の信頼が扉を開くため、共同でリードする。`
    : `Enter through ${angle.entry} at ${input.targetAccount}, led jointly with ${input.partnerName}, whose credibility in ${angle.emphasis} opens the door.`

  const targetPersona = ja
    ? `${angle.persona}（テクニカルバイヤー）に加え、${isBrown ? 'モダナイゼーション／保守' : '新製品／生産性'}の予算を持つ決裁者。`
    : `${angle.persona} (technical buyer), plus the economic buyer who owns the ${isBrown ? 'modernization / maintenance' : 'new product / productivity'} budget.`

  const firstMeetingNarrative = ja
    ? `日本のエンタープライズIT市場における顧客自身の現実から切り出す：${
        isBrown
          ? '大規模でミッションクリティカルな資産は変更にコストとリスクがかかり、シニアエンジニアも希少である。'
          : '新しいデジタル製品を、現在のエンジニアリングキャパシティが許すより速く出す必要に迫られている。'
      } ${input.partnerName}＋Cognitionを組み合わせた答えとして位置づける — ${input.partnerName}が${angle.emphasis}を担い、Devinが${
        isBrown ? '既存コードの中で安全に作業する' : '新しいソフトウェアを素早く構築する'
      }自律型エンジニアを提供する。広範なプラットフォームの売り込みではなく、「${input.useCase}」を具体的な最初の一歩として据える。`
    : `Open with the customer's own reality in the Japanese enterprise IT market: ${
        isBrown
          ? 'large, mission-critical estates that are expensive and risky to change, with scarce senior engineers.'
          : 'pressure to ship new digital products faster than current engineering capacity allows.'
      } Position ${input.partnerName} + Cognition as a combined answer — ${input.partnerName} brings ${angle.emphasis}, and Devin provides an autonomous engineer that ${
        isBrown ? 'safely works inside existing code' : 'builds new software quickly'
      }. Anchor on "${input.useCase}" as the concrete first step, not a broad platform pitch.`

  const discoveryQuestions = isBrown
    ? ja
      ? [
          '現在のシステムで、変更が最も遅い／リスクが高いのはどこで、それはなぜですか？',
          '現在の自動テストカバレッジはどの程度で、回帰テストのうち手作業はどれくらいですか？',
          '保守バックログはどのくらいの規模で、エンジニアリングキャパシティにどれだけコストがかかっていますか？',
          '古い言語／フレームワークのバージョン（例：Java、COBOL）で動いているシステムはどれですか？',
          'AIツールの導入方法を左右する、コンプライアンス・監査・セキュリティの制約は何ですか？',
          '限定した範囲で4〜6週間で価値を実証できたら、その結果を誰に見せる必要がありますか？',
        ]
      : [
          'Where is change slowest or riskiest in your current systems, and why?',
          'What is your current automated test coverage, and how much regression testing is manual?',
          'How large is the maintenance backlog, and what does it cost you in engineering capacity?',
          'Which systems are on aging language/framework versions (e.g. Java, COBOL)?',
          'What compliance, audit or security constraints shape how you can adopt AI tooling?',
          'If we proved value on a bounded scope in 4–6 weeks, who would need to see the results?',
        ]
    : ja
      ? [
          '純粋にエンジニアリングキャパシティが原因で止まっている新製品や社内ツールはどれですか？',
          'MVPを数週間早く出せたら、ビジネス上どれだけの価値がありますか？',
          'エンジニアが、差別化にならない作業に時間を費やしているのはどこですか？',
          '新しいソフトウェアが満たすべき品質基準（テスト、レビュー）は何ですか？',
          'この構築を加速するための予算は誰が持ち、どんな実証が必要ですか？',
          '範囲を区切った構築が3〜4週間で成功したら、どのように拡大したいですか？',
        ]
      : [
          'Which new products or internal tools are blocked purely by engineering capacity?',
          'What would shipping an MVP weeks earlier be worth to the business?',
          'Where do your engineers spend time that is not differentiated product work?',
          'What quality bar (tests, review) must new software meet here?',
          'Who owns the budget for accelerating this build, and what proof do they need?',
          'If a scoped build succeeded in 3–4 weeks, how would you want to expand it?',
        ]

  const demoFlow = ja
    ? [
        `${input.targetAccount}のコンテキストと「${input.useCase}」のユースケースを使ってシナリオを設定する。`,
        `${angle.demoLead}を見せる。`,
        isBrown
          ? 'Devinが実際のレガシータスクに取り組む様子を通す：コードを理解し、変更を加え、テストを生成・パスさせる。'
          : 'Devinが範囲を区切った新機能をエンドツーエンドで構築する様子を通す：計画、実装、テスト。',
        'Devin Review／品質ゲートを見せ、スピードだけでなく安全性とコントロールを顧客に示す。',
        '見たものを、次に実施できる範囲を区切ったPoVへとマッピングしてデモを締める。',
      ]
    : [
        `Frame the scenario using ${input.targetAccount}'s context and the "${input.useCase}" use case.`,
        `Show ${angle.demoLead}.`,
        isBrown
          ? 'Walk through Devin working on a real legacy task: understanding the code, making the change, and generating/passing tests.'
          : 'Walk through Devin building a scoped new feature end-to-end: plan, implement, test.',
        'Show Devin Review / quality gates so the customer sees safety and control, not just speed.',
        'Close the demo by mapping what they saw to a bounded PoV they could run next.',
      ]

  const povProposal = isBrown
    ? ja
      ? `既存システムの限定した一部を対象に4〜6週間のPoVを提案し、「${input.useCase}」を計測可能な改善（例：カバレッジ向上、バックログの解消）とともに提供する。${input.partnerName}が共同提供し、Cognitionがスコーピングとフォワードデプロイドエンジニアを提供する。`
      : `Propose a 4–6 week PoV on a bounded slice of existing systems, delivering "${input.useCase}" with measurable improvement (e.g. coverage uplift, backlog cleared). ${input.partnerName} co-delivers; Cognition provides scoping and a forward-deployed engineer.`
    : ja
      ? `範囲を区切った「${input.useCase}」の成果物を構築する3〜4週間のPoVを提案し、実際の要件でスピードと品質を実証する。${input.partnerName}が共同提供する。`
      : `Propose a 3–4 week PoV building a scoped ${input.useCase.toLowerCase()} deliverable, proving speed and quality on a real requirement, with ${input.partnerName} co-delivering.`

  const roiNarrative = isBrown
    ? ja
      ? 'ROIは「取り戻すキャパシティ」と「低減するリスク」で語る：保守・テストに費やすエンジニア工数の削減、より速く安全なリリース、監査に耐える品質の証跡 — 資産全体に波及して積み上がる継続的な価値。'
      : 'Frame ROI as capacity reclaimed and risk reduced: fewer engineer-hours on maintenance/testing, faster and safer releases, and audit-ready quality evidence — recurring value that compounds across the estate.'
    : ja
      ? 'ROIは「市場投入までの時間」と「キャパシティ」で語る：採用や増員なしに、収益や効率を生むソフトウェアを数週間早く出荷し、シニアエンジニアを差別化業務に振り向ける。'
      : 'Frame ROI as time-to-market and capacity: shipping revenue-generating or efficiency-generating software weeks earlier, without hiring, and freeing senior engineers for differentiated work.'

  const objectionHandling = ja
    ? [
        {
          objection: '「これはすでにQA／SIパートナーがいる」',
          response: `Devinは彼らを補完します。${input.partnerName}は${angle.emphasis}のリードのままで、Devinは関係を置き換えるのではなく、彼らのスループットと品質を倍増させます。`,
        },
        {
          objection: '「本番／規制対象のコードをAIに任せて大丈夫か？」',
          response: '導入は範囲を区切り、レビュー可能です：スコープを絞ったPoV、人間の関与（human-in-the-loop）、Devin Reviewと品質ゲート。リスクを管理できるところから始め、信頼が高まるにつれて拡大します。',
        },
        {
          objection: '「うちのシステムはレガシー／複雑すぎる」',
          response: isBrown
            ? 'まさにそこが適所です。Devinは馴染みのないレガシーコードの理解に長けています。まず限定した一部で実証しましょう。'
            : 'グリーンフィールドの構築はレガシーから分離されています。まず素早く価値を実証し、その後により広い資産について議論しましょう。',
        },
        {
          objection: '「今は予算がない」',
          response: 'PoVは範囲を区切った低リスクな取り組みです。その目的は、拡大の予算を決裁者が正当化するために必要な証拠を作ることにあります。',
        },
      ]
    : [
        {
          objection: '"We already have QA / SI partners for this."',
          response: `Devin complements them. ${input.partnerName} stays in the lead on ${angle.emphasis}; Devin multiplies their throughput and quality rather than replacing the relationship.`,
        },
        {
          objection: '"Can we trust AI with our production / regulated code?"',
          response: 'Adoption is bounded and reviewable: scoped PoV, human-in-the-loop, Devin Review and quality gates. We start where risk is controlled and expand as trust builds.',
        },
        {
          objection: '"Our systems are too legacy / complex."',
          response: isBrown
            ? 'That is exactly the fit. Devin excels at understanding unfamiliar legacy code; we prove it on a bounded slice first.'
            : 'The greenfield build stays isolated from legacy; we prove value fast, then discuss the broader estate.',
        },
        {
          objection: '"We do not have budget right now."',
          response: 'The PoV is scoped and low-risk; its purpose is to produce the evidence the economic buyer needs to justify budget for expansion.',
        },
      ]

  const nextStep = ja
    ? `${input.targetAccount}と「${input.useCase}」の範囲を区切ったPoVスコープと成功基準を合意し、ステークホルダーを確認し、${input.partnerName}と共同でキックオフ日を設定する。`
    : `Agree a bounded PoV scope and success criteria for "${input.useCase}" with ${input.targetAccount}, confirm stakeholders, and set the kickoff date jointly with ${input.partnerName}.`

  return {
    entryPoint,
    targetPersona,
    firstMeetingNarrative,
    discoveryQuestions,
    demoFlow,
    povProposal,
    roiNarrative,
    objectionHandling,
    nextStep,
  }
}
