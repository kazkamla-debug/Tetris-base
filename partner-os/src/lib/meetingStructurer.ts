import type { Lang } from '../i18n/core'

export interface MeetingStructured {
  meetingSummary: string
  opportunityIdentified: string
  useCase: string
  partnerRole: string
  accountDirectorRole: string
  technicalTeamRole: string
  nextAction: string
  owner: string
  dueDate: string
  risk: string
  forecastConfidence: 'High' | 'Medium' | 'Low'
  sourcingClassification: 'Partner-sourced' | 'Partner-influenced'
}

const has = (text: string, ...keywords: string[]): boolean => {
  const t = text.toLowerCase()
  return keywords.some((k) => t.includes(k.toLowerCase()))
}

const pick = (lang: Lang, en: string, ja: string): string => (lang === 'ja' ? ja : en)

export function structureMeeting(note: string, lang: Lang = 'en'): MeetingStructured {
  const t = note.toLowerCase()

  const partnerName = has(t, 'shift')
    ? 'SHIFT'
    : has(t, 'uls')
      ? 'ULS'
      : has(t, 'ctc', 'itochu', '伊藤忠')
        ? 'CTC'
        : has(t, 'ntt data', 'nttdata')
          ? 'NTT DATA'
          : has(t, 'fujitsu', '富士通')
            ? 'Fujitsu'
            : pick(lang, 'the partner', 'パートナー')

  // Detect the dominant use case from keywords.
  let useCase = pick(lang, 'Devin developer productivity', 'Devinによる開発者生産性')
  if (has(t, 'cobol', 'mainframe', 'メインフレーム'))
    useCase = pick(lang, 'COBOL-to-Java migration preparation', 'COBOL-to-Java移行準備')
  else if (has(t, 'test', 'coverage', 'qa', 'regression', 'devin review', 'テスト', 'カバレッジ', '回帰', '品質'))
    useCase = pick(lang, 'Test generation + Devin Review on legacy code', 'レガシーコードのテスト生成＋Devin Review')
  else if (has(t, 'security', 'vulnerab', 'セキュリティ', '脆弱'))
    useCase = pick(lang, 'Security remediation', 'セキュリティ改修')
  else if (has(t, 'legacy', 'java', 'レガシー') && has(t, 'upgrade', 'version', 'アップグレード', 'バージョン'))
    useCase = pick(lang, 'Java version upgrade support', 'Javaバージョンアップ支援')
  else if (has(t, 'legacy', 'maintenance', 'backlog', 'レガシー', '保守', 'バックログ'))
    useCase = pick(lang, 'Legacy understanding + maintenance backlog reduction', 'レガシー理解＋保守バックログ削減')
  else if (has(t, 'modern', 'refactor', 'monolith', 'モダナイ', 'リファクタ', 'モノリス'))
    useCase = pick(lang, 'Modernization preparation', 'モダナイゼーション準備')
  else if (has(t, 'mvp', 'prototype', 'internal tool', 'greenfield', 'プロトタイプ', '社内ツール', 'グリーンフィールド'))
    useCase = pick(lang, 'Greenfield MVP / internal tool development', 'グリーンフィールドのMVP／社内ツール開発')

  const legacyJava = has(t, 'legacy', 'java', 'レガシー')
  const opportunityIdentified = legacyJava
    ? pick(
        lang,
        'Improve quality and reduce risk on a legacy Java estate via a bounded Devin PoV.',
        '範囲を区切ったDevin PoVを通じて、レガシーJava資産の品質を高めリスクを下げる。',
      )
    : has(t, 'cobol')
      ? pick(
          lang,
          'Prepare a large COBOL estate for migration to Java with Devin.',
          'Devinで大規模なCOBOL資産のJavaへの移行を準備する。',
        )
      : pick(
          lang,
          'Accelerate delivery / productivity with a scoped Devin PoV.',
          '範囲を区切ったDevin PoVでデリバリー／生産性を加速する。',
        )

  const sourcingClassification: MeetingStructured['sourcingClassification'] = has(
    t,
    'partner proposed',
    'shift proposed',
    'proposed using',
    'partner brought',
    'partner introduced',
    'sourced',
    'を提案',
    'から提案',
    '提案した',
  )
    ? 'Partner-sourced'
    : 'Partner-influenced'

  let score = 0
  if (has(t, 'pain', 'slow', 'risky', 'low', 'backlog', 'audit', '課題', '遅', 'リスク', 'バックログ', '監査')) score += 1
  if (has(t, 'budget', 'economic buyer', 'head of', '予算', '決裁', '責任者')) score += 1
  if (has(t, 'scope', 'pov', 'modules', 'success', 'スコープ', 'モジュール', '成功')) score += 1
  if (has(t, 'action', 'next week', 'agreed', 'kickoff', 'アクション', '翌週', '合意', 'キックオフ')) score += 1
  if (has(t, 'interested', 'very interested', 'positive', '関心', '前向き')) score += 1
  const forecastConfidence: MeetingStructured['forecastConfidence'] = score >= 4 ? 'High' : score >= 2 ? 'Medium' : 'Low'

  const risk = has(t, 'security', 'compliance', 'audit', 'セキュリティ', 'コンプライアンス', '監査')
    ? pick(
        lang,
        'Security / compliance review must clear before the PoV can start.',
        'PoV開始前にセキュリティ／コンプライアンスのレビューを通す必要がある。',
      )
    : has(t, 'budget', '予算')
      ? pick(lang, 'Budget confirmation dependent on PoV results.', '予算の確定はPoVの結果次第。')
      : has(t, 'bandwidth', 'peak', '繁忙', '余力')
        ? pick(lang, 'Customer team bandwidth may delay the PoV.', '顧客チームの稼働余力がPoVを遅らせる可能性。')
        : pick(lang, 'Timeline and stakeholder alignment risk.', 'スケジュールとステークホルダー調整のリスク。')

  const dueMatch = note.match(/by\s+(end of next week|next week|[A-Za-z]+ \d{1,2}|\d{4}-\d{2}-\d{2})/i)
  const jaDue = /翌週末|来週末|翌週|来週/.exec(note)
  const dueDate = dueMatch
    ? capitalize(dueMatch[1])
    : lang === 'ja'
      ? jaDue
        ? jaDue[0]
        : '翌週末'
      : 'End of next week'

  const meetingSummary =
    pick(
      lang,
      `Met with ${partnerName} and the customer to discuss a Devin opportunity. `,
      `${partnerName}および顧客とDevin案件について打ち合わせた。`,
    ) +
    (legacyJava
      ? pick(
          lang,
          'The customer has a legacy estate with quality/coverage gaps and wants safer, faster releases. ',
          '顧客は品質・カバレッジに課題のあるレガシー資産を抱えており、より安全で速いリリースを望んでいる。',
        )
      : pick(lang, 'The customer wants to accelerate delivery. ', '顧客はデリバリーの加速を望んでいる。')) +
    pick(
      lang,
      `${partnerName} is positioned to co-lead, and both sides agreed to move toward a bounded PoV.`,
      `${partnerName}が共同リードとして位置づけられ、双方は範囲を区切ったPoVへ進めることで合意した。`,
    )

  return {
    meetingSummary,
    opportunityIdentified,
    useCase,
    partnerRole: pick(
      lang,
      `${partnerName} leads customer relationship, domain framing and co-delivery (e.g. QA governance / safe-adoption or engineering change management).`,
      `${partnerName}が顧客との関係、ドメインのフレーミング、共同提供（例：QAガバナンス／安全導入、またはエンジニアリングのチェンジマネジメント）を主導する。`,
    ),
    accountDirectorRole: pick(
      lang,
      'Account Director owns the economic buyer relationship, commercial framing and forecast, and keeps the interlock aligned.',
      'アカウントディレクターが決裁者との関係、商談フレーミング、フォーキャストを担い、インターロックを揃え続ける。',
    ),
    technicalTeamRole: pick(
      lang,
      'Cognition technical team / forward-deployed engineer scopes the repositories, defines the baseline and executes the PoV.',
      'Cognitionの技術チーム／フォワードデプロイドエンジニアがリポジトリのスコープを設定し、ベースラインを定義し、PoVを実行する。',
    ),
    nextAction: has(t, 'scope', 'スコープ')
      ? pick(
          lang,
          'Finalize the joint PoV scope and success criteria with the partner and customer.',
          'パートナーおよび顧客と、共同PoVのスコープと成功基準を確定する。',
        )
      : pick(
          lang,
          'Confirm next-step meeting and PoV scoping with the partner and customer.',
          'パートナーおよび顧客と、次回の打ち合わせとPoVスコーピングを確認する。',
        ),
    owner: pick(
      lang,
      `Account Director (Cognition) + ${partnerName} champion`,
      `アカウントディレクター（Cognition）＋${partnerName}のチャンピオン`,
    ),
    dueDate,
    risk,
    forecastConfidence,
    sourcingClassification,
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
