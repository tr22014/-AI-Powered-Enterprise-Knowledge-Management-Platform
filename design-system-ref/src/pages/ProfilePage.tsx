import { useState } from 'react'

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false)
  const [activeTab, setActiveTab] = useState('aperçu')

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1100 }}>
      {/* Cover + Avatar */}
      <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ height: 160, background: 'linear-gradient(135deg, var(--color-navy) 0%, #1a3a6e 60%, #0d2240 100%)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', border: '30px solid rgba(241,154,64,0.1)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: 60, width: 120, height: 120, borderRadius: '50%', border: '20px solid rgba(255,255,255,0.04)' }} />
        </div>
        <div style={{ background: '#fff', padding: '0 32px 24px', borderLeft: '1px solid var(--color-border)', borderRight: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', borderRadius: '0 0 16px 16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
              <div style={{ marginTop: -48, position: 'relative' }}>
                <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: '#fff', border: '4px solid #fff' }}>SM</div>
                <div style={{ position: 'absolute', bottom: 4, right: 4, width: 20, height: 20, borderRadius: '50%', background: '#22c55e', border: '3px solid #fff' }} />
              </div>
              <div style={{ paddingBottom: 4 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: 'var(--color-navy)', margin: '0 0 4px', letterSpacing: '-0.02em' }}>Sophie Martin</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Directrice Artistique · Check Créations Digitales</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(34,197,94,0.1)', color: '#16a34a', borderRadius: 5, padding: '2px 7px', fontSize: 10, fontWeight: 700 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e' }} /> En ligne
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, paddingBottom: 4 }}>
              <button onClick={() => setEditMode(!editMode)} style={{ padding: '9px 18px', background: editMode ? 'var(--color-navy)' : '#fff', border: `1.5px solid ${editMode ? 'var(--color-navy)' : 'var(--color-border)'}`, cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 600, color: editMode ? '#fff' : 'var(--color-navy)', fontFamily: 'var(--font-body)', transition: 'all 0.15s' }}>
                {editMode ? 'Sauvegarder' : '✏ Modifier'}
              </button>
              <button style={{ padding: '9px 18px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>
                Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, background: '#fff', borderRadius: 10, padding: 4, border: '1px solid var(--color-border)', marginBottom: 24, width: 'fit-content' }}>
        {['aperçu', 'projets', 'compétences', 'activité'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '8px 18px', borderRadius: 7, background: activeTab === tab ? 'var(--color-navy)' : 'transparent', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: activeTab === tab ? '#fff' : 'var(--color-text-muted)', fontFamily: 'var(--font-body)', transition: 'all 0.15s', textTransform: 'capitalize' }}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
        {/* Main content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* About */}
          <Card title="À propos">
            {editMode ? (
              <textarea defaultValue="Directrice Artistique avec 8 ans d'expérience en design UI/UX et identité visuelle. Passionnée par la création d'interfaces digitales élégantes et fonctionnelles." style={{ width: '100%', padding: '10px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 14, fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)', resize: 'vertical', minHeight: 80, boxSizing: 'border-box', outline: 'none' }} />
            ) : (
              <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.7, margin: 0 }}>Directrice Artistique avec 8 ans d'expérience en design UI/UX et identité visuelle. Passionnée par la création d'interfaces digitales élégantes et fonctionnelles.</p>
            )}
          </Card>

          {/* Skills */}
          <Card title="Compétences">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { skill: 'UI/UX Design', level: 96 },
                { skill: 'Figma & Prototypage', level: 94 },
                { skill: 'Identité visuelle', level: 90 },
                { skill: 'CSS & HTML', level: 78 },
                { skill: 'Motion Design', level: 65 },
              ].map(s => (
                <div key={s.skill}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)' }}>{s.skill}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-navy)' }}>{s.level}%</span>
                  </div>
                  <div style={{ height: 5, background: 'var(--color-bg)', borderRadius: 9999, overflow: 'hidden' }}>
                    <div style={{ width: `${s.level}%`, height: '100%', background: s.level > 90 ? 'var(--color-navy)' : s.level > 75 ? 'var(--color-orange)' : '#94a3b8', borderRadius: 9999 }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
              {['Figma', 'Adobe Suite', 'Design System', 'Tailwind', 'React', 'Webflow', 'Notion', 'Slack'].map(tag => (
                <span key={tag} style={{ background: 'rgba(15,39,73,0.07)', color: 'var(--color-navy)', borderRadius: 6, padding: '4px 10px', fontSize: 12, fontWeight: 600 }}>{tag}</span>
              ))}
            </div>
          </Card>

          {/* Recent projects */}
          <Card title="Projets récents">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { name: 'Refonte Site Boucherie Martin', role: 'Lead Designer', status: 'Actif', date: 'Sep 2024', pct: 75 },
                { name: 'Design System Check v2.0', role: 'Designer principal', status: 'En cours', date: 'Aoû 2024', pct: 60 },
                { name: 'Identité Café Lumière', role: 'Branding', status: 'Terminé', date: 'Juil 2024', pct: 100 },
              ].map(p => (
                <div key={p.name} style={{ padding: '14px 16px', background: 'var(--color-bg)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-navy)' }}>{p.name}</div>
                    <span style={{ fontSize: 10, fontWeight: 700, background: p.status === 'Terminé' ? 'rgba(34,197,94,0.1)' : p.status === 'Actif' ? 'rgba(15,39,73,0.1)' : 'rgba(241,154,64,0.12)', color: p.status === 'Terminé' ? '#16a34a' : p.status === 'Actif' ? 'var(--color-navy)' : '#b8640a', borderRadius: 5, padding: '2px 7px' }}>{p.status}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 8 }}>{p.role} · {p.date}</div>
                  <div style={{ height: 3, background: '#e2e8f0', borderRadius: 9999 }}>
                    <div style={{ width: `${p.pct}%`, height: '100%', background: p.pct === 100 ? '#22c55e' : 'var(--color-navy)', borderRadius: 9999 }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Informations">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { icon: '📧', label: 'Email', value: 'sophie@check-cd.fr' },
                { icon: '📱', label: 'Téléphone', value: '+33 6 12 34 56 78' },
                { icon: '📍', label: 'Localisation', value: 'Lyon, France' },
                { icon: '🔗', label: 'LinkedIn', value: '/in/sophiemartin' },
                { icon: '🗓', label: 'Depuis', value: 'Mars 2019' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 14 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', fontWeight: 500 }}>{item.label}</div>
                    <div style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Statistiques">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { label: 'Projets', value: '34', icon: '◉' },
                { label: 'Clients', value: '21', icon: '◎' },
                { label: 'Tâches', value: '142', icon: '≡' },
                { label: 'Avis', value: '4.9★', icon: '⊛' },
              ].map(s => (
                <div key={s.label} style={{ background: 'var(--color-bg)', borderRadius: 10, padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 16, color: 'var(--color-orange)', marginBottom: 4 }}>{s.icon}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--color-navy)', marginBottom: 2 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Équipe">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Jean Dupont', role: 'Dev Front-end', initials: 'JD', color: '#3b82f6' },
                { name: 'Alexia Leconte', role: 'Chef de projet', initials: 'AL', color: '#22c55e' },
                { name: 'Marc Bouchard', role: 'Dev Back-end', initials: 'MB', color: 'var(--color-orange)' },
              ].map(m => (
                <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12 }}>{m.initials}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{m.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '20px 22px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-navy)', marginBottom: 16 }}>{title}</div>
      {children}
    </div>
  )
}
