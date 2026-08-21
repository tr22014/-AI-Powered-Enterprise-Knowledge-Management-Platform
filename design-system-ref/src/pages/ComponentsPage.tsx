import { useState } from 'react'

export default function ComponentsPage() {
  const [inputVal, setInputVal] = useState('')
  const [selectVal, setSelectVal] = useState('')
  const [checked, setChecked] = useState(false)
  const [toggle, setToggle] = useState(true)

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1200 }}>
      <PageHeader badge="Composants" title="Bibliothèque UI" subtitle="Tous les éléments d'interface réutilisables avec leurs variantes, états et exemples." />

      {/* Buttons */}
      <Section title="Boutons">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div>
            <Label>Primary — Fond bleu nuit</Label>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Btn variant="primary" size="lg">Bouton Large</Btn>
              <Btn variant="primary" size="md">Bouton Medium</Btn>
              <Btn variant="primary" size="sm">Bouton Small</Btn>
              <Btn variant="primary" size="md" disabled>Désactivé</Btn>
              <Btn variant="primary" size="md" icon>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7-7 7 7"/></svg>
                Avec icône
              </Btn>
            </div>
          </div>
          <div>
            <Label>Secondary — Bordure bleu nuit</Label>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Btn variant="secondary" size="lg">Bouton Large</Btn>
              <Btn variant="secondary" size="md">Bouton Medium</Btn>
              <Btn variant="secondary" size="sm">Bouton Small</Btn>
              <Btn variant="secondary" size="md" disabled>Désactivé</Btn>
            </div>
          </div>
          <div>
            <Label>Accent — Orange</Label>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Btn variant="accent" size="lg">Bouton Large</Btn>
              <Btn variant="accent" size="md">Bouton Medium</Btn>
              <Btn variant="accent" size="sm">Bouton Small</Btn>
              <Btn variant="accent" size="md" disabled>Désactivé</Btn>
            </div>
          </div>
          <div>
            <Label>Ghost</Label>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Btn variant="ghost" size="md">Ghost Navy</Btn>
              <Btn variant="ghost-orange" size="md">Ghost Orange</Btn>
              <Btn variant="ghost" size="md" disabled>Désactivé</Btn>
            </div>
          </div>
          <div>
            <Label>Danger</Label>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Btn variant="danger" size="md">Supprimer</Btn>
              <Btn variant="danger-outline" size="md">Annuler</Btn>
            </div>
          </div>
        </div>
      </Section>

      {/* Badges */}
      <Section title="Badges & Statuts">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <Badge color="navy">Nouveau</Badge>
          <Badge color="orange">En cours</Badge>
          <Badge color="success">Actif</Badge>
          <Badge color="warning">En attente</Badge>
          <Badge color="error">Erreur</Badge>
          <Badge color="info">Info</Badge>
          <Badge color="neutral">Archivé</Badge>
          <Badge color="navy" dot>En ligne</Badge>
          <Badge color="success" dot>Connecté</Badge>
          <Badge color="error" dot>Hors ligne</Badge>
        </div>
        <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <Tag>Design</Tag>
          <Tag>Développement</Tag>
          <Tag>SEO</Tag>
          <Tag active>Actif</Tag>
          <Tag>Marketing</Tag>
        </div>
      </Section>

      {/* Form Elements */}
      <Section title="Formulaires">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 720 }}>
          <div>
            <FormLabel>Nom complet</FormLabel>
            <Input placeholder="Jean Dupont" value={inputVal} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputVal(e.target.value)} />
          </div>
          <div>
            <FormLabel>Email</FormLabel>
            <Input placeholder="jean@example.com" type="email" />
          </div>
          <div>
            <FormLabel>Téléphone</FormLabel>
            <Input placeholder="+33 6 00 00 00 00" iconLeft={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
            } />
          </div>
          <div>
            <FormLabel>Rôle</FormLabel>
            <Select value={selectVal} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectVal(e.target.value)}>
              <option value="">Sélectionner un rôle…</option>
              <option>Administrateur</option>
              <option>Gestionnaire</option>
              <option>Éditeur</option>
              <option>Lecteur</option>
            </Select>
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <FormLabel>Description</FormLabel>
            <Textarea placeholder="Décrivez votre projet en quelques mots…" rows={3} />
          </div>
          <div>
            <FormLabel>Mot de passe</FormLabel>
            <Input placeholder="••••••••" type="password" state="error" />
            <FormHint error>Le mot de passe est trop court (min. 8 caractères)</FormHint>
          </div>
          <div>
            <FormLabel>Confirmation</FormLabel>
            <Input placeholder="••••••••" type="password" state="success" />
            <FormHint success>Les mots de passe correspondent</FormHint>
          </div>
        </div>
        <div style={{ marginTop: 20, display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          <CheckboxItem checked={checked} onChange={() => setChecked(!checked)} label="Accepter les conditions d'utilisation" />
          <ToggleItem on={toggle} onChange={() => setToggle(!toggle)} label="Notifications email" />
        </div>
      </Section>

      {/* Cards */}
      <Section title="Cartes">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          <Card title="Projet Alpha" badge={<Badge color="success" dot>Actif</Badge>} desc="Refonte complète du site web et de l'identité visuelle pour le client Boucherie Martin." footer={<><Btn variant="secondary" size="sm">Voir</Btn><Btn variant="primary" size="sm">Gérer</Btn></>} />
          <Card title="Campagne Digitale" badge={<Badge color="orange">En cours</Badge>} desc="Stratégie Social Media + SEO pour la boutique en ligne Fashion & Co, Q3 2024." footer={<><Btn variant="ghost" size="sm">Aperçu</Btn><Btn variant="primary" size="sm">Modifier</Btn></>} accentTop />
          <Card title="Application Mobile" badge={<Badge color="warning">En attente</Badge>} desc="Développement de l'application iOS/Android pour la startup FinTech NeoPay." footer={<><Btn variant="secondary" size="sm">Détails</Btn><Btn variant="accent" size="sm">Démarrer</Btn></>} />
        </div>
        <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
          <StatCard label="Projets actifs" value="24" trend="+3" trendUp />
          <StatCard label="Clients" value="87" trend="+12%" trendUp />
          <StatCard label="Revenus" value="€48.2k" trend="+18%" trendUp />
          <StatCard label="Tickets ouverts" value="5" trend="-2" trendUp={false} />
        </div>
      </Section>

      {/* Alerts */}
      <Section title="Alertes & Notifications">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 600 }}>
          <Alert type="success" title="Enregistrement réussi" msg="Vos modifications ont été sauvegardées avec succès." />
          <Alert type="error" title="Erreur de connexion" msg="Identifiants incorrects. Veuillez réessayer." />
          <Alert type="warning" title="Limite atteinte" msg="Vous avez atteint 90% de votre quota mensuel de messages." />
          <Alert type="info" title="Mise à jour disponible" msg="Une nouvelle version de la plateforme est disponible. Actualisez la page." />
        </div>
      </Section>

      {/* Avatar */}
      <Section title="Avatars">
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          {['xl', 'lg', 'md', 'sm', 'xs'].map(size => (
            <div key={size} style={{ textAlign: 'center' }}>
              <Avatar name="Sophie Martin" size={size as any} />
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 6 }}>{size}</div>
            </div>
          ))}
          <Avatar name="Sophie Martin" size="md" online />
          <Avatar name="Jean Dupont" size="md" online={false} />
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--color-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', fontWeight: 700, fontSize: 13 }}>+5</div>
        </div>
      </Section>

      {/* Progress */}
      <Section title="Progression">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 500 }}>
          <ProgressBar label="Développement Front-end" value={75} color="navy" />
          <ProgressBar label="Intégration API" value={45} color="orange" />
          <ProgressBar label="Tests & QA" value={20} color="success" />
          <ProgressBar label="Déploiement" value={90} color="navy" />
        </div>
      </Section>

      {/* Table */}
      <Section title="Tableau">
        <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)' }}>Liste des projets</div>
            <Btn variant="primary" size="sm">+ Nouveau projet</Btn>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg)' }}>
                {['Projet', 'Client', 'Statut', 'Budget', 'Échéance', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', letterSpacing: '0.05em', textTransform: 'uppercase', borderBottom: '1px solid var(--color-border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { project: 'Refonte Site Web', client: 'Boucherie Martin', status: 'Actif', budget: '8 500 €', date: '30 sep 2024', statusColor: 'success' },
                { project: 'App Mobile', client: 'NeoPay', status: 'En cours', budget: '24 000 €', date: '15 déc 2024', statusColor: 'orange' },
                { project: 'Campagne SEO', client: 'Fashion & Co', status: 'En attente', budget: '3 200 €', date: '01 oct 2024', statusColor: 'warning' },
                { project: 'Identité Visuelle', client: 'Café Lumière', status: 'Terminé', budget: '4 800 €', date: '12 août 2024', statusColor: 'neutral' },
              ].map((row, i) => (
                <tr key={row.project} style={{ borderBottom: i < 3 ? '1px solid var(--color-border-light)' : undefined }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#fafbfc'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = ''}>
                  <td style={{ padding: '14px 16px', fontWeight: 600, fontSize: 13, color: 'var(--color-text-primary)' }}>{row.project}</td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--color-text-secondary)' }}>{row.client}</td>
                  <td style={{ padding: '14px 16px' }}><Badge color={row.statusColor as any} dot>{row.status}</Badge></td>
                  <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 600, color: 'var(--color-navy)' }}>{row.budget}</td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--color-text-secondary)' }}>{row.date}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Btn variant="ghost" size="sm">Voir</Btn>
                      <Btn variant="ghost" size="sm">Éditer</Btn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Modal preview */}
      <Section title="Modale">
        <div style={{ background: 'var(--color-navy)', borderRadius: 16, padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
          <div style={{
            background: '#fff', borderRadius: 16, width: 480,
            boxShadow: '0 24px 48px rgba(0,0,0,0.24)',
          }}>
            <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--color-navy)', marginBottom: 4 }}>Confirmer la suppression</div>
                <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Cette action est irréversible</div>
              </div>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', fontSize: 18, lineHeight: 1, padding: 4 }}>×</button>
            </div>
            <div style={{ padding: '20px 28px' }}>
              <Alert type="warning" title="Attention" msg="Supprimer ce projet supprimera également toutes les données associées : tâches, fichiers et commentaires." />
            </div>
            <div style={{ padding: '16px 28px 24px', display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
              <Btn variant="secondary" size="md">Annuler</Btn>
              <Btn variant="danger" size="md">Supprimer</Btn>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

// ── Primitives ──────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--color-navy)', margin: 0 }}>{title}</h2>
        <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
      </div>
      {children}
    </div>
  )
}

function PageHeader({ badge, title, subtitle }: { badge: string; title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 10px', marginBottom: 14 }}>
        <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{badge}</span>
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 36, color: 'var(--color-navy)', margin: '0 0 12px', letterSpacing: '-0.02em' }}>{title}</h1>
      <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', maxWidth: 600, lineHeight: 1.65, margin: 0 }}>{subtitle}</p>
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>{children}</div>
}

function FormLabel({ children }: { children: React.ReactNode }) {
  return <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>{children}</label>
}

function FormHint({ children, error, success }: { children: React.ReactNode; error?: boolean; success?: boolean }) {
  return <div style={{ fontSize: 12, marginTop: 5, color: error ? 'var(--color-error)' : success ? 'var(--color-success)' : 'var(--color-text-muted)' }}>{children}</div>
}

function Btn({ children, variant = 'primary', size = 'md', disabled, icon }: any) {
  const base = { border: 'none', cursor: disabled ? 'not-allowed' : 'pointer', borderRadius: 10, fontFamily: 'var(--font-body)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'all 0.15s', opacity: disabled ? 0.45 : 1 }
  const sizes: any = {
    sm: { padding: '6px 14px', fontSize: 12 },
    md: { padding: '9px 18px', fontSize: 13 },
    lg: { padding: '12px 24px', fontSize: 14 },
  }
  const variants: any = {
    primary: { background: 'var(--color-navy)', color: '#fff' },
    secondary: { background: '#fff', border: '1.5px solid var(--color-navy)', color: 'var(--color-navy)' },
    accent: { background: 'var(--color-orange)', color: 'var(--color-navy)' },
    ghost: { background: 'transparent', color: 'var(--color-navy)', border: 'none' },
    'ghost-orange': { background: 'transparent', color: 'var(--color-orange)', border: 'none' },
    danger: { background: '#ef4444', color: '#fff' },
    'danger-outline': { background: '#fff', border: '1.5px solid #ef4444', color: '#ef4444' },
  }
  return (
    <button disabled={disabled} style={{ ...base, ...sizes[size], ...variants[variant] }}>
      {children}
    </button>
  )
}

function Badge({ children, color, dot }: { children: React.ReactNode; color: string; dot?: boolean }) {
  const colors: any = {
    navy: { bg: 'rgba(15,39,73,0.1)', text: 'var(--color-navy)' },
    orange: { bg: 'rgba(241,154,64,0.15)', text: '#b8640a' },
    success: { bg: 'rgba(34,197,94,0.12)', text: '#16a34a' },
    warning: { bg: 'rgba(245,158,11,0.12)', text: '#b45309' },
    error: { bg: 'rgba(239,68,68,0.12)', text: '#dc2626' },
    info: { bg: 'rgba(59,130,246,0.12)', text: '#2563eb' },
    neutral: { bg: 'rgba(100,116,139,0.1)', text: 'var(--color-text-secondary)' },
  }
  const c = colors[color] || colors.neutral
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: c.bg, color: c.text, borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 600, letterSpacing: '0.02em' }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.text, flexShrink: 0 }} />}
      {children}
    </span>
  )
}

function Tag({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: active ? 'var(--color-navy)' : 'var(--color-bg)',
      color: active ? '#fff' : 'var(--color-text-secondary)',
      border: `1px solid ${active ? 'var(--color-navy)' : 'var(--color-border)'}`,
      borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 500,
    }}>{children}</span>
  )
}

function Input({ placeholder, value, onChange, type, state, iconLeft }: any) {
  const borderColor = state === 'error' ? 'var(--color-error)' : state === 'success' ? 'var(--color-success)' : 'var(--color-border)'
  return (
    <div style={{ position: 'relative' }}>
      {iconLeft && <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>{iconLeft}</div>}
      <input
        type={type || 'text'}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: '100%', padding: iconLeft ? '9px 12px 9px 38px' : '9px 12px',
          border: `1.5px solid ${borderColor}`,
          borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)',
          color: 'var(--color-text-primary)', background: '#fff',
          outline: 'none', transition: 'border-color 0.15s',
        }}
        onFocus={e => { if (!state) e.target.style.borderColor = 'var(--color-navy)' }}
        onBlur={e => { if (!state) e.target.style.borderColor = 'var(--color-border)' }}
      />
    </div>
  )
}

function Select({ children, value, onChange }: any) {
  return (
    <select value={value} onChange={onChange} style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)', background: '#fff', outline: 'none' }}>
      {children}
    </select>
  )
}

function Textarea({ placeholder, rows }: { placeholder: string; rows: number }) {
  return (
    <textarea
      placeholder={placeholder}
      rows={rows}
      style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)', background: '#fff', outline: 'none', resize: 'vertical' }}
      onFocus={e => e.target.style.borderColor = 'var(--color-navy)'}
      onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
    />
  )
}

function CheckboxItem({ checked, onChange, label }: any) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13, color: 'var(--color-text-primary)' }}>
      <div onClick={onChange} style={{
        width: 18, height: 18, borderRadius: 5, border: `2px solid ${checked ? 'var(--color-navy)' : 'var(--color-border)'}`,
        background: checked ? 'var(--color-navy)' : '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, transition: 'all 0.15s',
      }}>
        {checked && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </div>
      {label}
    </label>
  )
}

function ToggleItem({ on, onChange, label }: any) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13, color: 'var(--color-text-primary)' }}>
      <div onClick={onChange} style={{ width: 42, height: 24, borderRadius: 12, background: on ? 'var(--color-navy)' : 'var(--color-border)', position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0 }}>
        <div style={{ position: 'absolute', top: 3, left: on ? 21 : 3, width: 18, height: 18, borderRadius: '50%', background: on ? 'var(--color-orange)' : '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
      </div>
      {label}
    </label>
  )
}

function Card({ title, badge, desc, footer, accentTop }: any) {
  return (
    <div style={{
      background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      overflow: 'hidden', transition: 'box-shadow 0.2s',
    }}
    onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.09)'}
    onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'}
    >
      {accentTop && <div style={{ height: 3, background: 'var(--color-orange)' }} />}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-navy)' }}>{title}</div>
          {badge}
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>{desc}</p>
      </div>
      <div style={{ padding: '14px 20px', borderTop: '1px solid var(--color-border-light)', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>{footer}</div>
    </div>
  )
}

function StatCard({ label, value, trend, trendUp }: any) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--color-border)', padding: '16px 18px' }}>
      <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 8, fontWeight: 500 }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: 'var(--color-navy)', marginBottom: 6 }}>{value}</div>
      <div style={{ fontSize: 12, fontWeight: 600, color: trendUp ? 'var(--color-success)' : 'var(--color-error)' }}>{trendUp ? '▲' : '▼'} {trend}</div>
    </div>
  )
}

function Alert({ type, title, msg }: { type: 'success' | 'error' | 'warning' | 'info'; title: string; msg: string }) {
  const cfg = {
    success: { bg: 'rgba(34,197,94,0.08)', border: '#22c55e', icon: '✓', color: '#16a34a' },
    error: { bg: 'rgba(239,68,68,0.08)', border: '#ef4444', icon: '✕', color: '#dc2626' },
    warning: { bg: 'rgba(245,158,11,0.08)', border: '#f59e0b', icon: '!', color: '#b45309' },
    info: { bg: 'rgba(59,130,246,0.08)', border: '#3b82f6', icon: 'i', color: '#2563eb' },
  }[type]
  return (
    <div style={{ background: cfg.bg, borderLeft: `3px solid ${cfg.border}`, borderRadius: '0 8px 8px 0', padding: '12px 16px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <div style={{ width: 20, height: 20, borderRadius: '50%', background: cfg.border, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{cfg.icon}</div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 13, color: cfg.color, marginBottom: 2 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{msg}</div>
      </div>
    </div>
  )
}

function Avatar({ name, size = 'md', online }: { name: string; size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; online?: boolean }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const sizes = { xs: 24, sm: 32, md: 40, lg: 48, xl: 64 }
  const sz = sizes[size]
  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      <div style={{ width: sz, height: sz, borderRadius: '50%', background: 'var(--color-navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: sz * 0.3, fontFamily: 'var(--font-display)' }}>{initials}</div>
      {online !== undefined && (
        <div style={{ position: 'absolute', bottom: 1, right: 1, width: sz * 0.28, height: sz * 0.28, borderRadius: '50%', background: online ? 'var(--color-success)' : '#94a3b8', border: '2px solid #fff' }} />
      )}
    </div>
  )
}

function ProgressBar({ label, value, color }: { label: string; value: number; color: string }) {
  const colors: any = { navy: 'var(--color-navy)', orange: 'var(--color-orange)', success: 'var(--color-success)' }
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: colors[color] }}>{value}%</span>
      </div>
      <div style={{ height: 6, background: 'var(--color-border)', borderRadius: 9999, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: colors[color], borderRadius: 9999, transition: 'width 0.6s ease' }} />
      </div>
    </div>
  )
}
