/* global React, Icon, Button, Stars */
/* Pure Filtered — shared chrome (Logo, Nav, Footer) used by all pages. */
const { useState: useShellState, useEffect: useShellEffect } = React;

function goToQuiz() {
  const el = document.getElementById('quiz');
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 88;
    window.scrollTo({ top: y, behavior: 'smooth' });
  } else {
    window.location.href = 'Pure Filtered Landing.html#quiz';
  }
}

/* ---- Brand logo ---- */
function Logo({ light = false, size = 26 }) {
  return (
    <a href="Pure Filtered Landing.html" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
      <span style={{ display: 'inline-flex', width: size + 6, height: size + 6 }}>
        <svg width={size + 6} height={size + 6} viewBox="0 0 32 32" fill="none">
          <path d="M16 2.5C16 2.5 5.5 14 5.5 21.2 5.5 27 10.2 30.5 16 30.5 21.8 30.5 26.5 27 26.5 21.2 26.5 14 16 2.5 16 2.5Z" fill="var(--accent)" />
          <path d="M16 2.5C16 2.5 5.5 14 5.5 21.2 5.5 27 10.2 30.5 16 30.5" fill="var(--water-600)" opacity="0.55" />
          <ellipse cx="12.4" cy="20" rx="2.4" ry="3.4" fill="#fff" opacity="0.55" transform="rotate(-20 12.4 20)" />
        </svg>
      </span>
      <span style={{ fontSize: size * 0.74, fontWeight: 800, letterSpacing: '-0.02em' }}>
        <span style={{ color: light ? '#fff' : 'var(--navy-800)' }}>Pure</span>
        <span style={{ color: 'var(--accent)' }}> Filtered</span>
      </span>
    </a>
  );
}

/* ---- Sticky top nav ---- */
function Nav({ solid = false }) {
  const [scrolled, setScrolled] = useShellState(solid);
  useShellEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.pageYOffset > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [solid]);
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 260ms var(--ease-out)',
    }}>
      <div className="pf-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <Logo />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <a href="tel:1300946039" className="pf-nav-phone" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--fg-2)', textDecoration: 'none', fontSize: 15, fontWeight: 600 }}>
            <Icon name="phone" size={16} /> 1300 946 039
          </a>
          <Button kind="primary" size="sm" icon="arrow-right" onClick={goToQuiz}>Check Eligibility</Button>
        </div>
      </div>
    </header>
  );
}

/* ---- Footer (exact content from live page) ---- */
function Footer() {
  return (
    <footer style={{ background: 'var(--navy-900)', color: '#fff' }}>
      <div className="pf-container" style={{ padding: 'clamp(48px, 6vw, 80px) 0 40px' }}>
        <div className="pf-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 'clamp(32px, 5vw, 64px)', marginBottom: 40 }}>
          <div>
            <div style={{ marginBottom: 18 }}><Logo light /></div>
            <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14.5, lineHeight: 1.7, margin: 0, maxWidth: 520 }}>
              Pure Filtered operates as a third-party referral service, connecting Australians with high-quality whole home water filtration solutions to improve water quality and safety. The information provided on this website is intended for informational purposes only and does not constitute professional advice. By accessing our website, you are consenting to our Privacy Policy.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 16px', color: '#fff' }}>Get In Touch</h4>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12, color: 'rgba(255,255,255,0.7)', fontSize: 15 }}>
              <li><a href="tel:1300946039" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: 'inherit', textDecoration: 'none' }}><Icon name="phone" size={15} /> 1300 946 039</a></li>
              <li><a href="Pure Filtered Privacy Policy.html" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: 'inherit', textDecoration: 'none' }}><Icon name="shield" size={15} /> Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '24px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ fontSize: 12.5, lineHeight: 1.65, color: 'rgba(255,255,255,0.42)', margin: 0 }}>
            Please note that we may receive compensation from our partners should you choose to purchase products or services through our recommendations. Product performance may vary based on individual water conditions, installation, and usage. For personalised advice, we recommend consulting with a certified water quality expert.
          </p>
          <p style={{ fontSize: 12.5, lineHeight: 1.65, color: 'rgba(255,255,255,0.42)', margin: 0, fontStyle: 'italic' }}>
            Pure Filtered is a marketing website and is not a manufacturer. We pass your details on to trusted suppliers who handle the fulfilment and customer support, and we may receive a referral fee for these services.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center', paddingTop: 22, borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
          <span>© Copyright 2026 Pure Filtered. All Rights Reserved.</span>
          <a href="Pure Filtered Privacy Policy.html" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontWeight: 600 }}>Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Logo, Nav, Footer, goToQuiz });
