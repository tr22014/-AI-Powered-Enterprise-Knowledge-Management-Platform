import { useState } from 'react'

export default function AdminPage() {
  const [selected, setSelected] = useState<string[]>([])

  const users = [
    { id: '1', name: 'Sophie Martin', email: 'sophie@check-cd.fr', role: 'Admin', status: 'Actif', lastSeen: "Aujourd'hui", projects: 14, initials: 'SM', color: 'var(--color-navy)' },
    { id: '2', name: 'Jean Dupont', email: 'jean@check-cd.fr', role: 'Éditeur', status: 'Actif', lastSeen: 'Il y a 2h', projects: 8, initials: 'JD', color: '#3b82f6' },
    { id: '3', name: 'Alexia Leconte', email: 'alexia@check-cd.fr', role: 'Gestionnaire', status: 'Actif', lastSeen: 'Hier', projects: 11, initials: 'AL', color: '#22c55e' },
    { id: '4', name: 'Marc Bouchard', email: 'marc@check-cd.fr', role: 'Éditeur', status: 'Inactif', lastSeen: 'Il y a 5j', projects: 3, initials: 'MB', color: 'var(--color-orange)' },
    { id: '5', name: 'Lucie Bernard', email: 'lucie@check-cd.fr', role: 'Lecteur', status: 'En attente', lastSeen: 'Jamais', projects: 0, initials: 'LB', color: '#8b5cf6' },
  ]

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  const allSelected = selected.length === users.length
  const toggleAll = () => setSelected(allSelected ? [] : users.map(u => u.id))

  const statusColor = (s: string) => s === 'Actif' ? { bg: 'rgba(34,197,94,0.1)', color: '#16a34a' } : s === 'Inactif' ? { bg: 'rgba(100,116,139,0.1)', color: 'var(--color-text-secondary)' } : { bg: 'rgba(245,158,11,0.1)', color: '#b45309' }
  const roleColor = (r: string) => r === 'Admin' ? { bg: 'rgba(15,39,73,0.1)', color: 'var(--color-navy)' } : r === 'Gestionnaire' ? { bg: 'rgba(59,130,246,0.1)', color: '#2563eb' } : r === 'Éditeur' ? { bg: 'rgba(241,154,64,0.12)', color: '#b8640a' } : { bg: 'rgba(100,116,139,0.1)', color: 'var(--color-text-secondary)' }

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1200 }}>
      <PageHeader badge="Administration" title="Gestion des utilisateurs" subtitle="Gérez les accès, rôles et permissions de tous les membres de votre équipe." />

      {/* Stat row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { label: 'Utilisateurs total', value: '5', icon: '◎', color: 'var(--color-navy)' },
          { label: 'Actifs', value: '3', icon: '⊛', color: '#22c55e' },
          { label: 'Invitations en attente', value: '1', icon: '◌', color: 'var(--color-orange)' },
          { label: 'Administrateurs', value: '1', icon: '⊟', color: '#8b5cf6' },
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--color-border)', padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: s.color === 'var(--color-navy)' ? 'rgba(15,39,73,0.08)' : s.color === '#22c55e' ? 'rgba(34,197,94,0.1)' : s.color === 'var(--color-orange)' ? 'rgba(241,154,64,0.12)' : 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: s.color }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--color-navy)' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
        {/* Toolbar */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}>
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input placeholder="Rechercher un utilisateur…" style={{ padding: '8px 12px 8px 34px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, width: 220, fontFamily: 'var(--font-body)', outline: 'none', background: 'var(--color-bg)' }} onFocus={e => e.target.style.borderColor = 'var(--color-navy)'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
            </div>
            <select style={{ padding: '8px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, background: 'var(--color-bg)', fontFamily: 'var(--font-body)', outline: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
              <option>Tous les rôles</option>
              <option>Admin</option>
              <option>Gestionnaire</option>
              <option>Éditeur</option>
            </select>
            <select style={{ padding: '8px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, background: 'var(--color-bg)', fontFamily: 'var(--font-body)', outline: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
              <option>Tous les statuts</option>
              <option>Actif</option>
              <option>Inactif</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {selected.length > 0 && (
              <button style={{ padding: '8px 16px', background: 'rgba(239,68,68,0.08)', border: '1.5px solid rgba(239,68,68,0.3)', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 600, color: '#dc2626', fontFamily: 'var(--font-body)' }}>
                Supprimer ({selected.length})
              </button>
            )}
            <button style={{ padding: '8px 18px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>+ Inviter un membre</button>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg)' }}>
              <th style={{ padding: '10px 16px', width: 40 }}>
                <div onClick={toggleAll} style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${allSelected ? 'var(--color-navy)' : 'var(--color-border)'}`, background: allSelected ? 'var(--color-navy)' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {allSelected && <svg width="8" height="6" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
              </th>
              {['Utilisateur', 'Rôle', 'Statut', 'Dernière activité', 'Projets', 'Actions'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', letterSpacing: '0.05em', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => {
              const sc = statusColor(user.status)
              const rc = roleColor(user.role)
              const sel = selected.includes(user.id)
              return (
                <tr key={user.id} style={{ borderBottom: i < users.length - 1 ? '1px solid var(--color-border-light)' : undefined, background: sel ? 'rgba(15,39,73,0.03)' : undefined, transition: 'background 0.1s' }} onMouseEnter={e => { if (!sel) (e.currentTarget as HTMLElement).style.background = '#fafbfc' }} onMouseLeave={e => { if (!sel) (e.currentTarget as HTMLElement).style.background = '' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div onClick={() => toggleSelect(user.id)} style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${sel ? 'var(--color-navy)' : 'var(--color-border)'}`, background: sel ? 'var(--color-navy)' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {sel && <svg width="8" height="6" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: user.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12 }}>{user.initials}</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ background: rc.bg, color: rc.color, borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 700 }}>{user.role}</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: sc.color, flexShrink: 0 }} />
                      <span style={{ background: sc.bg, color: sc.color, borderRadius: 5, padding: '2px 7px', fontSize: 11, fontWeight: 600 }}>{user.status}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--color-text-secondary)' }}>{user.lastSeen}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--color-navy)' }}>{user.projects}</span>
                    <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginLeft: 4 }}>projets</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={{ padding: '5px 12px', background: 'var(--color-bg)', border: '1px solid var(--color-border)', cursor: 'pointer', borderRadius: 8, fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}>Éditer</button>
                      <button style={{ padding: '5px 12px', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#dc2626', fontFamily: 'var(--font-body)' }}>×</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>Affichage de 1–5 sur 5 utilisateurs</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {['‹', '1', '›'].map((p, i) => (
              <button key={i} style={{ width: 30, height: 30, borderRadius: 7, background: p === '1' ? 'var(--color-navy)' : '#fff', border: `1px solid ${p === '1' ? 'var(--color-navy)' : 'var(--color-border)'}`, cursor: 'pointer', fontSize: 13, fontWeight: p === '1' ? 700 : 500, color: p === '1' ? '#fff' : 'var(--color-text-secondary)' }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Permissions */}
      <div style={{ marginTop: 24, background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)' }}>Matrice des permissions</div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg)' }}>
                <th style={{ padding: '10px 20px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', borderBottom: '1px solid var(--color-border)' }}>Fonctionnalité</th>
                {['Admin', 'Gestionnaire', 'Éditeur', 'Lecteur'].map(r => (
                  <th key={r} style={{ padding: '10px 20px', textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', borderBottom: '1px solid var(--color-border)' }}>{r}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Gestion des projets', true, true, true, false],
                ['Gestion des utilisateurs', true, false, false, false],
                ['Accès à la facturation', true, true, false, false],
                ['Modifier les paramètres', true, false, false, false],
                ['Créer des contenus', true, true, true, false],
                ['Consulter les rapports', true, true, true, true],
                ['Exporter les données', true, true, false, false],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--color-border-light)' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#fafbfc'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = ''}>
                  <td style={{ padding: '12px 20px', fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)' }}>{row[0] as string}</td>
                  {(row.slice(1) as boolean[]).map((allowed, j) => (
                    <td key={j} style={{ padding: '12px 20px', textAlign: 'center' }}>
                      {allowed ? (
                        <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(34,197,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      ) : (
                        <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: 12, color: '#dc2626', fontWeight: 700 }}>–</div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function PageHeader({ badge, title, subtitle }: any) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 10px', marginBottom: 12 }}>
        <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{badge}</span>
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>{title}</h1>
      <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', maxWidth: 560, lineHeight: 1.6, margin: 0 }}>{subtitle}</p>
    </div>
  )
}
