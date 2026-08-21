import { useState } from 'react'

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profil')
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifPush, setNotifPush] = useState(true)
  const [notifSms, setNotifSms] = useState(false)
  const [notifNewProject, setNotifNewProject] = useState(true)
  const [notifMessages, setNotifMessages] = useState(true)
  const [notifInvoice, setNotifInvoice] = useState(false)
  const [lang, setLang] = useState('fr')
  const [theme, setTheme] = useState('light')
  const [twoFA, setTwoFA] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const sections = [
    { id: 'profil', label: 'Profil', icon: '◎' },
    { id: 'securite', label: 'Sécurité', icon: '⊛' },
    { id: 'notifications', label: 'Notifications', icon: '◌' },
    { id: 'apparence', label: 'Apparence', icon: '◈' },
    { id: 'facturation', label: 'Facturation', icon: '⊕' },
    { id: 'integrations', label: 'Intégrations', icon: '⊞' },
    { id: 'api', label: 'API & Webhooks', icon: '⊟' },
  ]

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1100 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 10px', marginBottom: 12 }}>
          <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Compte</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>Paramètres</h1>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', margin: 0 }}>Gérez votre compte, vos préférences et la sécurité.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24 }}>
        {/* Sidebar nav */}
        <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '12px 8px', height: 'fit-content' }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '9px 12px', borderRadius: 8, background: activeSection === s.id ? 'rgba(15,39,73,0.06)' : 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', color: activeSection === s.id ? 'var(--color-navy)' : 'var(--color-text-secondary)', fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: activeSection === s.id ? 600 : 400, borderLeft: activeSection === s.id ? '2px solid var(--color-orange)' : '2px solid transparent', transition: 'all 0.15s',
            }}>
              <span style={{ fontSize: 13, color: activeSection === s.id ? 'var(--color-navy)' : 'var(--color-text-muted)' }}>{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {activeSection === 'profil' && (
            <>
              <SettingsCard title="Informations personnelles" subtitle="Ces informations seront visibles par vos collaborateurs.">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, padding: '16px', background: 'var(--color-bg)', borderRadius: 12 }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: '#fff' }}>SM</div>
                  <div>
                    <button style={{ padding: '8px 16px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#fff', marginRight: 8 }}>Changer la photo</button>
                    <button style={{ padding: '8px 16px', background: 'transparent', border: '1px solid var(--color-border)', cursor: 'pointer', borderRadius: 8, fontSize: 12, fontWeight: 600, color: 'var(--color-error)' }}>Supprimer</button>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>JPG, PNG · Max 2 MB</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field label="Prénom" defaultValue="Sophie" />
                  <Field label="Nom" defaultValue="Martin" />
                  <Field label="Email" defaultValue="sophie@check-cd.fr" type="email" />
                  <Field label="Téléphone" defaultValue="+33 6 12 34 56 78" />
                  <div style={{ gridColumn: 'span 2' }}>
                    <Field label="Bio" defaultValue="Directrice Artistique · Check Créations Digitales" textarea />
                  </div>
                </div>
              </SettingsCard>
              <SettingsCard title="Informations professionnelles">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field label="Titre / Fonction" defaultValue="Directrice Artistique" />
                  <Field label="Département" defaultValue="Design" />
                  <Field label="Site web" defaultValue="www.check-cd.fr" />
                  <Field label="Localisation" defaultValue="Lyon, France" />
                </div>
              </SettingsCard>
            </>
          )}

          {activeSection === 'securite' && (
            <>
              <SettingsCard title="Mot de passe" subtitle="Mettez à jour votre mot de passe régulièrement pour sécuriser votre compte.">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 400 }}>
                  <Field label="Mot de passe actuel" type="password" placeholder="••••••••" />
                  <Field label="Nouveau mot de passe" type="password" placeholder="••••••••" />
                  <Field label="Confirmer le mot de passe" type="password" placeholder="••••••••" />
                  <button style={{ padding: '10px 20px', background: 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: '#fff', alignSelf: 'flex-start' }}>Mettre à jour</button>
                </div>
              </SettingsCard>
              <SettingsCard title="Authentification à deux facteurs" subtitle="Ajoutez une couche de sécurité supplémentaire à votre compte.">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: twoFA ? 'rgba(34,197,94,0.06)' : 'var(--color-bg)', borderRadius: 12, border: `1px solid ${twoFA ? 'rgba(34,197,94,0.2)' : 'var(--color-border)'}` }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-navy)' }}>{twoFA ? '✓ 2FA activée' : 'Authentification par application'}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Google Authenticator, Authy, 1Password…</div>
                  </div>
                  <Toggle on={twoFA} onChange={() => setTwoFA(!twoFA)} />
                </div>
                <div style={{ marginTop: 14, padding: '12px 16px', background: 'rgba(241,154,64,0.08)', borderRadius: 10, borderLeft: '3px solid var(--color-orange)', fontSize: 12, color: 'var(--color-text-secondary)' }}>
                  Nous vous recommandons fortement d'activer l'authentification à deux facteurs pour protéger votre compte.
                </div>
              </SettingsCard>
              <SettingsCard title="Sessions actives">
                {[
                  { device: 'MacBook Pro · Lyon, France', browser: 'Chrome 128', time: 'Actif maintenant', current: true },
                  { device: 'iPhone 15 · Lyon, France', browser: 'Safari Mobile', time: 'Il y a 3 heures', current: false },
                  { device: 'Windows PC · Paris, France', browser: 'Firefox 130', time: 'Il y a 2 jours', current: false },
                ].map((session, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 2 ? '1px solid var(--color-border-light)' : undefined }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{ width: 36, height: 36, background: 'var(--color-bg)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>💻</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{session.device}</div>
                        <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{session.browser} · {session.time}</div>
                      </div>
                    </div>
                    {session.current ? (
                      <span style={{ fontSize: 10, fontWeight: 700, background: 'rgba(34,197,94,0.1)', color: '#16a34a', borderRadius: 5, padding: '2px 8px' }}>Session actuelle</span>
                    ) : (
                      <button style={{ padding: '5px 12px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer', borderRadius: 7, fontSize: 11, fontWeight: 600, color: '#dc2626' }}>Déconnecter</button>
                    )}
                  </div>
                ))}
              </SettingsCard>
            </>
          )}

          {activeSection === 'notifications' && (
            <SettingsCard title="Préférences de notifications" subtitle="Choisissez quand et comment vous souhaitez être notifié.">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, color: 'var(--color-text-muted)', padding: '10px 0 8px', borderBottom: '1px solid var(--color-border)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>CANAUX</div>
                <NotifRow label="Notifications par email" desc="Recevez un récapitulatif quotidien par email" on={notifEmail} onChange={() => setNotifEmail(!notifEmail)} />
                <NotifRow label="Notifications push" desc="Alertes en temps réel dans le navigateur" on={notifPush} onChange={() => setNotifPush(!notifPush)} />
                <NotifRow label="SMS" desc="Messages urgents uniquement" on={notifSms} onChange={() => setNotifSms(!notifSms)} />
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, color: 'var(--color-text-muted)', padding: '16px 0 8px', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--color-border)', marginBottom: 8 }}>TYPES</div>
                <NotifRow label="Nouveaux projets" desc="Quand un nouveau projet vous est assigné" on={notifNewProject} onChange={() => setNotifNewProject(!notifNewProject)} />
                <NotifRow label="Messages" desc="Nouveaux messages et commentaires" on={notifMessages} onChange={() => setNotifMessages(!notifMessages)} />
                <NotifRow label="Facturation" desc="Confirmation de paiements et factures" on={notifInvoice} onChange={() => setNotifInvoice(!notifInvoice)} />
              </div>
            </SettingsCard>
          )}

          {activeSection === 'apparence' && (
            <SettingsCard title="Apparence & Langue">
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 12 }}>Thème de l'interface</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {[
                    { id: 'light', label: 'Clair', preview: '#F5F7FA' },
                    { id: 'dark', label: 'Sombre', preview: '#0F2749' },
                    { id: 'auto', label: 'Système', preview: 'linear-gradient(90deg, #F5F7FA 50%, #0F2749 50%)' },
                  ].map(t => (
                    <div key={t.id} onClick={() => setTheme(t.id)} style={{ cursor: 'pointer', padding: '12px', borderRadius: 12, border: `2px solid ${theme === t.id ? 'var(--color-navy)' : 'var(--color-border)'}`, textAlign: 'center', minWidth: 100, transition: 'border-color 0.15s' }}>
                      <div style={{ width: 64, height: 40, borderRadius: 7, background: t.preview, margin: '0 auto 8px', border: '1px solid var(--color-border)' }} />
                      <div style={{ fontSize: 12, fontWeight: 600, color: theme === t.id ? 'var(--color-navy)' : 'var(--color-text-secondary)' }}>{t.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 10 }}>Langue de l'interface</div>
                <select value={lang} onChange={e => setLang(e.target.value)} style={{ padding: '9px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, background: '#fff', fontFamily: 'var(--font-body)', outline: 'none', minWidth: 200 }}>
                  <option value="fr">🇫🇷 Français</option>
                  <option value="en">🇬🇧 English</option>
                  <option value="es">🇪🇸 Español</option>
                </select>
              </div>
            </SettingsCard>
          )}

          {/* Save button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button style={{ padding: '10px 22px', background: '#fff', border: '1.5px solid var(--color-border)', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 600, color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}>Annuler</button>
            <button onClick={handleSave} style={{ padding: '10px 22px', background: saved ? '#22c55e' : 'var(--color-navy)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)', transition: 'background 0.2s', display: 'flex', alignItems: 'center', gap: 7 }}>
              {saved ? <>✓ Sauvegardé</> : 'Enregistrer les modifications'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SettingsCard({ title, subtitle, children }: any) {
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', padding: '22px 24px' }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--color-navy)', marginBottom: subtitle ? 4 : 0 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{subtitle}</div>}
      </div>
      {children}
    </div>
  )
}

function Field({ label, defaultValue, type, placeholder, textarea }: any) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>{label}</label>
      {textarea ? (
        <textarea defaultValue={defaultValue} placeholder={placeholder} rows={2} style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', resize: 'none', outline: 'none', boxSizing: 'border-box' }} onFocus={e => e.target.style.borderColor = 'var(--color-navy)'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
      ) : (
        <input type={type || 'text'} defaultValue={defaultValue} placeholder={placeholder} style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }} onFocus={e => e.target.style.borderColor = 'var(--color-navy)'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
      )}
    </div>
  )
}

function Toggle({ on, onChange }: any) {
  return (
    <div onClick={onChange} style={{ width: 44, height: 24, borderRadius: 12, background: on ? 'var(--color-navy)' : '#e2e8f0', position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: on ? 22 : 3, width: 18, height: 18, borderRadius: '50%', background: on ? 'var(--color-orange)' : '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />
    </div>
  )
}

function NotifRow({ label, desc, on, onChange }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', borderBottom: '1px solid var(--color-border-light)' }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{desc}</div>
      </div>
      <Toggle on={on} onChange={onChange} />
    </div>
  )
}
