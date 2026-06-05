/* global React, ReactDOM, Icon, Nav, Footer, applyAccentVars */

const PF_PRIVACY = [
  { id: 'intro', h: 'Introduction', body: [
    'This Privacy Policy explains how Pure Filtered ("we", "us", or "our") collects, uses, discloses, and protects your personal information when you visit our website or submit an enquiry. By accessing our website, you consent to the practices described in this policy.',
    'Pure Filtered operates as a third-party referral service, connecting Australians with high-quality whole home water filtration solutions to improve water quality and safety.',
  ] },
  { id: 'collect', h: 'Information We Collect', body: [
    'We may collect personal information that you voluntarily provide to us, including your name, email address, phone number, postcode, and details about your water-quality concerns submitted through our eligibility form.',
    'We may also automatically collect technical information such as your IP address, browser type, device information, and how you interact with our website through cookies and similar technologies.',
  ] },
  { id: 'use', h: 'How We Use Your Information', body: [
    'We use the information we collect to respond to your enquiries, assess your eligibility, arrange a water assessment, and connect you with our trusted supplier partners.',
    'We may also use your information to improve our website, communicate relevant offers, and comply with our legal obligations. We do not sell your personal information.',
  ] },
  { id: 'share', h: 'How We Share Your Information', body: [
    'Pure Filtered is a marketing website and is not a manufacturer. We pass your details on to trusted suppliers who handle the fulfilment and customer support, and we may receive a referral fee for these services.',
    'We may also disclose information to service providers who assist us in operating our website, and where required by law.',
  ] },
  { id: 'cookies', h: 'Cookies & Tracking', body: [
    'Our website uses cookies and similar technologies to understand how visitors use the site and to measure the performance of our marketing. You can control cookies through your browser settings, though disabling them may affect how the website functions.',
  ] },
  { id: 'security', h: 'Data Security', body: [
    'We take reasonable steps to protect your personal information from misuse, loss, and unauthorised access. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.',
  ] },
  { id: 'rights', h: 'Your Rights & Choices', body: [
    'You may request access to, or correction of, the personal information we hold about you. You may also ask us to stop contacting you at any time by using the contact details below.',
  ] },
  { id: 'contact', h: 'Contact Us', body: [
    'If you have any questions about this Privacy Policy or how we handle your personal information, please get in touch on 1300 946 039.',
  ] },
];

function PrivacyPolicy() {
  return (
    <div style={applyAccentVars('#0ea5e9')}>
      <Nav solid />

      {/* header band */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, var(--water-50) 0%, #ffffff 100%)' }}>
        <div className="pf-hero-field" aria-hidden="true">
          <div className="pf-blob" style={{ width: 420, height: 420, top: -150, right: -100, background: 'radial-gradient(circle, rgba(56,189,248,0.4), transparent 70%)' }} />
        </div>
        <div className="pf-container" style={{ position: 'relative', padding: 'clamp(48px, 7vw, 96px) 0 clamp(32px, 4vw, 56px)', maxWidth: 820 }}>
          <a href="Pure Filtered Landing.html" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none', marginBottom: 18 }}>
            <Icon name="arrow-left" size={16} /> Back to home
          </a>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>Legal</div>
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(34px, 4.6vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--navy-800)', margin: '0 0 14px' }}>
            Privacy <span className="pf-em" style={{ color: 'var(--accent)' }}>Policy</span>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--fg-3)', margin: 0 }}>Last updated 1 January 2026</p>
        </div>
      </section>

      {/* body */}
      <section style={{ background: 'var(--bg-surface)', padding: 'clamp(40px, 5vw, 72px) 0 clamp(56px, 7vw, 96px)' }}>
        <div className="pf-container" style={{ maxWidth: 820 }}>
          <div className="pf-privacy-layout" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'clamp(28px, 4vw, 56px)', alignItems: 'start' }}>
            {/* TOC */}
            <nav className="pf-privacy-toc" style={{ position: 'sticky', top: 96 }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--fg-3)', marginBottom: 14 }}>On this page</div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {PF_PRIVACY.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} style={{ fontSize: 14.5, color: 'var(--fg-2)', textDecoration: 'none', fontWeight: 500, lineHeight: 1.4, display: 'block' }}>{s.h}</a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* sections */}
            <div>
              <div style={{ padding: '18px 22px', borderRadius: 16, background: 'var(--accent-soft)', border: '1px solid var(--accent-soft-2)', display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 40 }}>
                <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}><Icon name="shield-check" size={20} /></span>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--fg-2)' }}>Your privacy matters to us. This page explains, in plain language, what we collect and how we use it.</p>
              </div>

              {PF_PRIVACY.map((s, i) => (
                <div key={s.id} id={s.id} style={{ marginBottom: 40, scrollMarginTop: 96 }}>
                  <h2 style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 'clamp(22px, 2.6vw, 28px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--navy-800)', margin: '0 0 16px' }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: 'var(--accent-soft-2)', fontFeatureSettings: '"tnum"' }}>{String(i + 1).padStart(2, '0')}</span>
                    {s.h}
                  </h2>
                  {s.body.map((p, j) => (
                    <p key={j} style={{ fontSize: 16.5, lineHeight: 1.72, color: 'var(--fg-2)', margin: '0 0 14px', textWrap: 'pretty' }}>{p}</p>
                  ))}
                </div>
              ))}

              <div style={{ marginTop: 8, padding: 24, borderRadius: 'var(--card-radius)', background: 'var(--bg-page)', border: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 46, height: 46, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)' }}><Icon name="phone" size={22} /></span>
                  <div>
                    <div style={{ fontSize: 14, color: 'var(--fg-3)' }}>Questions about your privacy?</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)' }}>1300 946 039</div>
                  </div>
                </div>
                <span style={{ fontSize: 12.5, color: 'var(--fg-3)', fontStyle: 'italic', maxWidth: 320 }}>This policy is a design draft and should be reviewed by a qualified legal professional before publication.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PrivacyPolicy />);
