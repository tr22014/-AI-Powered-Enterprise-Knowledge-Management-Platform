import { useState } from 'react'

const PROJECTS = [
  { id: 1, name: 'Refonte Site Boucherie Martin', client: 'Boucherie Martin', type: 'Web Design', status: 'Actif', budget: 8500, date: '30 Sep 2024', tags: ['Design', 'Dev'], pct: 75, priority: 'Haute' },
  { id: 2, name: 'Application Mobile NeoPay', client: 'NeoPay SA', type: 'App Mobile', status: 'En cours', budget: 24000, date: '15 Déc 2024', tags: ['Mobile', 'Dev'], pct: 45, priority: 'Haute' },
  { id: 3, name: 'Campagne SEO Q4', client: 'Fashion & Co', type: 'SEO', status: 'En attente', budget: 3200, date: '01 Oct 2024', tags: ['SEO', 'Marketing'], pct: 20, priority: 'Normale' },
  { id: 4, name: 'Identité Visuelle Café Lumière', client: 'Café Lumière', type: 'Branding', status: 'Terminé', budget: 4800, date: '12 Aoû 2024', tags: ['Branding'], pct: 100, priority: 'Normale' },
  { id: 5, name: 'Design System Check v2', client: 'Interne', type: 'Design System', status: 'Actif', budget: 0, date: '01 Jan 2025', tags: ['Design', 'Dev'], pct: 60, priority: 'Basse' },
  { id: 6, name: 'E-commerce Maison Forêt', client: 'Maison Forêt', type: 'E-commerce', status: 'En cours', budget: 15500, date: '28 Nov 2024', tags: ['E-commerce', 'Dev'], pct: 35, priority: 'Haute' },
]

export default function ListPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Tous')
  const [typeFilter, setTypeFilter] = useState('Tous')
  const [sortBy, setSortBy] = useState('name')
  const [view, setView] = useState<'grid' | 'list'>('list')

  const statuses = ['Tous', 'Actif', 'En cours', 'En attente', 'Terminé']
  const types = ['Tous', 'Web Design', 'App Mobile', 'SEO', 'Branding', 'Design System', 'E-commerce']

  const filtered = PROJECTS.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.client.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter !== 'Tous' && p.status !== statusFilter) return false
    if (typeFilter !== 'Tous' && p.type !== typeFilter) return false
    return true
  }).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'budget') return b.budget - a.budget
    if (sortBy === 'date') return a.date.localeCompare(b.date)
    return 0
  })

  const statusConfig: Record<string, any> = {
    'Actif': { bg: 'rgba(15,39,73,0.08)', color: 'var(--color-navy)', dot: 'var(--color-navy)' },
    'En cours': { bg: 'rgba(241,154,64,0.12)', color: '#b8640a', dot: 'var(--color-orange)' },
    'En attente': { bg: 'rgba(245,158,11,0.1)', color: '#b45309', dot: '#f59e0b' },
    'Terminé': { bg: 'rgba(34,197,94,0.1)', color: '#16a34a', dot: '#22c55e' },
  }

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1200 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 10px', marginBottom: 12 }}>
            <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Projets</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>Liste des projets</h1>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', margin: 0 }}>{filtered.length} projet{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}</p>
        </div>
        <button style={{ padding: '10px 20px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'var(--font-display)' }}>+ Nouveau projet</button>
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '16px 20px', marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}>
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input placeholder="Rechercher par nom ou client…" value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box', background: 'var(--color-bg)' }} onFocus={e => e.target.style.borderColor = 'var(--color-navy)'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
          </div>
          {/* Status filter */}
          <div style={{ display: 'flex', gap: 4, background: 'var(--color-bg)', borderRadius: 9, padding: 3 }}>
            {statuses.map(s => (
              <button key={s} onClick={() => setStatusFilter(s)} style={{ padding: '6px 12px', borderRadius: 6, background: statusFilter === s ? '#fff' : 'transparent', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: statusFilter === s ? 'var(--color-navy)' : 'var(--color-text-muted)', fontFamily: 'var(--font-body)', boxShadow: statusFilter === s ? '0 1px 3px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>
                {s}
              </button>
            ))}
          </div>
          {/* Type select */}
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ padding: '9px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, background: 'var(--color-bg)', fontFamily: 'var(--font-body)', outline: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
          {/* Sort */}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: '9px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, background: 'var(--color-bg)', fontFamily: 'var(--font-body)', outline: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
            <option value="name">Nom A→Z</option>
            <option value="budget">Budget ↓</option>
            <option value="date">Échéance</option>
          </select>
          {/* View toggle */}
          <div style={{ display: 'flex', gap: 3, background: 'var(--color-bg)', borderRadius: 8, padding: 2 }}>
            {(['list', 'grid'] as const).map(v => (
              <button key={v} onClick={() => setView(v)} style={{ padding: '6px 10px', borderRadius: 6, background: view === v ? '#fff' : 'transparent', border: 'none', cursor: 'pointer', color: view === v ? 'var(--color-navy)' : 'var(--color-text-muted)', boxShadow: view === v ? '0 1px 3px rgba(0,0,0,0.08)' : 'none', fontSize: 14 }}>
                {v === 'list' ? '≡' : '⊞'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {view === 'list' ? (
        <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg)' }}>
                {['Projet', 'Client', 'Type', 'Statut', 'Priorité', 'Budget', 'Avancement', 'Échéance'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', letterSpacing: '0.05em', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => {
                const sc = statusConfig[p.status]
                return (
                  <tr key={p.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border-light)' : undefined, cursor: 'pointer', transition: 'background 0.1s' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#fafbfc'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = ''}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-text-primary)', marginBottom: 3 }}>{p.name}</div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {p.tags.map(tag => (
                          <span key={tag} style={{ background: 'rgba(15,39,73,0.06)', color: 'var(--color-navy)', borderRadius: 4, padding: '1px 6px', fontSize: 10, fontWeight: 600 }}>{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--color-text-secondary)' }}>{p.client}</td>
                    <td style={{ padding: '14px 16px', fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>{p.type}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: sc.bg, color: sc.color, borderRadius: 5, padding: '3px 7px', fontSize: 11, fontWeight: 600 }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: sc.dot }} />
                        {p.status}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: p.priority === 'Haute' ? '#dc2626' : p.priority === 'Normale' ? 'var(--color-navy)' : 'var(--color-text-muted)' }}>
                        {p.priority === 'Haute' ? '▲ ' : p.priority === 'Basse' ? '▼ ' : '— '}{p.priority}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--color-navy)' }}>
                      {p.budget ? `${p.budget.toLocaleString('fr-FR')} €` : '—'}
                    </td>
                    <td style={{ padding: '14px 16px', minWidth: 100 }}>
                      <div style={{ height: 4, background: 'var(--color-bg)', borderRadius: 9999, marginBottom: 4 }}>
                        <div style={{ width: `${p.pct}%`, height: '100%', background: p.pct === 100 ? '#22c55e' : 'var(--color-navy)', borderRadius: 9999 }} />
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{p.pct}%</div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 12, color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{p.date}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: 14 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
              Aucun projet ne correspond à vos filtres.
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map(p => {
            const sc = statusConfig[p.status]
            return (
              <div key={p.id} style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '20px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-navy)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: sc.bg, color: sc.color, borderRadius: 5, padding: '3px 7px', fontSize: 11, fontWeight: 600 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: sc.dot }} />{p.status}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)' }}>{p.type}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-navy)', marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 14 }}>{p.client}</div>
                <div style={{ height: 5, background: 'var(--color-bg)', borderRadius: 9999, marginBottom: 6 }}>
                  <div style={{ width: `${p.pct}%`, height: '100%', background: p.pct === 100 ? '#22c55e' : 'var(--color-navy)', borderRadius: 9999 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-text-muted)' }}>
                  <span>{p.pct}% terminé</span>
                  <span>{p.date}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
