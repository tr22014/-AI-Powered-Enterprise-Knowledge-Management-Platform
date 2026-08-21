import { useState, useEffect } from 'react'
import DesignSystemPage from './pages/DesignSystemPage'
import ComponentsPage from './pages/ComponentsPage'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import AdminPage from './pages/AdminPage'
import ListPage from './pages/ListPage'
import DetailsPage from './pages/DetailsPage'
import SettingsPage from './pages/SettingsPage'
import NotificationsPage from './pages/NotificationsPage'
import MobilePage from './pages/MobilePage'

const NAV_ITEMS = [
  { id: 'design-system', label: 'Design System', icon: 'system', group: 'Fondations' },
  { id: 'components', label: 'Composants', icon: 'components', group: 'Fondations' },
  { id: 'landing', label: 'Landing Page', icon: 'home', group: 'Écrans UI' },
  { id: 'login', label: 'Connexion', icon: 'lock', group: 'Écrans UI' },
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', group: 'Écrans UI' },
  { id: 'profile', label: 'Profil', icon: 'user', group: 'Écrans UI' },
  { id: 'admin', label: 'Administration', icon: 'admin', group: 'Écrans UI' },
  { id: 'list', label: 'Liste & Filtres', icon: 'list', group: 'Écrans UI' },
  { id: 'details', label: 'Détails', icon: 'detail', group: 'Écrans UI' },
  { id: 'settings', label: 'Paramètres', icon: 'settings', group: 'Écrans UI' },
  { id: 'notifications', label: 'Notifications', icon: 'bell', group: 'Écrans UI' },
  { id: 'mobile', label: 'Mobile', icon: 'mobile', group: 'Écrans UI' },
]

const PAGES: Record<string, React.ComponentType> = {
  'design-system': DesignSystemPage,
  'components': ComponentsPage,
  'landing': LandingPage,
  'login': LoginPage,
  'dashboard': DashboardPage,
  'profile': ProfilePage,
  'admin': AdminPage,
  'list': ListPage,
  'details': DetailsPage,
  'settings': SettingsPage,
  'notifications': NotificationsPage,
  'mobile': MobilePage,
}

const ICON_PATHS: Record<string, string> = {
  system: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  components: 'M5 3h4v4H5zM15 3h4v4h-4zM5 13h4v4H5zM15 13h4v4h-4z',
  home: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  lock: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  dashboard: 'M18 20V10M12 20V4M6 20v-6',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  admin: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  detail: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z',
  bell: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0',
  mobile: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
}

export default function App() {
  const [active, setActive] = useState('design-system')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const PageComponent = PAGES[active]
  const groups = Array.from(new Set(NAV_ITEMS.map(i => i.group)))

  const navigateTo = (id: string) => {
    setActive(id)
    setSidebarOpen(false)
    window.scrollTo(0, 0)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'var(--font-body)' }}>
      {/* Mobile top bar */}
      {isMobile && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: 56, zIndex: 60,
          background: 'var(--color-navy)', display: 'flex', alignItems: 'center',
          padding: '0 16px', justifyContent: 'space-between',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--color-orange)" />
              <path d="M8 16.5L13.5 22L24 11" stroke="#0F2749" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: '#fff', lineHeight: 1 }}>Check</div>
              <div style={{ fontSize: 8, color: 'var(--color-orange)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Créations Digitales</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', borderRadius: 8, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 4, padding: 8 }}>
            <span style={{ display: 'block', width: 18, height: 2, background: sidebarOpen ? 'var(--color-orange)' : '#fff', borderRadius: 2, transform: sidebarOpen ? 'rotate(45deg) translateY(6px)' : 'none', transition: 'all 0.2s' }} />
            <span style={{ display: 'block', width: 18, height: 2, background: '#fff', borderRadius: 2, opacity: sidebarOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
            <span style={{ display: 'block', width: 18, height: 2, background: sidebarOpen ? 'var(--color-orange)' : '#fff', borderRadius: 2, transform: sidebarOpen ? 'rotate(-45deg) translateY(-6px)' : 'none', transition: 'all 0.2s' }} />
          </button>
        </div>
      )}

      {/* Sidebar backdrop (mobile) */}
      {sidebarOpen && isMobile && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 55, backdropFilter: 'blur(2px)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        width: 240,
        background: 'var(--color-navy)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0, bottom: 0,
        left: 0,
        zIndex: 60,
        overflowY: 'auto',
        transition: 'transform 0.25s cubic-bezier(0.4,0,0.2,1)',
        transform: isMobile && !sidebarOpen ? 'translateX(-100%)' : 'translateX(0)',
        scrollbarWidth: 'none',
      }}>
        {/* Logo */}
        <div style={{ padding: '22px 20px 18px', borderBottom: '1px solid rgba(255,255,255,0.07)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="9" fill="var(--color-orange)" />
              <path d="M8 16.5L13.5 22L24 11" stroke="#0F2749" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: '#fff', lineHeight: 1.15 }}>Check</div>
              <div style={{ fontSize: 8.5, color: 'var(--color-orange)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1 }}>Créations Digitales</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '14px 10px' }}>
          {groups.map(group => (
            <div key={group} style={{ marginBottom: 22 }}>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '0 10px', marginBottom: 5 }}>
                {group}
              </div>
              {NAV_ITEMS.filter(i => i.group === group).map(item => {
                const isActive = active === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 9,
                      width: '100%', padding: '7.5px 10px', borderRadius: 9,
                      background: isActive ? 'rgba(241,154,64,0.13)' : 'transparent',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                      color: isActive ? 'var(--color-orange)' : 'rgba(255,255,255,0.6)',
                      fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: isActive ? 600 : 400,
                      transition: 'all 0.13s',
                      borderLeft: isActive ? '2px solid var(--color-orange)' : '2px solid transparent',
                      marginBottom: 1,
                    }}
                    onMouseEnter={e => { if (!isActive) { (e.currentTarget).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget).style.color = '#fff' } }}
                    onMouseLeave={e => { if (!isActive) { (e.currentTarget).style.background = 'transparent'; (e.currentTarget).style.color = 'rgba(255,255,255,0.6)' } }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, opacity: isActive ? 1 : 0.7 }}>
                      <path d={ICON_PATHS[item.icon]} />
                    </svg>
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {/* User profile at bottom */}
        <div style={{ padding: '12px 10px', borderTop: '1px solid rgba(255,255,255,0.07)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 9, cursor: 'pointer', transition: 'background 0.13s' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12, color: 'var(--color-navy)', flexShrink: 0 }}>SM</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Sophie Martin</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Administratrice</div>
            </div>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{
        marginLeft: isMobile ? 0 : 240,
        flex: 1,
        minHeight: '100vh',
        background: 'var(--color-bg)',
        paddingTop: isMobile ? 56 : 0,
        overflowX: 'hidden',
      }}>
        <PageComponent />
      </main>
    </div>
  )
}
