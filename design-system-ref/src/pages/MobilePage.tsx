import { useState } from 'react'

export default function MobilePage() {
  const [activeScreen, setActiveScreen] = useState('dashboard')

  const screens = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'list', label: 'Liste' },
    { id: 'detail', label: 'Détail' },
    { id: 'login', label: 'Connexion' },
  ]

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1100 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 10px', marginBottom: 12 }}>
          <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Responsive</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>Version Mobile</h1>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', margin: 0 }}>Composants et écrans adaptés aux terminaux mobiles. Design cohérent sur toutes les tailles d'écran.</p>
      </div>

      {/* Screen selector */}
      <div style={{ display: 'flex', gap: 4, background: '#fff', border: '1px solid var(--color-border)', borderRadius: 10, padding: 4, marginBottom: 32, width: 'fit-content' }}>
        {screens.map(s => (
          <button key={s.id} onClick={() => setActiveScreen(s.id)} style={{
            padding: '7px 18px', borderRadius: 7, background: activeScreen === s.id ? 'var(--color-navy)' : 'transparent', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: activeScreen === s.id ? '#fff' : 'var(--color-text-muted)', fontFamily: 'var(--font-body)', transition: 'all 0.15s',
          }}>{s.label}</button>
        ))}
      </div>

      {/* Devices showcase */}
      <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start', justifyContent: 'center', flexWrap: 'wrap' }}>
        {/* Phone */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 12, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Mobile · 390px</div>
          <Phone>
            {activeScreen === 'dashboard' && <MobileDashboard />}
            {activeScreen === 'list' && <MobileList />}
            {activeScreen === 'detail' && <MobileDetail />}
            {activeScreen === 'login' && <MobileLogin />}
          </Phone>
        </div>

        {/* Tablet */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 12, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Tablette · 768px</div>
          <Tablet>
            {activeScreen === 'dashboard' && <TabletDashboard />}
            {activeScreen === 'list' && <TabletList />}
            {activeScreen === 'detail' && <TabletDetail />}
            {activeScreen === 'login' && <TabletLogin />}
          </Tablet>
        </div>
      </div>

      {/* Responsive guidelines */}
      <div style={{ marginTop: 48, background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '24px 28px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--color-navy)', marginBottom: 20 }}>Règles Responsive</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {[
            { breakpoint: 'Mobile < 640px', icon: '▭', rules: ['Navigation en barre inférieure', 'Colonnes : 1 par défaut', 'Padding latéral : 16px', 'Boutons pleine largeur', 'Texte min. 14px', 'Cards en liste verticale'] },
            { breakpoint: 'Tablette 640–1024px', icon: '▬', rules: ['Navigation latérale compacte', 'Colonnes : 2 max', 'Padding latéral : 24px', 'Boutons adaptés', 'Grille 2 colonnes', 'Sidebar réduite à 200px'] },
            { breakpoint: 'Desktop > 1024px', icon: '◻', rules: ['Sidebar complète 240px', 'Colonnes : 3–4', 'Padding latéral : 48px', 'Hover states visibles', 'Tooltips activés', 'Tableaux complets'] },
          ].map(bp => (
            <div key={bp.breakpoint} style={{ background: 'var(--color-bg)', borderRadius: 12, padding: '16px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 16, color: 'var(--color-orange)' }}>{bp.icon}</span>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--color-navy)' }}>{bp.breakpoint}</div>
              </div>
              <ul style={{ margin: 0, padding: '0 0 0 18px' }}>
                {bp.rules.map(rule => (
                  <li key={rule} style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>{rule}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: 280, background: '#1a1a2e', borderRadius: 36, padding: '14px 8px 20px', boxShadow: '0 24px 48px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.1)' }}>
      <div style={{ background: '#111', borderRadius: 12, height: 28, marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <div style={{ width: 60, height: 6, background: '#333', borderRadius: 9999 }} />
        <div style={{ width: 8, height: 8, background: '#333', borderRadius: '50%' }} />
      </div>
      <div style={{ borderRadius: 16, overflow: 'hidden', height: 560, overflowY: 'auto' }}>
        {children}
      </div>
    </div>
  )
}

function Tablet({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: 520, background: '#1a1a2e', borderRadius: 28, padding: '12px', boxShadow: '0 24px 48px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.1)' }}>
      <div style={{ borderRadius: 16, overflow: 'hidden', height: 380 }}>
        {children}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
        <div style={{ width: 40, height: 4, background: '#333', borderRadius: 9999 }} />
      </div>
    </div>
  )
}

// ── Mobile screens ───────────────────────────────────────────────────────────

function MobileDashboard() {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100%', fontFamily: 'var(--font-body)' }}>
      {/* Header */}
      <div style={{ background: 'var(--color-navy)', padding: '16px 16px 20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', border: '12px solid rgba(241,154,64,0.15)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 28, height: 28, background: 'var(--color-orange)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="12" viewBox="0 0 20 16" fill="none"><path d="M2 8.5L7.5 14L18 3" stroke="var(--color-navy)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13, color: '#fff' }}>Check</div>
          </div>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12 }}>🔔</div>
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>Bonjour Sophie 👋</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#fff', letterSpacing: '-0.02em' }}>Tableau de bord</div>
      </div>
      {/* KPIs */}
      <div style={{ padding: '14px 12px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { label: 'Projets actifs', value: '24', icon: '◉', trend: '+3' },
          { label: 'Revenus', value: '€48k', icon: '⊕', trend: '+18%' },
          { label: 'Clients', value: '87', icon: '◎', trend: '+5' },
          { label: 'En retard', value: '5', icon: '⏰', trend: '-2' },
        ].map(k => (
          <div key={k.label} style={{ background: '#fff', borderRadius: 10, padding: '12px', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: 18, color: 'var(--color-orange)', marginBottom: 4 }}>{k.icon}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--color-navy)' }}>{k.value}</div>
            <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginBottom: 2 }}>{k.label}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-success)' }}>{k.trend}</div>
          </div>
        ))}
      </div>
      {/* Projects */}
      <div style={{ padding: '14px 12px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--color-navy)', marginBottom: 10 }}>Projets récents</div>
        {[
          { name: 'Refonte Boucherie', pct: 75, color: 'var(--color-navy)' },
          { name: 'App Mobile NeoPay', pct: 45, color: 'var(--color-orange)' },
          { name: 'Campagne SEO Q4', pct: 20, color: '#f59e0b' },
        ].map(p => (
          <div key={p.name} style={{ background: '#fff', borderRadius: 10, padding: '12px 14px', border: '1px solid var(--color-border)', marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)' }}>{p.name}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: p.color }}>{p.pct}%</div>
            </div>
            <div style={{ height: 3, background: 'var(--color-bg)', borderRadius: 9999 }}>
              <div style={{ width: `${p.pct}%`, height: '100%', background: p.color, borderRadius: 9999 }} />
            </div>
          </div>
        ))}
      </div>
      {/* Bottom nav */}
      <div style={{ background: '#fff', borderTop: '1px solid var(--color-border)', padding: '10px 0', display: 'flex', justifyContent: 'space-around' }}>
        {[['◉', 'Dashboard', true], ['⊞', 'Projets', false], ['◌', 'Notifs', false], ['◎', 'Profil', false]].map(([icon, label, active]) => (
          <div key={String(label)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <span style={{ fontSize: 16, color: active ? 'var(--color-orange)' : 'var(--color-text-muted)' }}>{icon}</span>
            <span style={{ fontSize: 9, fontWeight: active ? 700 : 400, color: active ? 'var(--color-navy)' : 'var(--color-text-muted)' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MobileList() {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100%', fontFamily: 'var(--font-body)' }}>
      <div style={{ background: '#fff', padding: '14px 14px 10px', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--color-navy)', marginBottom: 10 }}>Projets</div>
        <div style={{ position: 'relative' }}>
          <input placeholder="Rechercher…" style={{ width: '100%', padding: '8px 12px 8px 32px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: 12, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box', background: 'var(--color-bg)' }} />
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 12, color: 'var(--color-text-muted)' }}>🔍</span>
        </div>
      </div>
      <div style={{ padding: '10px 12px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {['Tous', 'Actif', 'En cours', 'Terminé'].map((f, i) => (
          <span key={f} style={{ padding: '5px 12px', borderRadius: 100, background: i === 0 ? 'var(--color-navy)' : '#fff', color: i === 0 ? '#fff' : 'var(--color-text-muted)', fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap', border: '1px solid var(--color-border)' }}>{f}</span>
        ))}
      </div>
      <div style={{ padding: '0 12px' }}>
        {[
          { name: 'Refonte Boucherie', type: 'Web Design', status: 'Actif', pct: 75 },
          { name: 'App Mobile NeoPay', type: 'App Mobile', status: 'En cours', pct: 45 },
          { name: 'SEO Fashion & Co', type: 'SEO', status: 'En attente', pct: 20 },
        ].map(p => (
          <div key={p.name} style={{ background: '#fff', borderRadius: 10, padding: '14px', border: '1px solid var(--color-border)', marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-navy)' }}>{p.name}</div>
              <span style={{ fontSize: 10, fontWeight: 700, background: 'rgba(241,154,64,0.12)', color: '#b8640a', borderRadius: 4, padding: '2px 6px' }}>{p.status}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 10 }}>{p.type}</div>
            <div style={{ height: 3, background: 'var(--color-bg)', borderRadius: 9999 }}>
              <div style={{ width: `${p.pct}%`, height: '100%', background: 'var(--color-navy)', borderRadius: 9999 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MobileDetail() {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100%', fontFamily: 'var(--font-body)' }}>
      <div style={{ background: 'var(--color-navy)', padding: '14px', color: '#fff' }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>← Projets</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, marginBottom: 6, letterSpacing: '-0.01em' }}>App Mobile NeoPay</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 10, fontWeight: 700, background: 'rgba(241,154,64,0.2)', color: 'var(--color-orange)', borderRadius: 4, padding: '2px 7px' }}>En cours</span>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>Échéance : 15 Déc 2024</span>
        </div>
      </div>
      <div style={{ padding: '12px' }}>
        <div style={{ background: '#fff', borderRadius: 10, padding: '14px', border: '1px solid var(--color-border)', marginBottom: 10 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--color-navy)', marginBottom: 8 }}>Progression · 45%</div>
          <div style={{ height: 6, background: 'var(--color-bg)', borderRadius: 9999, marginBottom: 8 }}>
            <div style={{ width: '45%', height: '100%', background: 'var(--color-navy)', borderRadius: 9999 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {[['Design', 80], ['Dev', 35]].map(([l, v]) => (
              <div key={String(l)} style={{ textAlign: 'center', background: 'var(--color-bg)', borderRadius: 7, padding: '6px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--color-navy)' }}>{v}%</div>
                <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {[
          { task: 'Maquettes onboarding', done: true },
          { task: 'Intégration API Stripe', done: false },
          { task: 'Écran portefeuille', done: false },
        ].map(t => (
          <div key={t.task} style={{ background: '#fff', borderRadius: 8, padding: '10px 12px', border: '1px solid var(--color-border)', marginBottom: 6, display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: t.done ? 'rgba(34,197,94,0.1)' : 'var(--color-bg)', border: `2px solid ${t.done ? '#22c55e' : 'var(--color-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {t.done && <svg width="7" height="5" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            </div>
            <span style={{ fontSize: 12, color: t.done ? 'var(--color-text-muted)' : 'var(--color-text-primary)', fontWeight: 500, textDecoration: t.done ? 'line-through' : 'none' }}>{t.task}</span>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <button style={{ flex: 1, padding: '10px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 8, fontSize: 12, fontWeight: 700, color: '#fff' }}>Modifier</button>
          <button style={{ flex: 1, padding: '10px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 8, fontSize: 12, fontWeight: 700, color: 'var(--color-navy)' }}>Valider</button>
        </div>
      </div>
    </div>
  )
}

function MobileLogin() {
  return (
    <div style={{ background: '#fff', minHeight: '100%', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'var(--color-navy)', padding: '40px 20px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%', border: '16px solid rgba(241,154,64,0.15)' }} />
        <div style={{ width: 52, height: 52, background: 'var(--color-orange)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
          <svg width="28" height="22" viewBox="0 0 20 16" fill="none"><path d="M2 8.5L7.5 14L18 3" stroke="var(--color-navy)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: '#fff', marginBottom: 4 }}>Check</div>
        <div style={{ fontSize: 10, color: 'var(--color-orange)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Créations Digitales</div>
      </div>
      <div style={{ flex: 1, padding: '28px 20px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--color-navy)', marginBottom: 4 }}>Bienvenue</div>
        <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 24 }}>Connectez-vous à votre espace</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input placeholder="Email" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }} />
          <input placeholder="Mot de passe" type="password" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }} />
          <button style={{ padding: '13px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 14, fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>Se connecter →</button>
          <button style={{ padding: '13px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 14, fontWeight: 800, color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>Continuer avec Google</button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: 'var(--color-text-muted)' }}>
          Pas de compte ? <span style={{ color: 'var(--color-orange)', fontWeight: 700 }}>Demander l'accès</span>
        </div>
      </div>
    </div>
  )
}

// ── Tablet screens ───────────────────────────────────────────────────────────

function TabletDashboard() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', height: '100%', background: 'var(--color-bg)', fontFamily: 'var(--font-body)', fontSize: 11 }}>
      <div style={{ background: 'var(--color-navy)', padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 3 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 8px', marginBottom: 8 }}>
          <div style={{ width: 20, height: 20, background: 'var(--color-orange)', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="10" height="8" viewBox="0 0 20 16" fill="none"><path d="M2 8.5L7.5 14L18 3" stroke="var(--color-navy)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 11, color: '#fff' }}>Check</div>
        </div>
        {['◉ Dashboard', '⊞ Projets', '◎ Clients', '◌ Messages', '⚙ Config'].map((item, i) => (
          <div key={item} style={{ padding: '7px 8px', borderRadius: 6, background: i === 0 ? 'rgba(241,154,64,0.15)' : 'transparent', color: i === 0 ? 'var(--color-orange)' : 'rgba(255,255,255,0.6)', borderLeft: i === 0 ? '2px solid var(--color-orange)' : '2px solid transparent', fontWeight: i === 0 ? 700 : 400, fontSize: 11 }}>{item}</div>
        ))}
      </div>
      <div style={{ padding: '12px', overflowY: 'auto' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: 'var(--color-navy)', marginBottom: 10 }}>Dashboard</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
          {[['24', 'Projets', '◉'], ['€48k', 'Revenus', '⊕']].map(([val, lbl, icon]) => (
            <div key={lbl} style={{ background: '#fff', borderRadius: 8, padding: '10px', border: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: 14, color: 'var(--color-orange)', marginBottom: 4 }}>{icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--color-navy)' }}>{val}</div>
              <div style={{ fontSize: 9, color: 'var(--color-text-muted)' }}>{lbl}</div>
            </div>
          ))}
        </div>
        <div style={{ background: '#fff', borderRadius: 8, padding: '10px', border: '1px solid var(--color-border)', marginBottom: 8 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, color: 'var(--color-navy)', marginBottom: 8 }}>Projets récents</div>
          {[['Boucherie Martin', 75], ['NeoPay App', 45]].map(([name, pct]) => (
            <div key={String(name)} style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 3 }}>
                <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>{name}</span>
                <span style={{ color: 'var(--color-navy)', fontWeight: 700 }}>{pct}%</span>
              </div>
              <div style={{ height: 3, background: 'var(--color-bg)', borderRadius: 9999 }}>
                <div style={{ width: `${pct}%`, height: '100%', background: 'var(--color-navy)', borderRadius: 9999 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TabletList() {
  return (
    <div style={{ background: '#fff', height: '100%', fontFamily: 'var(--font-body)', padding: '14px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: 'var(--color-navy)', marginBottom: 10 }}>Projets (6)</div>
      <input placeholder="Rechercher…" style={{ width: '100%', padding: '7px 10px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: 11, marginBottom: 10, boxSizing: 'border-box', outline: 'none', fontFamily: 'var(--font-body)' }} />
      {[['Boucherie', 'Web', 'Actif', 75], ['NeoPay', 'Mobile', 'En cours', 45], ['Fashion SEO', 'SEO', 'Attente', 20]].map(([name, type, status, pct]) => (
        <div key={String(name)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: '1px solid var(--color-border-light)' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-navy)', marginBottom: 2 }}>{name}</div>
            <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{type}</div>
          </div>
          <span style={{ fontSize: 9, fontWeight: 700, background: 'rgba(241,154,64,0.1)', color: '#b8640a', borderRadius: 4, padding: '2px 6px' }}>{status}</span>
          <div style={{ width: 60 }}>
            <div style={{ height: 3, background: 'var(--color-bg)', borderRadius: 9999 }}>
              <div style={{ width: `${pct}%`, height: '100%', background: 'var(--color-navy)', borderRadius: 9999 }} />
            </div>
            <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginTop: 2, textAlign: 'right' }}>{pct}%</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function TabletDetail() {
  return (
    <div style={{ background: 'var(--color-bg)', height: '100%', fontFamily: 'var(--font-body)', display: 'grid', gridTemplateColumns: '1fr 140px' }}>
      <div style={{ padding: '14px', overflowY: 'auto' }}>
        <div style={{ fontSize: 10, color: 'var(--color-orange)', fontWeight: 600, marginBottom: 6 }}>← Projets</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: 'var(--color-navy)', marginBottom: 6 }}>App Mobile NeoPay</div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
          <span style={{ fontSize: 9, fontWeight: 700, background: 'rgba(241,154,64,0.12)', color: '#b8640a', borderRadius: 4, padding: '2px 7px' }}>En cours</span>
          <span style={{ fontSize: 9, fontWeight: 700, background: 'rgba(239,68,68,0.1)', color: '#dc2626', borderRadius: 4, padding: '2px 7px' }}>▲ Haute</span>
        </div>
        <div style={{ background: '#fff', borderRadius: 8, padding: '10px', border: '1px solid var(--color-border)', marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 6 }}>
            <span style={{ fontWeight: 600, color: 'var(--color-navy)' }}>Progression</span>
            <span style={{ fontWeight: 800, color: 'var(--color-navy)' }}>45%</span>
          </div>
          <div style={{ height: 4, background: 'var(--color-bg)', borderRadius: 9999 }}>
            <div style={{ width: '45%', height: '100%', background: 'var(--color-navy)', borderRadius: 9999 }} />
          </div>
        </div>
        {['Maquettes onboarding ✓', 'Intégration API Stripe…', 'Design portefeuille…'].map((t, i) => (
          <div key={t} style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--color-border-light)' }}>
            <div style={{ width: 13, height: 13, borderRadius: '50%', background: i === 0 ? 'rgba(34,197,94,0.12)' : 'var(--color-bg)', border: `1.5px solid ${i === 0 ? '#22c55e' : 'var(--color-border)'}`, flexShrink: 0 }} />
            <span style={{ fontSize: 10, color: 'var(--color-text-primary)' }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ background: '#fff', padding: '14px 10px', borderLeft: '1px solid var(--color-border)' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-navy)', marginBottom: 10 }}>Infos</div>
        {[['Budget', '24 000 €'], ['Échéance', '15 Déc'], ['Client', 'NeoPay SA']].map(([k, v]) => (
          <div key={k} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 9, color: 'var(--color-text-muted)' }}>{k}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-navy)' }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TabletLogin() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>
      <div style={{ background: 'var(--color-navy)', padding: '24px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%', border: '16px solid rgba(241,154,64,0.12)' }} />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ width: 28, height: 28, background: 'var(--color-orange)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="11" viewBox="0 0 20 16" fill="none"><path d="M2 8.5L7.5 14L18 3" stroke="var(--color-navy)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13, color: '#fff' }}>Check</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: '#fff', lineHeight: 1.4, marginBottom: 10 }}>"Résultats au-delà de nos attentes."</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>Marie Bonnet · Directrice Marketing</div>
        </div>
      </div>
      <div style={{ background: '#fff', padding: '24px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--color-navy)', marginBottom: 4 }}>Bienvenue</div>
        <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 16 }}>Connectez-vous à votre espace</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input placeholder="Email" style={{ padding: '8px 10px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: 11, fontFamily: 'var(--font-body)', outline: 'none' }} />
          <input placeholder="Mot de passe" type="password" style={{ padding: '8px 10px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: 11, fontFamily: 'var(--font-body)', outline: 'none' }} />
          <button style={{ padding: '9px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 8, fontSize: 11, fontWeight: 700, color: '#fff' }}>Se connecter →</button>
          <button style={{ padding: '9px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 8, fontSize: 11, fontWeight: 700, color: 'var(--color-navy)' }}>Google</button>
        </div>
      </div>
    </div>
  )
}
