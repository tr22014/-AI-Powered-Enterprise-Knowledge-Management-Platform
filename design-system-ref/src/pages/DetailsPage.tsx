import { useState } from 'react'

export default function DetailsPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [comment, setComment] = useState('')

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1200 }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 20 }}>
        <span style={{ cursor: 'pointer', color: 'var(--color-orange)', fontWeight: 600 }}>Projets</span>
        <span>›</span>
        <span>App Mobile NeoPay</span>
      </div>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: 'var(--color-navy)', margin: 0, letterSpacing: '-0.02em' }}>Application Mobile NeoPay</h1>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(241,154,64,0.12)', color: '#b8640a', borderRadius: 6, padding: '4px 10px', fontSize: 12, fontWeight: 700 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-orange)' }} />
              En cours
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(239,68,68,0.1)', color: '#dc2626', borderRadius: 5, padding: '3px 8px', fontSize: 11, fontWeight: 700 }}>▲ Haute priorité</span>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Client : <strong style={{ color: 'var(--color-navy)' }}>NeoPay SA</strong></span>
            <span style={{ color: 'var(--color-border)' }}>·</span>
            <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Type : <strong style={{ color: 'var(--color-navy)' }}>App Mobile</strong></span>
            <span style={{ color: 'var(--color-border)' }}>·</span>
            <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Budget : <strong style={{ color: 'var(--color-navy)' }}>24 000 €</strong></span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ padding: '9px 18px', background: '#fff', border: '1.5px solid var(--color-border)', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 600, color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}>Exporter</button>
          <button style={{ padding: '9px 18px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)' }}>Modifier</button>
          <button style={{ padding: '9px 18px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>Valider livraison</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--color-border)', marginBottom: 24 }}>
        {[
          { id: 'overview', label: 'Vue d\'ensemble' },
          { id: 'tasks', label: 'Tâches' },
          { id: 'files', label: 'Fichiers' },
          { id: 'billing', label: 'Facturation' },
          { id: 'history', label: 'Historique' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding: '10px 20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
            color: activeTab === tab.id ? 'var(--color-navy)' : 'var(--color-text-muted)',
            borderBottom: `2px solid ${activeTab === tab.id ? 'var(--color-orange)' : 'transparent'}`,
            marginBottom: -2, fontFamily: 'var(--font-body)', transition: 'color 0.15s',
          }}>
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
        {/* Main */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Progress */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '22px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)', marginBottom: 4 }}>Progression globale</div>
                <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>11 sur 24 tâches terminées</div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)' }}>45%</div>
            </div>
            <div style={{ height: 10, background: 'var(--color-bg)', borderRadius: 9999, overflow: 'hidden' }}>
              <div style={{ width: '45%', height: '100%', background: 'var(--color-navy)', borderRadius: 9999 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 16 }}>
              {[
                { label: 'Design', pct: 80, color: '#22c55e' },
                { label: 'Développement', pct: 35, color: 'var(--color-orange)' },
                { label: 'Tests', pct: 10, color: '#f59e0b' },
                { label: 'Déploiement', pct: 0, color: 'var(--color-text-muted)' },
              ].map(phase => (
                <div key={phase.label} style={{ background: 'var(--color-bg)', borderRadius: 10, padding: '12px 14px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 6 }}>{phase.label}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: phase.color }}>{phase.pct}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
            <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)' }}>Tâches en cours</div>
              <button style={{ fontSize: 12, color: 'var(--color-orange)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Voir toutes →</button>
            </div>
            {[
              { task: 'Conception des maquettes onboarding', assignee: 'SM', status: 'done', prio: 'Haute' },
              { task: 'Intégration API paiement Stripe', assignee: 'JD', status: 'doing', prio: 'Haute' },
              { task: 'Design de l\'écran du portefeuille', assignee: 'SM', status: 'doing', prio: 'Normale' },
              { task: 'Tests unitaires authentification', assignee: 'MB', status: 'todo', prio: 'Normale' },
              { task: 'Documentation API interne', assignee: 'JD', status: 'todo', prio: 'Basse' },
            ].map((task, i) => (
              <div key={task.task} style={{ padding: '14px 20px', borderBottom: i < 4 ? '1px solid var(--color-border-light)' : undefined, display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: task.status === 'done' ? 'rgba(34,197,94,0.12)' : task.status === 'doing' ? 'rgba(241,154,64,0.12)' : 'var(--color-bg)', border: `2px solid ${task.status === 'done' ? '#22c55e' : task.status === 'doing' ? 'var(--color-orange)' : 'var(--color-border)'}`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  {task.status === 'done' && <svg width="9" height="7" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  {task.status === 'doing' && <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-orange)' }} />}
                </div>
                <div style={{ flex: 1, fontSize: 13, color: task.status === 'done' ? 'var(--color-text-muted)' : 'var(--color-text-primary)', fontWeight: task.status === 'done' ? 400 : 500, textDecoration: task.status === 'done' ? 'line-through' : 'none' }}>
                  {task.task}
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, color: task.prio === 'Haute' ? '#dc2626' : task.prio === 'Normale' ? 'var(--color-navy)' : 'var(--color-text-muted)' }}>{task.prio}</span>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 10 }}>{task.assignee}</div>
              </div>
            ))}
          </div>

          {/* Comments */}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '20px 22px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)', marginBottom: 16 }}>Commentaires</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 16 }}>
              {[
                { user: 'SM', name: 'Sophie Martin', time: 'Il y a 2h', msg: 'Les maquettes onboarding ont été validées par le client. On peut passer au développement.', color: 'var(--color-navy)' },
                { user: 'JD', name: 'Jean Dupont', time: 'Hier, 16:30', msg: 'L\'intégration Stripe est en cours. Je pense terminer d\'ici vendredi.', color: '#3b82f6' },
                { user: 'MB', name: 'Marc Bouchard', time: 'Hier, 11:00', msg: 'J\'ai documenté l\'API auth. Je commence les tests unitaires lundi.', color: 'var(--color-orange)' },
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{c.user}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 5 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-navy)' }}>{c.name}</span>
                      <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{c.time}</span>
                    </div>
                    <div style={{ background: 'var(--color-bg)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{c.msg}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>SM</div>
              <div style={{ flex: 1, position: 'relative' }}>
                <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Ajouter un commentaire…" style={{ width: '100%', padding: '10px 44px 10px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box', background: 'var(--color-bg)' }} onFocus={e => e.target.style.borderColor = 'var(--color-navy)'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
                <button style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'var(--color-orange)', border: 'none', borderRadius: 6, width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', fontWeight: 700, fontSize: 14 }}>→</button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <InfoCard title="Informations">
            <InfoRow label="Deadline" value="15 Déc 2024" />
            <InfoRow label="Démarré" value="01 Juil 2024" />
            <InfoRow label="Budget total" value="24 000 €" />
            <InfoRow label="Dépensé" value="9 200 €" highlight />
            <InfoRow label="Remaining" value="14 800 €" />
          </InfoCard>
          <InfoCard title="Équipe projet">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Sophie Martin', role: 'Lead Designer', initials: 'SM', color: 'var(--color-navy)' },
                { name: 'Jean Dupont', role: 'Dev Front-end', initials: 'JD', color: '#3b82f6' },
                { name: 'Marc Bouchard', role: 'Dev Back-end', initials: 'MB', color: 'var(--color-orange)' },
              ].map(m => (
                <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11 }}>{m.initials}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{m.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </InfoCard>
          <InfoCard title="Fichiers récents">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { name: 'Maquettes_v2.fig', size: '24 MB', icon: '◈', color: '#8b5cf6' },
                { name: 'Brief_NeoPay.pdf', size: '1.2 MB', icon: '⊟', color: '#ef4444' },
                { name: 'Specs_API.docx', size: '580 KB', icon: '≡', color: '#3b82f6' },
              ].map(f => (
                <div key={f.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--color-bg)', borderRadius: 8, cursor: 'pointer' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 7, background: f.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: f.color, flexShrink: 0 }}>{f.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{f.size}</div>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>↓</span>
                </div>
              ))}
            </div>
          </InfoCard>
          <InfoCard title="Tags">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['Mobile', 'React Native', 'FinTech', 'iOS', 'Android', 'API'].map(tag => (
                <span key={tag} style={{ background: 'rgba(15,39,73,0.07)', color: 'var(--color-navy)', borderRadius: 6, padding: '3px 9px', fontSize: 11, fontWeight: 600 }}>{tag}</span>
              ))}
            </div>
          </InfoCard>
        </div>
      </div>
    </div>
  )
}

function InfoCard({ title, children }: any) {
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '18px 20px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--color-navy)', marginBottom: 14 }}>{title}</div>
      {children}
    </div>
  )
}

function InfoRow({ label, value, highlight }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--color-border-light)' }}>
      <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: highlight ? 'var(--color-orange)' : 'var(--color-navy)' }}>{value}</span>
    </div>
  )
}
