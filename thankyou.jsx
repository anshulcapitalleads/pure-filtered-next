/* global React, ReactDOM, Icon, Button, Stars, Nav, Footer, applyAccentVars */
const { useState: useTYState, useEffect: useTYEffect } = React;

function ThankYou() {
  const [worry, setWorry] = useTYState('');
  useTYEffect(() => {
    try { setWorry(sessionStorage.getItem('pf_worry') || ''); } catch (e) {}
  }, []);

  const steps = [
    { icon: 'phone-call', title: 'We’ll give you a quick call', body: 'A friendly Pure Filtered specialist will reach out to confirm a few details.' },
    { icon: 'clipboard-check', title: 'Free in-home water assessment', body: 'We’ll assess your water and recommend the right whole-home system.' },
    { icon: 'droplets', title: 'Cleaner water at every tap', body: 'Get set up on the $0 upfront, 0% interest plan — no hidden fees.' },
  ];

  return (
    <div style={applyAccentVars('#0ea5e9')}>
      <Nav solid />
      <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, var(--water-50) 0%, #ffffff 70%)' }}>
        <div className="pf-hero-field" aria-hidden="true">
          <div className="pf-blob" style={{ width: 480, height: 480, top: -160, right: -120, background: 'radial-gradient(circle, rgba(56,189,248,0.45), transparent 70%)' }} />
          <div className="pf-blob" style={{ width: 420, height: 420, top: 80, left: -180, background: 'radial-gradient(circle, rgba(14,165,233,0.3), transparent 70%)', animationDelay: '5s' }} />
        </div>
        <div className="pf-container" style={{ position: 'relative', padding: 'clamp(56px, 8vw, 110px) 0 clamp(48px, 6vw, 80px)', textAlign: 'center', maxWidth: 780 }}>
          <div style={{
            width: 88, height: 88, borderRadius: '50%', margin: '0 auto 26px',
            display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)',
            boxShadow: '0 18px 44px var(--accent-glow)',
          }}>
            <Icon name="check" size={46} strokeWidth={2.5} />
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 14 }}>Thank You</div>
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(32px, 4.6vw, 56px)', lineHeight: 1.06, letterSpacing: '-0.03em', color: 'var(--navy-800)', margin: '0 0 18px', textWrap: 'balance' }}>
            You’re one step closer to <span className="pf-em" style={{ color: 'var(--accent)' }}>cleaner water</span>
          </h1>
          <p style={{ fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.55, color: 'var(--fg-2)', maxWidth: 620, margin: '0 auto 14px', fontWeight: 500 }}>
            Thanks for taking the first step. {worry ? `We’ve noted your main concern — “${worry}” — and ` : 'A Pure Filtered specialist '} will be in touch shortly to help you experience cleaner, softer, and healthier water at every tap in your home.
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9, marginTop: 10 }}>
            <Stars size={17} /><span style={{ fontSize: 14, color: 'var(--fg-2)', fontWeight: 600 }}>$0 Upfront · 0% Interest · Made in Australia</span>
          </div>
        </div>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 'clamp(40px,5vw,80px)' }} aria-hidden="true">
          <path d="M0,42 C240,86 480,86 720,54 C960,22 1200,22 1440,52 L1440,90 L0,90 Z" fill="var(--bg-page)" />
        </svg>
      </section>

      <section style={{ background: 'var(--bg-page)', padding: 'clamp(40px, 6vw, 80px) 0' }}>
        <div className="pf-container">
          <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: 'clamp(24px, 3vw, 36px)', letterSpacing: '-0.025em', color: 'var(--navy-800)', margin: '0 0 clamp(28px,4vw,48px)' }}>
            What happens <span className="pf-em" style={{ color: 'var(--accent)' }}>next</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 22 }}>
            {steps.map((s, i) => (
              <div key={s.title} style={{ position: 'relative', background: '#fff', borderRadius: 'var(--card-radius)', padding: 30, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ position: 'absolute', top: 22, right: 26, fontSize: 40, fontWeight: 800, color: 'var(--accent-soft-2)', letterSpacing: '-0.04em' }}>0{i + 1}</div>
                <div style={{ width: 54, height: 54, borderRadius: 15, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)', marginBottom: 20 }}>
                  <Icon name={s.icon} size={26} strokeWidth={1.8} />
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: 'var(--navy-800)', margin: '0 0 8px', letterSpacing: '-0.01em' }}>{s.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--fg-2)', margin: 0 }}>{s.body}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'clamp(32px,4vw,48px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <a href="tel:1300946039" style={{ textDecoration: 'none' }}>
              <Button kind="secondary" size="lg" icon={null} iconLeft="phone">Call us now: 1300 946 039</Button>
            </a>
            <a href="Pure Filtered Landing.html" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14.5, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none' }}>
              <Icon name="arrow-left" size={16} /> Back to home
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ThankYou />);
