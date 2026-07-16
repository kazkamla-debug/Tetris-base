import { NavLink, Outlet } from 'react-router-dom'
import { useI18n } from '../i18n/core'
import type { ui } from '../i18n/ui'

type UIKey = keyof typeof ui

interface NavEntry {
  to: string
  labelKey: UIKey
  icon: string
  end?: boolean
}

interface NavGroup {
  labelKey: UIKey
  items: NavEntry[]
}

const groups: NavGroup[] = [
  {
    labelKey: 'nav.group.overview',
    items: [
      { to: '/', labelKey: 'nav.dashboard', icon: '◧', end: true },
      { to: '/plan-90', labelKey: 'nav.plan90', icon: '◷' },
    ],
  },
  {
    labelKey: 'nav.group.revenue',
    items: [
      { to: '/partners', labelKey: 'nav.partners', icon: '⬡' },
      { to: '/accounts', labelKey: 'nav.accounts', icon: '◎' },
    ],
  },
  {
    labelKey: 'nav.group.enablement',
    items: [
      { to: '/use-case', labelKey: 'nav.useCase', icon: '✦' },
      { to: '/sales-play', labelKey: 'nav.salesPlay', icon: '➤' },
    ],
  },
  {
    labelKey: 'nav.group.forecast',
    items: [
      { to: '/meeting', labelKey: 'nav.meeting', icon: '❏' },
      { to: '/forecast', labelKey: 'nav.forecastScoring', icon: '▤' },
      { to: '/weekly-review', labelKey: 'nav.weekly', icon: '↻' },
    ],
  },
  {
    labelKey: 'nav.group.reference',
    items: [{ to: '/concepts', labelKey: 'nav.concepts', icon: '?' }],
  },
]

export default function Layout() {
  const { t, lang, setLang } = useI18n()
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="mark">JP</span>
          <div className="title">{t('brand.title')}</div>
          <div className="subtitle">{t('brand.subtitle')}</div>
        </div>
        <div className="lang-switch" role="group" aria-label={t('lang.label')}>
          <button
            type="button"
            className={`lang-btn ${lang === 'ja' ? 'active' : ''}`}
            aria-pressed={lang === 'ja'}
            onClick={() => setLang('ja')}
          >
            日本語
          </button>
          <button
            type="button"
            className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
          >
            EN
          </button>
        </div>
        <nav className="sidebar-nav">
          {groups.map((g) => (
            <div key={g.labelKey}>
              <div className="nav-group-label">{t(g.labelKey)}</div>
              {g.items.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  end={it.end}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon">{it.icon}</span>
                  <span>{t(it.labelKey)}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">{t('brand.footer')}</div>
      </aside>
      <main className="main">
        <div className="main-inner">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
