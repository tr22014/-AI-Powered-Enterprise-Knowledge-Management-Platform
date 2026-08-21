import { useState } from 'react'

type Notif = { id: number; type: string; title: string; msg: string; time: string; read: boolean; icon: string; color: string }

const INITIAL: Notif[] = [
  { id: 1, type: 'message', title: 'Jean Dupont vous a mentionné', msg: '"Sophie, j\'ai besoin de ton retour sur les maquettes NeoPay avant vendredi."', time: 'Il y a 10 min', read: false, icon: '💬', color: '#3b82f6' },
  { id: 2, type: 'project', title: 'Nouveau projet assigné', msg: 'Vous avez été ajouté(e) au projet "E-commerce Maison Forêt" en tant que Lead Designer.', time: 'Il y a 45 min', read: false, icon: '◉', color: 'var(--color-navy)' },
  { id: 3, type: 'billing', title: 'Facture validée', msg: 'La facture #FAC-2024-089 de 4 800 € pour Café Lumière a été approuvée.', time: 'Il y a 2h', read: false, icon: '⊕', color: '#22c55e' },
  { id: 4, type: 'alert', title: 'Deadline approchant', msg: 'Le projet "Campagne SEO Q4" arrive à échéance dans 3 jours. Avancement : 20%.', time: 'Il y a 3h', read: false, icon: '⏰', color: '#f59e0b' },
  { id: 5, type: 'project', title: 'Tâche terminée', msg: 'Alexia Leconte a marqué la tâche "Maquettes onboarding" comme terminée.', time: 'Il y a 5h', read: true, icon: '✓', color: '#22c55e' },
  { id: 6, type: 'system', title: 'Mise à jour disponible', msg: 'La version 2.4.0 de la plateforme est disponible. Nouvelles fonctionnalités : tableau Kanban, exports PDF.', time: 'Hier, 09:00', read: true, icon: '⊛', color: 'var(--color-orange)' },
  { id: 7, type: 'message', title: 'Marc Bouchard a commenté', msg: '"J\'ai terminé la documentation API. Tout est prêt pour la revue."', time: 'Hier, 14:30', read: true, icon: '💬', color: '#3b82f6' },
  { id: 8, type: 'billing', title: 'Paiement reçu', msg: 'NeoPay SA a effectué un virement de 8 000 € pour l\'acompte du projet.', time: 'Il y a 2j', read: true, icon: '💳', color: '#22c55e' },
  { id: 9, type: 'alert', title: 'Stockage à 85%', msg: 'Votre espace de stockage est presque plein. Libérez de l\'espace ou augmentez votre quota.', time: 'Il y a 3j', read: true, icon: '⚠', color: '#f59e0b' },
]

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notif[]>(INITIAL)
  const [filter, setFilter] = useState('tous')

  const filters = ['tous', 'non lus', 'messages', 'projets', 'facturation', 'alertes']
  const filterMap: Record<string, string> = { messages: 'message', projets: 'project', facturation: 'billing', alertes: 'alert' }

  const filtered = notifs.filter(n => {
    if (filter === 'non lus') return !n.read
    if (filterMap[filter]) return n.type === filterMap[filter]
    return true
  })

  const unreadCount = notifs.filter(n => !n.read).length

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  const markRead = (id: number) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  const dismiss = (id: number) => setNotifs(prev => prev.filter(n => n.id !== id))

  return (
    <div style={{ padding: '40px 48px', maxWidth: 900 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 10px', marginBottom: 12 }}>
            <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Centre de notifications</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)', margin: '0', letterSpacing: '-0.02em' }}>Notifications</h1>
            {unreadCount > 0 && (
              <div style={{ background: 'var(--color-orange)', color: 'var(--color-navy)', borderRadius: 20, padding: '2px 10px', fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-display)' }}>{unreadCount}</div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={markAllRead} style={{ padding: '9px 18px', background: '#fff', border: '1.5px solid var(--color-border)', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 600, color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}>
            Tout marquer lu
          </button>
          <button style={{ padding: '9px 18px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)' }}>
            ⚙ Préférences
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 4, background: '#fff', border: '1px solid var(--color-border)', borderRadius: 12, padding: 4, marginBottom: 24, width: 'fit-content', flexWrap: 'wrap' }}>
        {filters.map(f => {
          const count = f === 'non lus' ? unreadCount : f !== 'tous' && filterMap[f] ? notifs.filter(n => n.type === filterMap[f]).length : undefined
          return (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 14px', borderRadius: 8, background: filter === f ? 'var(--color-navy)' : 'transparent', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: filter === f ? '#fff' : 'var(--color-text-muted)', fontFamily: 'var(--font-body)', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', textTransform: 'capitalize',
            }}>
              {f}
              {count !== undefined && count > 0 && (
                <span style={{ background: filter === f ? 'var(--color-orange)' : 'var(--color-bg)', color: filter === f ? 'var(--color-navy)' : 'var(--color-text-muted)', borderRadius: 10, padding: '0px 5px', fontSize: 10, fontWeight: 800 }}>{count}</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Notification list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 ? (
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '56px', textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 14 }}>🔔</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--color-navy)', marginBottom: 6 }}>Tout est à jour</div>
            <div style={{ fontSize: 14, color: 'var(--color-text-muted)' }}>Aucune notification à afficher pour ce filtre.</div>
          </div>
        ) : filtered.map(n => (
          <div key={n.id} style={{
            background: '#fff', borderRadius: 12, border: `1px solid ${n.read ? 'var(--color-border)' : 'rgba(15,39,73,0.15)'}`,
            padding: '16px 20px', display: 'flex', gap: 14, alignItems: 'flex-start',
            boxShadow: n.read ? 'none' : '0 2px 8px rgba(15,39,73,0.06)',
            position: 'relative', transition: 'all 0.15s',
            cursor: 'pointer',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.07)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = n.read ? 'none' : '0 2px 8px rgba(15,39,73,0.06)'}
          onClick={() => markRead(n.id)}
          >
            {!n.read && <div style={{ position: 'absolute', top: 18, left: -4, width: 8, height: 8, borderRadius: '50%', background: 'var(--color-orange)' }} />}
            <div style={{ width: 44, height: 44, borderRadius: 12, background: n.color === 'var(--color-navy)' ? 'rgba(15,39,73,0.08)' : n.color === 'var(--color-orange)' ? 'rgba(241,154,64,0.12)' : n.color === '#22c55e' ? 'rgba(34,197,94,0.1)' : n.color === '#3b82f6' ? 'rgba(59,130,246,0.1)' : 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
              {n.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: n.read ? 600 : 700, fontSize: 14, color: 'var(--color-navy)' }}>{n.title}</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0, marginLeft: 16 }}>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>{n.time}</span>
                  {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-orange)' }} />}
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>{n.msg}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                {n.type === 'project' && <button style={{ padding: '4px 12px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 6, fontSize: 11, fontWeight: 700, color: '#fff' }}>Voir le projet</button>}
                {n.type === 'message' && <button style={{ padding: '4px 12px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 6, fontSize: 11, fontWeight: 700, color: '#fff' }}>Répondre</button>}
                {n.type === 'billing' && <button style={{ padding: '4px 12px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 6, fontSize: 11, fontWeight: 700, color: '#fff' }}>Voir la facture</button>}
                {n.type === 'alert' && <button style={{ padding: '4px 12px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 6, fontSize: 11, fontWeight: 700, color: 'var(--color-navy)' }}>Agir maintenant</button>}
                <button onClick={e => { e.stopPropagation(); dismiss(n.id) }} style={{ padding: '4px 10px', background: 'var(--color-bg)', border: '1px solid var(--color-border)', cursor: 'pointer', borderRadius: 6, fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)' }}>Ignorer</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <button style={{ padding: '10px 24px', background: '#fff', border: '1.5px solid var(--color-border)', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Charger plus</button>
        </div>
      )}
    </div>
  )
}
