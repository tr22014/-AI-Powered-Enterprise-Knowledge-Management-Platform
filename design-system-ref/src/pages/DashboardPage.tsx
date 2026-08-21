import { useState } from 'react'

const SPARKLINE_PROJECTS = [18, 24, 20, 28, 32, 30, 35, 38, 42, 40, 45, 48]
const SPARKLINE_REVENUE = [28, 35, 30, 42, 45, 40, 52, 58, 54, 62, 68, 72]
const SPARKLINE_CLIENTS = [8, 10, 9, 12, 14, 13, 15, 17, 16, 19, 21, 22]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('semaine')

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{ width: 220, background: '#fff', borderRight: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: 'var(--color-orange)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="17" height="14" viewBox="0 0 20 16" fill="none"><path d="M2 8.5L7.5 14L18 3" stroke="var(--color-navy)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: 'var(--color-navy)' }}>Check</div>
              <div style={{ fontSize: 8, color: 'var(--color-orange)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Créations Digitales</div>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: '12px 8px' }}>
          {[
            { icon: '◉', label: 'Dashboard', active: true },
            { icon: '⊞', label: 'Projets' },
            { icon: '◎', label: 'Clients' },
            { icon: '≡', label: 'Tâches' },
            { icon: '◈', label: 'Designs' },
            { icon: '⊕', label: 'Facturation' },
            { icon: '⊟', label: 'Équipe' },
            { icon: '◌', label: 'Messages', badge: 3 },
            { icon: '⚙', label: 'Paramètres' },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, marginBottom: 2, cursor: 'pointer',
              background: item.active ? 'rgba(15,39,73,0.07)' : 'transparent',
              color: item.active ? 'var(--color-navy)' : 'var(--color-text-secondary)',
              borderLeft: item.active ? '2px solid var(--color-orange)' : '2px solid transparent',
              fontWeight: item.active ? 600 : 400, fontSize: 13,
              transition: 'all 0.15s',
            }}>
              <span style={{ fontSize: 14, color: item.active ? 'var(--color-navy)' : 'var(--color-text-muted)' }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ background: 'var(--color-orange)', color: 'var(--color-navy)', borderRadius: 10, fontSize: 10, fontWeight: 700, padding: '1px 6px' }}>{item.badge}</span>}
            </div>
          ))}
        </nav>
        <div style={{ padding: '12px 8px', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, cursor: 'pointer' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12 }}>SM</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-navy)' }}>Sophie Martin</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '32px 36px', overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: 'var(--color-navy)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>Tableau de bord</h1>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', margin: 0 }}>Bonjour Sophie 👋 — Voici l'aperçu de votre activité</p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 10, padding: '8px 14px', fontSize: 13, color: 'var(--color-text-secondary)' }}>
              📅 Août 2024
            </div>
            <button style={{ padding: '9px 18px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>+ Nouveau projet</button>
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          <KpiCard label="Projets actifs" value="24" trend="+3" up icon="◉" sparkData={SPARKLINE_PROJECTS} color="var(--color-navy)" />
          <KpiCard label="Revenus du mois" value="€48.2k" trend="+18%" up icon="⊕" sparkData={SPARKLINE_REVENUE} color="var(--color-orange)" />
          <KpiCard label="Clients" value="87" trend="+5" up icon="◎" sparkData={SPARKLINE_CLIENTS} color="var(--color-navy)" />
          <KpiCard label="Tâches en retard" value="5" trend="-2" up={false} icon="≡" sparkData={[8,6,7,5,4,6,5,4,3,5,4,5]} color="#ef4444" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Activity chart placeholder */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '22px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)', marginBottom: 2 }}>Revenus & Projets</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Évolution sur l'année 2024</div>
              </div>
              <div style={{ display: 'flex', gap: 4, background: 'var(--color-bg)', borderRadius: 8, padding: 3 }}>
                {['semaine', 'mois', 'année'].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '5px 12px', borderRadius: 6, background: activeTab === tab ? '#fff' : 'transparent', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: activeTab === tab ? 'var(--color-navy)' : 'var(--color-text-muted)', fontFamily: 'var(--font-body)', boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.15s' }}>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <BarChart />
          </div>

          {/* Project status donut */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '22px 24px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)', marginBottom: 4 }}>Statut projets</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 20 }}>Répartition actuelle</div>
            <DonutChart />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>
              {[
                { label: 'Actifs', count: 14, color: 'var(--color-navy)', pct: 58 },
                { label: 'En cours', count: 7, color: 'var(--color-orange)', pct: 29 },
                { label: 'En attente', count: 3, color: '#f59e0b', pct: 13 },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <span style={{ flex: 1, fontSize: 12, color: 'var(--color-text-secondary)' }}>{item.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-primary)' }}>{item.count}</span>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Recent projects */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
            <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-navy)' }}>Projets récents</div>
              <button style={{ fontSize: 12, color: 'var(--color-orange)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Voir tout →</button>
            </div>
            {[
              { name: 'Refonte Site Boucherie', client: 'Martin & Co', status: 'Actif', pct: 75, color: 'var(--color-navy)' },
              { name: 'App Mobile NeoPay', client: 'NeoPay SA', status: 'En cours', pct: 45, color: 'var(--color-orange)' },
              { name: 'Campagne SEO', client: 'Fashion & Co', status: 'En attente', pct: 20, color: '#f59e0b' },
              { name: 'Logo + Charte', client: 'Café Lumière', status: 'Actif', pct: 90, color: 'var(--color-navy)' },
            ].map((p, i) => (
              <div key={p.name} style={{ padding: '14px 20px', borderBottom: i < 3 ? '1px solid var(--color-border-light)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{p.client}</div>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: p.color === 'var(--color-navy)' ? 'rgba(15,39,73,0.08)' : p.color === 'var(--color-orange)' ? 'rgba(241,154,64,0.12)' : 'rgba(245,158,11,0.1)', color: p.color === 'var(--color-navy)' ? 'var(--color-navy)' : p.color === 'var(--color-orange)' ? '#b8640a' : '#b45309', borderRadius: 5, padding: '2px 7px', fontSize: 10, fontWeight: 700 }}>
                    {p.status}
                  </span>
                </div>
                <div style={{ height: 4, background: 'var(--color-bg)', borderRadius: 9999, overflow: 'hidden' }}>
                  <div style={{ width: `${p.pct}%`, height: '100%', background: p.color, borderRadius: 9999 }} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 4, textAlign: 'right' }}>{p.pct}%</div>
              </div>
            ))}
          </div>

          {/* Recent activity */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
            <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-navy)' }}>Activité récente</div>
              <button style={{ fontSize: 12, color: 'var(--color-orange)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Tout voir →</button>
            </div>
            <div style={{ padding: '8px 0' }}>
              {[
                { user: 'SM', name: 'Sophie M.', action: 'a ajouté une maquette', target: 'Projet Boucherie', time: 'il y a 10 min', color: 'var(--color-navy)' },
                { user: 'JD', name: 'Jean D.', action: 'a validé la livraison', target: 'App Mobile NeoPay', time: 'il y a 45 min', color: '#22c55e' },
                { user: 'AL', name: 'Alexia L.', action: 'a créé un ticket', target: 'Campagne SEO', time: 'il y a 2h', color: 'var(--color-orange)' },
                { user: 'MB', name: 'Marc B.', action: 'a commenté', target: 'Charte Café Lumière', time: 'il y a 3h', color: '#3b82f6' },
                { user: 'SM', name: 'Sophie M.', action: 'a envoyé une facture', target: 'Client Fashion & Co', time: 'hier, 16:30', color: 'var(--color-navy)' },
              ].map((a, i) => (
                <div key={i} style={{ padding: '11px 20px', display: 'flex', gap: 12, alignItems: 'flex-start', borderBottom: i < 4 ? '1px solid var(--color-border-light)' : undefined }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11, flexShrink: 0 }}>{a.user}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, color: 'var(--color-text-primary)', lineHeight: 1.5 }}>
                      <span style={{ fontWeight: 600 }}>{a.name}</span>{' '}{a.action}{' '}
                      <span style={{ fontWeight: 600, color: 'var(--color-navy)' }}>{a.target}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function KpiCard({ label, value, trend, up, icon, sparkData, color }: any) {
  const max = Math.max(...sparkData)
  const min = Math.min(...sparkData)
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-secondary)' }}>{label}</div>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: color === 'var(--color-orange)' ? 'rgba(241,154,64,0.1)' : color === '#ef4444' ? 'rgba(239,68,68,0.1)' : 'rgba(15,39,73,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color }}>{icon}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: 'var(--color-navy)', marginBottom: 8 }}>{value}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: up ? 'var(--color-success)' : 'var(--color-error)' }}>{up ? '▲' : '▼'} {trend}</div>
        <Sparkline data={sparkData} max={max} min={min} color={color} />
      </div>
    </div>
  )
}

function Sparkline({ data, max, min, color }: any) {
  const h = 32, w = 80
  const range = max - min || 1
  const pts = data.map((v: number, i: number) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ')
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline points={pts} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

function BarChart() {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
  const rev = [28, 35, 40, 45, 38, 52, 48, 58, 62, 55, 68, 72]
  const proj = [4, 5, 6, 7, 5, 8, 7, 9, 10, 8, 11, 12]
  const maxRev = Math.max(...rev)
  return (
    <div style={{ position: 'relative', height: 160 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 140, paddingBottom: 20 }}>
        {months.map((m, i) => (
          <div key={m} style={{ flex: 1, display: 'flex', gap: 2, alignItems: 'flex-end', position: 'relative' }}>
            <div style={{ flex: 1, background: 'rgba(15,39,73,0.12)', borderRadius: '3px 3px 0 0', height: `${(rev[i] / maxRev) * 100}%`, transition: 'height 0.3s ease' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--color-navy)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(15,39,73,0.12)'}
            />
            <div style={{ flex: 1, background: 'rgba(241,154,64,0.5)', borderRadius: '3px 3px 0 0', height: `${(proj[i] / 12) * 100}%`, transition: 'height 0.3s ease' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--color-orange)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(241,154,64,0.5)'}
            />
            <div style={{ position: 'absolute', bottom: -18, left: '50%', transform: 'translateX(-50%)', fontSize: 9, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>{m}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
        {[['Revenus (k€)', 'rgba(15,39,73,0.3)'], ['Projets', 'rgba(241,154,64,0.6)']].map(([lbl, col]) => (
          <div key={lbl} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 10, background: col as string, borderRadius: 2 }} />
            <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DonutChart() {
  const data = [{ v: 58, color: 'var(--color-navy)' }, { v: 29, color: 'var(--color-orange)' }, { v: 13, color: '#f59e0b' }]
  const r = 44, cx = 56, cy = 56, stroke = 18
  let cumAngle = -90
  const segments = data.map(d => {
    const angle = (d.v / 100) * 360
    const start = cumAngle
    cumAngle += angle
    return { ...d, start, end: cumAngle }
  })
  const arc = (startDeg: number, endDeg: number) => {
    const toRad = (d: number) => (d * Math.PI) / 180
    const x1 = cx + r * Math.cos(toRad(startDeg))
    const y1 = cy + r * Math.sin(toRad(startDeg))
    const x2 = cx + r * Math.cos(toRad(endDeg))
    const y2 = cy + r * Math.sin(toRad(endDeg))
    const large = endDeg - startDeg > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <svg width={112} height={112} viewBox="0 0 112 112">
        {segments.map((s, i) => (
          <path key={i} d={arc(s.start, s.end)} stroke={s.color} strokeWidth={stroke} fill="none" strokeLinecap="butt" />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" style={{ fontSize: 18, fontWeight: 800, fill: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>24</text>
        <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--color-text-muted)', fontFamily: 'var(--font-body)' }}>projets</text>
      </svg>
    </div>
  )
}
