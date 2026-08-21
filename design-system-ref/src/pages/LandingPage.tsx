import { useState } from 'react'

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <div style={{ fontFamily: 'var(--font-body)', minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{
        background: '#fff', borderBottom: '1px solid var(--color-border)',
        position: 'sticky', top: 0, zIndex: 40,
      }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <LogoMark />
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {['Services', 'Réalisations', 'À propos', 'Tarifs', 'Blog'].map(item => (
              <a key={item} href="#" style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--color-navy)'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--color-text-secondary)'}>
                {item}
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button style={{ padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, color: 'var(--color-navy)', fontFamily: 'var(--font-body)' }}>Connexion</button>
            <button style={{ padding: '8px 20px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 700, color: 'var(--color-navy)', borderRadius: 10, fontFamily: 'var(--font-display)' }}>Démarrer →</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: 'var(--color-navy)', position: 'relative', overflow: 'hidden', padding: '100px 24px 80px' }}>
        {/* Geometric accent */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', border: '60px solid rgba(241,154,64,0.07)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 240, height: 240, borderRadius: '50%', border: '40px solid rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(241,154,64,0.15)', borderRadius: 100, padding: '6px 14px', marginBottom: 28 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-orange)' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Agence digitale · Lyon, France</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 52, color: '#fff', lineHeight: 1.12, letterSpacing: '-0.03em', marginBottom: 24 }}>
            Créons ensemble votre<br />
            <span style={{ color: 'var(--color-orange)' }}>présence digitale</span>
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 40px' }}>
            Design, développement web, stratégie digitale. Check Créations Digitales accompagne les entreprises ambitieuses dans leur transformation numérique.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{ padding: '14px 32px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 700, color: 'var(--color-navy)', borderRadius: 12, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}>Démarrer un projet</button>
            <button style={{ padding: '14px 28px', background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontSize: 15, fontWeight: 600, color: '#fff', borderRadius: 12, fontFamily: 'var(--font-body)' }}>Voir nos réalisations</button>
          </div>
          <div style={{ marginTop: 48, display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[['120+', 'Projets livrés'], ['8 ans', "d'expertise"], ['98%', 'Clients satisfaits']].map(([val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: 'var(--color-orange)' }}>{val}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div style={{ padding: '80px 24px', background: 'var(--color-bg)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHeader badge="Services" title="Ce que nous faisons" sub="Une expertise complète pour votre présence digitale — de la stratégie à la mise en ligne." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { icon: '◈', title: 'Design UI/UX', desc: 'Interfaces modernes centrées sur l\'expérience utilisateur. Du wireframe au prototype haute-fidélité.', color: 'var(--color-navy)' },
              { icon: '⟨/⟩', title: 'Développement Web', desc: 'Sites vitrines, applications web, e-commerce. Technologies modernes, performances optimisées.', color: 'var(--color-orange)' },
              { icon: '◉', title: 'Stratégie SEO', desc: 'Référencement naturel et payant pour améliorer votre visibilité sur les moteurs de recherche.', color: 'var(--color-navy)' },
              { icon: '⊕', title: 'Identité Visuelle', desc: 'Création de logos, chartes graphiques et design systems cohérents avec vos valeurs.', color: 'var(--color-orange)' },
              { icon: '▭', title: 'App Mobile', desc: 'Applications iOS et Android natives ou hybrides pour atteindre vos utilisateurs partout.', color: 'var(--color-navy)' },
              { icon: '⊛', title: 'Marketing Digital', desc: 'Social media, campagnes Google Ads, email marketing. Stratégies mesurables et performantes.', color: 'var(--color-orange)' },
            ].map(s => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: 'var(--color-navy)', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', border: '1px solid rgba(241,154,64,0.12)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, color: '#fff', letterSpacing: '-0.02em', marginBottom: 16 }}>Prêt à lancer votre projet ?</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 32 }}>Parlez-nous de vos besoins. Nous vous répondons sous 24h avec une proposition personnalisée.</p>
          <div style={{ display: 'flex', gap: 8, maxWidth: 460, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
            <input
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{ flex: 1, minWidth: 220, padding: '12px 16px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none' }}
            />
            <button style={{ padding: '12px 24px', background: 'var(--color-orange)', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 14, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'var(--font-display)', whiteSpace: 'nowrap' }}>Nous contacter →</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#091b33', padding: '48px 24px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
            <div>
              <LogoMark light />
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginTop: 16, maxWidth: 280 }}>
                Agence digitale indépendante basée à Lyon. Nous créons des expériences numériques qui font la différence.
              </p>
            </div>
            {[
              { title: 'Services', links: ['Design UI/UX', 'Développement', 'SEO', 'Identité visuelle'] },
              { title: 'Entreprise', links: ['À propos', 'Équipe', 'Carrières', 'Blog'] },
              { title: 'Contact', links: ['Lyon, France', 'hello@check-cd.fr', '+33 4 XX XX XX XX', 'LinkedIn'] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</div>
                {col.links.map(link => (
                  <div key={link} style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 10, cursor: 'pointer' }}>{link}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>© 2024 Check Créations Digitales. Tous droits réservés.</div>
            <div style={{ display: 'flex', gap: 20 }}>
              {['Confidentialité', 'CGU', 'Mentions légales'].map(link => (
                <a key={link} href="#" style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function LogoMark({ light }: { light?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 36, height: 36, background: 'var(--color-orange)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
          <path d="M2 8.5L7.5 14L18 3" stroke="var(--color-navy)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: light ? '#fff' : 'var(--color-navy)', lineHeight: 1.2 }}>Check</div>
        <div style={{ fontSize: 9, color: 'var(--color-orange)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Créations Digitales</div>
      </div>
    </div>
  )
}

function SectionHeader({ badge, title, sub }: any) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 48 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(241,154,64,0.12)', borderRadius: 6, padding: '4px 12px', marginBottom: 14 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{badge}</span>
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, color: 'var(--color-navy)', letterSpacing: '-0.02em', marginBottom: 12 }}>{title}</h2>
      <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', maxWidth: 520, margin: '0 auto' }}>{sub}</p>
    </div>
  )
}

function ServiceCard({ icon, title, desc, color }: any) {
  return (
    <div style={{
      background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)',
      padding: '28px 24px', transition: 'all 0.2s', cursor: 'default',
    }}
    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = color; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)' }}
    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}
    >
      <div style={{ width: 48, height: 48, borderRadius: 12, background: color === 'var(--color-orange)' ? 'rgba(241,154,64,0.12)' : 'rgba(15,39,73,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, fontSize: 20, color }}>
        {icon}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, color: 'var(--color-navy)', marginBottom: 10 }}>{title}</div>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{desc}</p>
    </div>
  )
}
