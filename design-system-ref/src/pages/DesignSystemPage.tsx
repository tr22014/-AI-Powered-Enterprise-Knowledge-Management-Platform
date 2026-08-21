import { useState } from 'react'

type Tab = 'overview' | 'colors' | 'typography' | 'spacing' | 'icons'

export default function DesignSystemPage() {
  const [tab, setTab] = useState<Tab>('overview')

  return (
    <div style={{ padding: '40px 48px', maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--color-orange-muted)', borderRadius: 6, padding: '4px 10px', marginBottom: 14 }}>
          <div style={{ width: 6, height: 6, background: 'var(--color-orange)', borderRadius: '50%' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fondations</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, color: 'var(--color-navy)', margin: '0 0 10px', letterSpacing: '-0.025em' }}>Design System</h1>
            <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', maxWidth: 560, lineHeight: 1.65, margin: 0 }}>
              L'ensemble des tokens, couleurs, typographies et composants qui constituent l'identité visuelle de <strong style={{ color: 'var(--color-navy)' }}>Check Créations Digitales</strong>.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ padding: '6px 12px', background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>v 1.0.0</div>
            <div style={{ padding: '6px 12px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 8, fontSize: 12, color: '#16a34a', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
              Production
            </div>
          </div>
        </div>
      </div>

      {/* Tab nav */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--color-border)', marginBottom: 36 }}>
        {(['overview', 'colors', 'typography', 'spacing', 'icons'] as Tab[]).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '10px 20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
            color: tab === t ? 'var(--color-navy)' : 'var(--color-text-muted)',
            borderBottom: `2px solid ${tab === t ? 'var(--color-orange)' : 'transparent'}`,
            marginBottom: -2, fontFamily: 'var(--font-body)', transition: 'color 0.15s', textTransform: 'capitalize',
          }}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
        ))}
      </div>

      {tab === 'overview' && <OverviewTab />}
      {tab === 'colors' && <ColorsTab />}
      {tab === 'typography' && <TypographyTab />}
      {tab === 'spacing' && <SpacingTab />}
      {tab === 'icons' && <IconsTab />}
    </div>
  )
}

// ── Overview ────────────────────────────────────────────────────────────────
function OverviewTab() {
  return (
    <div>
      {/* Brand */}
      <Section title="Identité de marque">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          <BrandCard bg="var(--color-navy)" textColor="#fff" logoStroke="#0F2749" logoFill="var(--color-orange)" />
          <BrandCard bg="#fff" textColor="var(--color-navy)" logoStroke="#0F2749" logoFill="var(--color-orange)" bordered />
          <BrandCard bg="var(--color-orange)" textColor="var(--color-navy)" logoStroke="var(--color-orange)" logoFill="var(--color-navy)" />
        </div>
        <div style={{ marginTop: 20, padding: '16px 20px', background: '#fff', borderRadius: 12, border: '1px solid var(--color-border)', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { rule: 'Couleur dominante', value: 'Bleu nuit #0F2749 — Utiliser pour les surfaces, headers, sidebar' },
            { rule: 'Couleur accent', value: 'Orange #F19A40 — Réservé aux CTA, états actifs, indicateurs' },
            { rule: 'Usage orange', value: 'Maximum 10–15% de la surface — Jamais en grandes plages de fond' },
            { rule: 'Typographie', value: 'Manrope pour les titres, Inter pour le corps et l\'interface' },
          ].map(r => (
            <div key={r.rule} style={{ padding: '12px 14px', background: 'var(--color-bg)', borderRadius: 10, borderLeft: '3px solid var(--color-orange)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-navy)', marginBottom: 4 }}>{r.rule}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{r.value}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Quick tokens */}
      <Section title="Tokens rapides">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
          {[
            { cat: 'Radius', tokens: [['xs', '4px'], ['sm', '6px'], ['md', '10px'], ['lg', '14px'], ['xl', '20px'], ['full', '9999px']] },
            { cat: 'Ombres', tokens: [['xs', '0 1px 2px …'], ['sm', '0 1px 3px …'], ['md', '0 4px 12px …'], ['lg', '0 10px 24px …'], ['xl', '0 20px 40px …']] },
            { cat: 'Transitions', tokens: [['fast', '120ms ease'], ['base', '180ms ease'], ['slow', '280ms ease']] },
          ].map(group => (
            <div key={group.cat} style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <div style={{ padding: '10px 14px', background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)', fontSize: 11, fontWeight: 700, color: 'var(--color-text-secondary)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{group.cat}</div>
              {group.tokens.map(([name, val]) => (
                <div key={name} style={{ padding: '8px 14px', borderBottom: '1px solid var(--color-border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <code style={{ fontSize: 12, color: 'var(--color-navy)', fontWeight: 600 }}>--radius-{name}</code>
                  <span style={{ fontSize: 11, color: 'var(--color-orange)', fontWeight: 700, fontFamily: 'monospace' }}>{val}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      {/* Principles */}
      <Section title="Principes de design">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
          {[
            { icon: '◈', title: 'Minimaliste', desc: 'Chaque élément a une raison d\'être. Pas de décoration inutile.' },
            { icon: '⊞', title: 'Cohérence', desc: 'Les mêmes tokens partout. Pas de valeurs arbitraires.' },
            { icon: '◎', title: 'Accessibilité', desc: 'Contraste AA minimum. États focus visibles. Labels explicites.' },
            { icon: '▭', title: 'Responsive', desc: 'Conçu mobile-first, élargi progressivement jusqu\'au desktop.' },
            { icon: '⊕', title: 'Performance', desc: 'Interfaces aérées. Typographie lisible. Hiérarchie claire.' },
            { icon: '⊛', title: 'Confiance', desc: 'Bleu nuit dominant = sérieux, expertise, professionnalisme.' },
          ].map(p => (
            <div key={p.title} style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--color-border)', padding: '18px 16px' }}>
              <div style={{ fontSize: 22, color: 'var(--color-orange)', marginBottom: 10 }}>{p.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--color-navy)', marginBottom: 6 }}>{p.title}</div>
              <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

// ── Colors ───────────────────────────────────────────────────────────────────
function ColorsTab() {
  const groups = [
    {
      name: 'Palette de marque',
      colors: [
        { name: 'Navy 900', hex: '#091b33', token: '--color-navy-dark' },
        { name: 'Navy 700 ★', hex: '#0F2749', token: '--color-navy', primary: true },
        { name: 'Navy 500', hex: '#1a3a6e', token: '--color-navy-light' },
        { name: 'Navy 100', hex: 'rgba(15,39,73,0.08)', token: '--color-navy-muted', soft: true },
        { name: 'Orange 700', hex: '#d4832a', token: '--color-orange-dark' },
        { name: 'Orange 500 ★', hex: '#F19A40', token: '--color-orange', primary: true },
        { name: 'Orange 300', hex: '#f7b86d', token: '--color-orange-light' },
        { name: 'Orange 100', hex: 'rgba(241,154,64,0.12)', token: '--color-orange-muted', soft: true },
      ],
    },
    {
      name: 'Neutres',
      colors: [
        { name: 'White', hex: '#FFFFFF', token: '--color-white', soft: true },
        { name: 'Gray 50', hex: '#F5F7FA', token: '--color-bg', soft: true },
        { name: 'Gray 100', hex: '#f1f5f9', token: '--color-border-light', soft: true },
        { name: 'Gray 200', hex: '#E2E8F0', token: '--color-border', soft: true },
        { name: 'Gray 400', hex: '#94a3b8', token: '--color-text-muted' },
        { name: 'Gray 500', hex: '#64748B', token: '--color-text-secondary' },
        { name: 'Gray 800', hex: '#1E293B', token: '--color-text-primary' },
      ],
    },
    {
      name: 'Statuts',
      colors: [
        { name: 'Success', hex: '#22c55e', token: '--color-success' },
        { name: 'Success BG', hex: 'rgba(34,197,94,0.1)', token: '--color-success-bg', soft: true },
        { name: 'Warning', hex: '#f59e0b', token: '--color-warning' },
        { name: 'Warning BG', hex: 'rgba(245,158,11,0.1)', token: '--color-warning-bg', soft: true },
        { name: 'Error', hex: '#ef4444', token: '--color-error' },
        { name: 'Error BG', hex: 'rgba(239,68,68,0.1)', token: '--color-error-bg', soft: true },
        { name: 'Info', hex: '#3b82f6', token: '--color-info' },
        { name: 'Info BG', hex: 'rgba(59,130,246,0.1)', token: '--color-info-bg', soft: true },
      ],
    },
  ]

  return (
    <div>
      {groups.map(group => (
        <Section key={group.name} title={group.name}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
            {group.colors.map(c => (
              <ColorSwatch key={c.token} {...c} />
            ))}
          </div>
        </Section>
      ))}

      {/* Contrast matrix */}
      <Section title="Ratios de contraste WCAG">
        <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--color-border)', fontSize: 12, color: 'var(--color-text-muted)' }}>
            AA = 4.5:1 pour texte normal · AA Large = 3:1 pour grand texte · AAA = 7:1
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 0 }}>
            {[
              { fg: '#fff', bg: '#0F2749', label: 'Blanc sur Navy', ratio: '15.3:1', level: 'AAA' },
              { fg: '#F19A40', bg: '#0F2749', label: 'Orange sur Navy', ratio: '4.8:1', level: 'AA' },
              { fg: '#0F2749', bg: '#F19A40', label: 'Navy sur Orange', ratio: '4.8:1', level: 'AA' },
              { fg: '#1E293B', bg: '#F5F7FA', label: 'Text sur Fond', ratio: '13.6:1', level: 'AAA' },
              { fg: '#64748B', bg: '#fff', label: 'Secondary sur Blanc', ratio: '5.9:1', level: 'AA' },
              { fg: '#0F2749', bg: '#fff', label: 'Navy sur Blanc', ratio: '15.3:1', level: 'AAA' },
            ].map(r => (
              <div key={r.label} style={{ padding: '14px 18px', borderBottom: '1px solid var(--color-border-light)', display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 48, height: 30, borderRadius: 7, background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: r.fg, flexShrink: 0, border: r.bg === '#fff' ? '1px solid var(--color-border)' : undefined }}>Aa</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2 }}>{r.label}</div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'monospace' }}>{r.ratio}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, background: r.level === 'AAA' ? 'rgba(34,197,94,0.1)' : 'rgba(59,130,246,0.1)', color: r.level === 'AAA' ? '#16a34a' : '#2563eb', borderRadius: 4, padding: '1px 6px' }}>{r.level}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  )
}

function ColorSwatch({ name, hex, token, primary, soft }: any) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard?.writeText(hex); setCopied(true); setTimeout(() => setCopied(false), 1500) }
  return (
    <div onClick={copy} title={copied ? 'Copié !' : 'Cliquer pour copier'} style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', border: `1.5px solid ${primary ? 'var(--color-navy)' : 'var(--color-border)'}`, cursor: 'pointer', transition: 'transform 0.15s', userSelect: 'none' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'scale(1)'}>
      <div style={{ height: 64, background: hex, border: soft ? '1px solid var(--color-border)' : undefined, borderBottom: '1px solid var(--color-border)', position: 'relative' }}>
        {primary && <div style={{ position: 'absolute', top: 8, right: 8, width: 20, height: 20, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>★</div>}
        {copied && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', color: '#fff', fontSize: 11, fontWeight: 700 }}>Copié !</div>}
      </div>
      <div style={{ padding: '10px 12px' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 2 }}>{name}</div>
        <div style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--color-orange)', fontWeight: 600, marginBottom: 3 }}>{hex.startsWith('rgba') ? hex.slice(0, 22) + '…' : hex}</div>
        <div style={{ fontSize: 9.5, color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>{token}</div>
      </div>
    </div>
  )
}

// ── Typography ───────────────────────────────────────────────────────────────
function TypographyTab() {
  const scale = [
    { label: 'Display', size: '52px', lh: '1.1', weight: '800', family: 'Manrope', sample: 'Check Créations Digitales' },
    { label: 'H1', size: '38px', lh: '1.15', weight: '800', family: 'Manrope', sample: 'Titre principal de page' },
    { label: 'H2', size: '30px', lh: '1.2', weight: '700', family: 'Manrope', sample: 'Titre de section' },
    { label: 'H3', size: '24px', lh: '1.25', weight: '700', family: 'Manrope', sample: 'Sous-section et carte' },
    { label: 'H4', size: '20px', lh: '1.3', weight: '600', family: 'Manrope', sample: 'Titre de composant' },
    { label: 'H5', size: '16px', lh: '1.35', weight: '600', family: 'Manrope', sample: 'Label important' },
    { label: 'Body L', size: '16px', lh: '1.65', weight: '400', family: 'Inter', sample: 'Texte de corps principal, lisible à 60cm.' },
    { label: 'Body M', size: '14px', lh: '1.65', weight: '400', family: 'Inter', sample: 'Corps standard pour la majorité des contenus.' },
    { label: 'Body S', size: '13px', lh: '1.6', weight: '400', family: 'Inter', sample: 'Texte secondaire, descriptions, aide.' },
    { label: 'Label', size: '12px', lh: '1.4', weight: '600', family: 'Inter', sample: 'LABEL · UPPERCASE · TRACKING' },
    { label: 'Caption', size: '11px', lh: '1.4', weight: '500', family: 'Inter', sample: 'Métadonnées, notes, timestamps, hints' },
  ]

  return (
    <div>
      {/* Font families */}
      <Section title="Familles typographiques">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div style={{ background: 'var(--color-navy)', borderRadius: 16, padding: '32px 36px' }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Display & Titres</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: '-0.025em', lineHeight: 1, marginBottom: 6 }}>Manrope</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>Sans-serif géométrique humaniste</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.03em', lineHeight: 1.8 }}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
              abcdefghijklmnopqrstuvwxyz<br />
              0123456789 &amp; @#!?→←
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              {[400, 500, 600, 700, 800].map(w => (
                <div key={w} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: w, fontSize: 18, color: '#fff', lineHeight: 1 }}>Aa</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{w}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 16, padding: '32px 36px', border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--color-text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Corps & Interface</div>
            <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 40, color: 'var(--color-navy)', letterSpacing: '-0.02em', lineHeight: 1, marginBottom: 6 }}>Inter</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--color-text-muted)', marginBottom: 20 }}>Sans-serif humaniste polyvalent</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--color-text-muted)', letterSpacing: '0.02em', lineHeight: 1.8 }}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
              abcdefghijklmnopqrstuvwxyz<br />
              0123456789 &amp; @#!?→←
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              {[300, 400, 500, 600, 700].map(w => (
                <div key={w} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontWeight: w, fontSize: 18, color: 'var(--color-navy)', lineHeight: 1 }}>Aa</div>
                  <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginTop: 4 }}>{w}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Scale */}
      <Section title="Échelle typographique">
        <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 14, overflow: 'hidden' }}>
          {scale.map((t, i) => (
            <div key={t.label} style={{ padding: '16px 24px', borderBottom: i < scale.length - 1 ? '1px solid var(--color-border-light)' : undefined, display: 'grid', gridTemplateColumns: '80px 1fr 60px 60px 80px', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}>{t.label}</div>
              <div style={{ fontFamily: t.family === 'Manrope' ? 'var(--font-display)' : 'var(--font-body)', fontSize: t.size, fontWeight: t.weight as any, color: 'var(--color-text-primary)', lineHeight: t.lh, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.sample}</div>
              <div style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--color-orange)', fontWeight: 700, textAlign: 'right' }}>{t.size}</div>
              <div style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--color-text-muted)', textAlign: 'right' }}>{t.weight}</div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 10, fontWeight: 700, background: t.family === 'Manrope' ? 'rgba(15,39,73,0.08)' : 'rgba(241,154,64,0.12)', color: t.family === 'Manrope' ? 'var(--color-navy)' : '#b8640a', borderRadius: 4, padding: '2px 7px' }}>{t.family}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

// ── Spacing ──────────────────────────────────────────────────────────────────
function SpacingTab() {
  const steps = [
    { name: '1', px: 4, usage: 'Gap interne micro, offset' },
    { name: '2', px: 8, usage: 'Padding compact, gap icône/texte' },
    { name: '3', px: 12, usage: 'Padding badge, gap section dense' },
    { name: '4', px: 16, usage: 'Padding card, gap standard ★' },
    { name: '5', px: 20, usage: 'Padding composant, gap moyen' },
    { name: '6', px: 24, usage: 'Padding section, gap large ★' },
    { name: '8', px: 32, usage: 'Espacement majeur entre composants' },
    { name: '10', px: 40, usage: 'Padding hero, sections importantes' },
    { name: '12', px: 48, usage: 'Sections larges, espacement page' },
    { name: '16', px: 64, usage: 'Marges hero, padding desktop ★' },
  ]

  return (
    <div>
      <Section title="Grille d'espacement — base 4px">
        <div style={{ padding: '16px 20px', background: 'rgba(241,154,64,0.08)', borderRadius: 10, borderLeft: '3px solid var(--color-orange)', marginBottom: 20, fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--color-navy)' }}>Règle fondamentale</strong> — Toutes les valeurs d'espacement sont des multiples de 4px. Cela garantit une cohérence visuelle et facilite les calculs. Les valeurs marquées ★ sont les plus utilisées.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {steps.map(s => (
            <div key={s.name} style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 10, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: Math.min(s.px * 1.5, 96), height: 20, background: 'var(--color-navy)', borderRadius: 4, flexShrink: 0, minWidth: 4 }} />
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', flex: 1 }}>
                <code style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-navy)', minWidth: 32 }}>{s.px}px</code>
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)', background: 'var(--color-bg)', padding: '2px 8px', borderRadius: 5, fontFamily: 'monospace', fontWeight: 600 }}>sp-{s.name}</span>
                <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{s.usage}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Grille de mise en page">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
          {[
            { name: 'Mobile', cols: '4 colonnes', gutter: '16px', margin: '16px', max: '480px' },
            { name: 'Tablette', cols: '8 colonnes', gutter: '20px', margin: '24px', max: '1024px' },
            { name: 'Desktop', cols: '12 colonnes', gutter: '24px', margin: '48px', max: '1280px' },
          ].map(g => (
            <div key={g.name} style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
              <div style={{ padding: '10px 14px', background: 'var(--color-navy)', fontSize: 12, fontWeight: 700, color: '#fff' }}>{g.name}</div>
              <div style={{ padding: '14px' }}>
                {[['Colonnes', g.cols], ['Gouttière', g.gutter], ['Marge', g.margin], ['Max width', g.max]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-border-light)', fontSize: 12 }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>{k}</span>
                    <span style={{ fontWeight: 700, color: 'var(--color-navy)', fontFamily: 'monospace' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function IconsTab() {
  const icons = [
    { name: 'Accueil', path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
    { name: 'Dashboard', path: 'M18 20V10M12 20V4M6 20v-6' },
    { name: 'Projets', path: 'M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z' },
    { name: 'Équipe', path: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75' },
    { name: 'Analytique', path: 'M22 12h-4l-3 9L9 3l-3 9H2' },
    { name: 'Stats', path: 'M18 20V10M12 20V4M6 20v-6' },
    { name: 'Message', path: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z' },
    { name: 'Email', path: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6' },
    { name: 'Notification', path: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0' },
    { name: 'Paramètres', path: 'M12 15a3 3 0 100-6 3 3 0 000 6z' },
    { name: 'Sécurité', path: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z' },
    { name: 'Facturation', path: 'M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6' },
    { name: 'Éditer', path: 'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z' },
    { name: 'Supprimer', path: 'M3 6h18M8 6V4h8v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6' },
    { name: 'Chercher', path: 'M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z' },
    { name: 'Filtrer', path: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z' },
    { name: 'Exporter', path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12' },
    { name: 'Importer', path: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3' },
    { name: 'Calendrier', path: 'M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18' },
    { name: 'Fichier', path: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6' },
    { name: 'Lien', path: 'M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71' },
    { name: 'Plus', path: 'M12 5v14M5 12h14' },
    { name: 'Fermer', path: 'M18 6L6 18M6 6l12 12' },
    { name: 'Check', path: 'M20 6L9 17l-5-5' },
  ]

  const [activeColor, setActiveColor] = useState<'navy' | 'orange' | 'gray'>('navy')
  const colorMap = { navy: 'var(--color-navy)', orange: 'var(--color-orange)', gray: 'var(--color-text-muted)' }

  return (
    <div>
      <Section title="Bibliothèque d'icônes — Style linéaire">
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', marginRight: 4 }}>Couleur :</span>
          {(['navy', 'orange', 'gray'] as const).map(c => (
            <button key={c} onClick={() => setActiveColor(c)} style={{ padding: '6px 14px', borderRadius: 8, background: activeColor === c ? 'var(--color-navy)' : '#fff', border: `1.5px solid ${activeColor === c ? 'var(--color-navy)' : 'var(--color-border)'}`, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: activeColor === c ? '#fff' : 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: colorMap[c], border: c === 'gray' ? undefined : undefined }} />
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, fontSize: 12, color: 'var(--color-text-muted)' }}>
            <span>Trait : 1.75px</span>
            <span>·</span>
            <span>Taille : 20–24px</span>
            <span>·</span>
            <span>Style : Linéaire</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: 10 }}>
          {icons.map(icon => (
            <div key={icon.name} style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 12, padding: '16px 12px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = colorMap[activeColor]; (e.currentTarget as HTMLElement).style.background = 'var(--color-bg)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.background = '#fff' }}>
              <div style={{ width: 40, height: 40, background: 'var(--color-bg)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colorMap[activeColor]} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon.path} />
                </svg>
              </div>
              <div style={{ fontSize: 10, color: 'var(--color-text-secondary)', fontWeight: 500, lineHeight: 1.3 }}>{icon.name}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, padding: '14px 18px', background: 'rgba(241,154,64,0.08)', borderRadius: 10, borderLeft: '3px solid var(--color-orange)' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-navy)', marginBottom: 6 }}>Règles d'utilisation</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8, fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
            <div>· Bleu nuit pour les icônes de navigation par défaut</div>
            <div>· Orange pour les icônes actives, importantes ou en accent</div>
            <div>· Gris pour les icônes secondaires et désactivées</div>
            <div>· Toujours accompagner d'un label ou d'un tooltip</div>
            <div>· Ne jamais utiliser la couleur seule pour indiquer un état</div>
            <div>· Taille minimum : 16px · Standard : 20px · Large : 24px</div>
          </div>
        </div>
      </Section>
    </div>
  )
}

// ── Shared ────────────────────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: 'var(--color-navy)', margin: 0, whiteSpace: 'nowrap' }}>{title}</h2>
        <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
      </div>
      {children}
    </div>
  )
}

function BrandCard({ bg, textColor, logoStroke, logoFill, bordered }: any) {
  return (
    <div style={{ background: bg, border: bordered ? '1px solid var(--color-border)' : undefined, borderRadius: 16, padding: '36px 40px', display: 'flex', alignItems: 'center', gap: 20, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%', border: `12px solid ${textColor === '#fff' ? 'rgba(241,154,64,0.12)' : 'rgba(15,39,73,0.05)'}` }} />
      <div style={{ width: 60, height: 60, background: logoFill, borderRadius: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
        <svg width="32" height="26" viewBox="0 0 20 16" fill="none">
          <path d="M2 8.5L7.5 14L18 3" stroke={logoStroke} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: textColor, letterSpacing: '-0.025em', lineHeight: 1 }}>Check</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 10, color: 'var(--color-orange)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 3 }}>Créations Digitales</div>
      </div>
    </div>
  )
}
