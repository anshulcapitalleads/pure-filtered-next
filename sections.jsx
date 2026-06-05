/* global React, Quiz, Button, Chip, Eyebrow, Heading, Stars, Section, Icon, Reveal, goToQuiz */
const { useState: useSState, useEffect: useSEffect } = React;

/* ---- Hero ---- (exact headline + subheadline from live page) */
function Hero({ layout = 'centered', cardStyle = 'glass' }) {
  const split = layout === 'split';
  const copy = (
    <React.Fragment>
      <div style={{ textAlign: split ? 'left' : 'center' }}>
        <Chip kind="soft" icon="badge-check" style={{ marginBottom: 22 }}>$0 Upfront · 0% Interest · Made in Australia</Chip>
      </div>
      <h1 style={{
        fontWeight: 800, fontSize: 'clamp(32px, 4.6vw, 56px)', lineHeight: 1.06,
        letterSpacing: '-0.03em', color: 'var(--navy-800)', margin: '0 0 18px',
        textWrap: 'balance', textAlign: split ? 'left' : 'center',
      }}>
        Get The Most Advanced Whole Home Water Filtration System For{' '}
        <span className="pf-em" style={{ color: 'var(--accent)' }}>$0 Upfront &amp; 0% Interest</span>
      </h1>
      <p style={{
        fontSize: 'clamp(17px, 2vw, 20px)', lineHeight: 1.55, color: 'var(--fg-2)',
        maxWidth: split ? 520 : 640, margin: split ? '0 0 26px' : '0 auto 26px',
        textAlign: split ? 'left' : 'center', textWrap: 'pretty', fontWeight: 500,
      }}>
        Experience cleaner, softer, and healthier water at every tap in your home.
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(16px,3vw,30px)', flexWrap: 'wrap', justifyContent: split ? 'flex-start' : 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
          <Stars size={17} />
          <span style={{ fontSize: 14, color: 'var(--fg-2)', fontWeight: 600 }}>Rated by Aussie homes</span>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--fg-2)', fontWeight: 600 }}>
          <span style={{ color: 'var(--accent)' }}><Icon name="shield-check" size={18} /></span> Filters up to 98.5% of impurities
        </div>
      </div>
    </React.Fragment>
  );

  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, var(--water-50) 0%, #ffffff 62%)' }}>
      <div className="pf-hero-field" aria-hidden="true">
        <div className="pf-blob" style={{ width: 520, height: 520, top: -160, right: -120, background: 'radial-gradient(circle, rgba(56,189,248,0.5), transparent 70%)' }} />
        <div className="pf-blob" style={{ width: 460, height: 460, top: 120, left: -180, background: 'radial-gradient(circle, rgba(14,165,233,0.35), transparent 70%)', animationDelay: '4s' }} />
        <div className="pf-blob" style={{ width: 360, height: 360, bottom: -120, left: '40%', background: 'radial-gradient(circle, rgba(125,211,252,0.4), transparent 70%)', animationDelay: '8s' }} />
      </div>

      <div className="pf-container" style={{ position: 'relative', padding: 'clamp(40px, 6vw, 72px) 0 clamp(56px, 8vw, 96px)' }}>
        {split ? (
          <div className="pf-hero-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px, 5vw, 64px)', alignItems: 'center' }}>
            <Reveal>{copy}</Reveal>
            <Reveal delay={120}><Quiz cardStyle={cardStyle} /></Reveal>
          </div>
        ) : (
          <React.Fragment>
            <Reveal style={{ maxWidth: 780, margin: '0 auto clamp(34px, 5vw, 52px)' }}>{copy}</Reveal>
            <Reveal delay={120}><Quiz cardStyle={cardStyle} /></Reveal>
          </React.Fragment>
        )}
      </div>

      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 'clamp(40px,5vw,80px)' }} aria-hidden="true">
        <path d="M0,42 C240,86 480,86 720,54 C960,22 1200,22 1440,52 L1440,90 L0,90 Z" fill="var(--bg-page)" />
      </svg>
    </section>
  );
}

/* ---- Benefits ---- (exact heading, subtext, and 4 points from live page) */
function BenefitCard({ icon, title, body, delay }) {
  const [hover, setHover] = useSState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: '#fff', borderRadius: 'var(--card-radius)', padding: 28,
          border: `1px solid ${hover ? 'var(--accent-soft-2)' : 'var(--border)'}`,
          boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
          transform: hover ? 'translateY(-4px)' : 'none',
          transition: 'all 240ms var(--ease-out)', height: '100%',
        }}
      >
        <div style={{
          width: 56, height: 56, borderRadius: 16, marginBottom: 20,
          display: 'grid', placeItems: 'center',
          background: hover ? 'var(--accent)' : 'var(--accent-soft)',
          color: hover ? '#fff' : 'var(--accent)',
          transition: 'all 240ms var(--ease-out)',
        }}>
          <Icon name={icon} size={28} strokeWidth={1.8} />
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy-800)', margin: '0 0 10px', letterSpacing: '-0.01em' }}>{title}</h3>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'var(--fg-2)', margin: 0 }}>{body}</p>
      </div>
    </Reveal>
  );
}

function Benefits() {
  const items = [
    { icon: 'heart-pulse', title: 'Improved Health at Every Tap', body: 'Access clean, healthy water throughout your home. Enjoy the level of health you deserve.' },
    { icon: 'sparkles', title: 'Enhanced Skin & Hair Care', body: 'Feel softer skin and hair by reducing chlorine and impurities in your water.' },
    { icon: 'recycle', title: 'Reduce Your Plastic Footprint', body: 'Minimize plastic use and cut down on harsh chemicals with a home water filter.' },
    { icon: 'house-plug', title: 'Protect Your Home & Appliances', body: 'Prevent limescale build-up and extend the life of your appliances.' },
  ];
  return (
    <Section tone="muted" id="benefits">
      <Reveal><Eyebrow>Our Benefits</Eyebrow></Reveal>
      <Reveal delay={60}><Heading before="Pure, Clean Water for" accent="Every Home" /></Reveal>
      <Reveal delay={100}>
        <p style={{ textAlign: 'center', fontSize: 19, color: 'var(--fg-2)', maxWidth: 560, margin: '16px auto 0' }}>Protect Your Health, Your Home, and the Planet.</p>
      </Reveal>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 22, marginTop: 'clamp(36px, 5vw, 56px)' }}>
        {items.map((it, i) => <BenefitCard key={it.title} {...it} delay={i * 90} />)}
      </div>
    </Section>
  );
}

/* ---- Product ---- (exact 3 bullets from live page) */
function Product() {
  const bullets = [
    'Made in Australia for Australian Conditions',
    'Filters up to 98.5% of impurities, including chlorine and heavy metals',
    'Maintains pressure with up to 48 L/min flow rate.',
  ];
  return (
    <Section tone="surface" id="product">
      <div className="pf-product-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px, 5vw, 72px)', alignItems: 'center' }}>
        {/* image side — real product infographic (carries its own card + shadow) */}
        <Reveal>
          <img
            src="pure-filtered/product-photo.png"
            alt="Pure Filtered 3 x 20-inch whole-home water filtration system with stainless steel frame"
            style={{ width: '100%', display: 'block' }}
          />
        </Reveal>

        {/* copy side */}
        <div>
          <Reveal><Eyebrow align="left">The System</Eyebrow></Reveal>
          <Reveal delay={60}><Heading before="Advanced filtration, built" accent="for Australia" align="left" /></Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, margin: '28px 0' }}>
            {bullets.map((b, i) => (
              <Reveal key={b} delay={100 + i * 70}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: 9, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)', marginTop: 1 }}>
                    <Icon name="check" size={18} strokeWidth={2.5} />
                  </span>
                  <div style={{ fontSize: 17.5, fontWeight: 600, color: 'var(--navy-800)', lineHeight: 1.4 }}>{b}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={320}>
            <Button kind="primary" size="lg" icon="arrow-right" onClick={goToQuiz} style={{ marginTop: 8 }}>Check My Eligibility</Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ---- Sticky mobile CTA (DS-sanctioned conversion aid; not a content section) ---- */
function StickyMobileCTA() {
  const [show, setShow] = useSState(false);
  useSEffect(() => {
    const onScroll = () => setShow(window.pageYOffset > 620);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="pf-sticky-cta" style={{
      position: 'fixed', left: 12, right: 12, bottom: 12, zIndex: 60,
      display: 'none', alignItems: 'center', justifyContent: 'space-between', gap: 12,
      padding: '10px 12px 10px 18px', borderRadius: 16,
      background: 'rgba(10,22,40,0.96)', backdropFilter: 'blur(10px)',
      boxShadow: '0 12px 32px rgba(10,22,40,0.4)',
      transform: show ? 'translateY(0)' : 'translateY(140%)',
      transition: 'transform 320ms var(--ease-out)',
    }}>
      <div style={{ color: '#fff', lineHeight: 1.2 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>$0 Upfront · 0% Interest</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Check eligibility in 60s</div>
      </div>
      <Button kind="primary" size="sm" icon="arrow-right" onClick={goToQuiz}>Start</Button>
    </div>
  );
}

Object.assign(window, { Hero, Benefits, Product, StickyMobileCTA });
