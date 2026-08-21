import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left panel */}
      <div style={{
        background: 'var(--color-navy)', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '48px 56px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Geometric decorations */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', border: '1px solid rgba(241,154,64,0.15)' }} />
        <div style={{ position: 'absolute', top: 60, right: -60, width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(241,154,64,0.08)' }} />
        <div style={{ position: 'absolute', bottom: 100, left: -80, width: 280, height: 280, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.06)' }} />

        {/* Logo */}
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, background: 'var(--color-orange)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="20" viewBox="0 0 24 20" fill="none">
                <path d="M2 10.5L9 17L22 4" stroke="var(--color-navy)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#fff' }}>Check</div>
              <div style={{ fontSize: 9, color: 'var(--color-orange)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Créations Digitales</div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div style={{ position: 'relative' }}>
          <div style={{ width: 40, height: 3, background: 'var(--color-orange)', borderRadius: 9999, marginBottom: 24 }} />
          <blockquote style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, color: '#fff', lineHeight: 1.35, letterSpacing: '-0.01em', marginBottom: 28 }}>
            "Check a transformé notre présence digitale. Résultats au-delà de nos attentes."
          </blockquote>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(241,154,64,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--color-orange)' }}>MB</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>Marie Bonnet</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Directrice Marketing · Groupe Lumière</div>
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div style={{ position: 'relative', display: 'flex', gap: 32 }}>
          {[['120+', 'Projets'], ['8 ans', 'Expérience'], ['98%', 'Satisfaction']].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--color-orange)' }}>{v}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — Form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 56px', background: '#fff' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ marginBottom: 40 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--color-navy)', letterSpacing: '-0.02em', marginBottom: 10 }}>Bienvenue</h1>
            <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>Connectez-vous à votre espace Check Créations Digitales.</p>
          </div>

          <div style={{ display: 'flex', marginBottom: 28, background: 'var(--color-bg)', borderRadius: 10, padding: 4 }}>
            {['Email', 'SSO'].map((tab, i) => (
              <button key={tab} style={{
                flex: 1, padding: '8px 0', fontSize: 13, fontWeight: 600, borderRadius: 7,
                background: i === 0 ? '#fff' : 'transparent',
                border: 'none', cursor: 'pointer', color: i === 0 ? 'var(--color-navy)' : 'var(--color-text-muted)',
                fontFamily: 'var(--font-body)',
                boxShadow: i === 0 ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
              }}>{tab}</button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>Adresse email</label>
              <input
                type="email"
                placeholder="vous@exemple.fr"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 14, fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
                onFocus={e => e.target.style.borderColor = 'var(--color-navy)'}
                onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>Mot de passe</label>
                <a href="#" style={{ fontSize: 12, color: 'var(--color-orange)', fontWeight: 600, textDecoration: 'none' }}>Mot de passe oublié ?</a>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPwd ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '10px 44px 10px 14px', border: '1.5px solid var(--color-border)', borderRadius: 10, fontSize: 14, fontFamily: 'var(--font-body)', color: 'var(--color-text-primary)', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
                  onFocus={e => e.target.style.borderColor = 'var(--color-navy)'}
                  onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
                />
                <button onClick={() => setShowPwd(!showPwd)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', fontSize: 13, padding: 4 }}>
                  {showPwd ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, border: '1.5px solid var(--color-border)' }} />
              <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Se souvenir de moi pendant 30 jours</span>
            </label>

            <button
              onClick={handleSubmit}
              style={{
                width: '100%', padding: '12px', background: loading ? 'var(--color-navy-light)' : 'var(--color-navy)',
                border: 'none', cursor: loading ? 'wait' : 'pointer', borderRadius: 10,
                fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-display)',
                letterSpacing: '-0.01em', transition: 'background 0.15s',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
              {loading ? <><Spinner />Connexion en cours…</> : 'Se connecter →'}
            </button>
          </div>

          <div style={{ margin: '24px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>OU</span>
            <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: 'G', label: 'Continuer avec Google', bg: '#fff' },
              { icon: 'in', label: 'Continuer avec LinkedIn', bg: '#fff' },
            ].map(sso => (
              <button key={sso.label} style={{ padding: '10px 16px', background: sso.bg, border: '1.5px solid var(--color-border)', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: 12, transition: 'border-color 0.15s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-navy)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'}
              >
                <span style={{ width: 24, height: 24, background: 'var(--color-bg)', borderRadius: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: 'var(--color-navy)' }}>{sso.icon}</span>
                {sso.label}
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 28 }}>
            Pas encore de compte ?{' '}
            <a href="#" style={{ color: 'var(--color-orange)', fontWeight: 700, textDecoration: 'none' }}>Demander un accès →</a>
          </p>
        </div>
      </div>
    </div>
  )
}

function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'spin 0.8s linear infinite' }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  )
}
