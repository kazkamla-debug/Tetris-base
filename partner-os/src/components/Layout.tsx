import { NavLink, Outlet } from 'react-router-dom'

interface NavEntry {
  to: string
  label: string
  icon: string
  end?: boolean
}

interface NavGroup {
  label: string
  items: NavEntry[]
}

const groups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { to: '/', label: 'Dashboard', icon: '◧', end: true },
      { to: '/plan-90', label: '90-Day Action Plan', icon: '◷' },
    ],
  },
  {
    label: 'Revenue engine',
    items: [
      { to: '/partners', label: 'Partner Profiles', icon: '⬡' },
      { to: '/accounts', label: 'Target Account Plans', icon: '◎' },
    ],
  },
  {
    label: 'Enablement',
    items: [
      { to: '/use-case', label: 'Use Case Generator', icon: '✦' },
      { to: '/sales-play', label: 'Sales Play Generator', icon: '➤' },
    ],
  },
  {
    label: 'Forecast discipline',
    items: [
      { to: '/meeting', label: 'Meeting & Next Actions', icon: '❏' },
      { to: '/forecast', label: 'Forecast Scoring', icon: '▤' },
      { to: '/weekly-review', label: 'Weekly Pipeline Review', icon: '↻' },
    ],
  },
  {
    label: 'Reference',
    items: [{ to: '/concepts', label: 'Concept Guide', icon: '?' }],
  },
]

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="mark">JP</span>
          <div className="title">Partner Operating System</div>
          <div className="subtitle">Devin-powered · Japan</div>
        </div>
        <nav className="sidebar-nav">
          {groups.map((g) => (
            <div key={g.label}>
              <div className="nav-group-label">{g.label}</div>
              {g.items.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  end={it.end}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon">{it.icon}</span>
                  <span>{it.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">Rule-based · client-side · mock data</div>
      </aside>
      <main className="main">
        <div className="main-inner">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
