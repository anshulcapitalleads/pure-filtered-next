'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Icon, Reveal } from '@/components/ui';
import { Nav, Footer } from '@/components/Shell';

const bullets = [
  'Crystal clear, safe, great-tasting drinking water',
  'Removal of all chemicals from your tap water',
  'Softer skin and shinier hair',
  'No more expensive bottled water and filters',
  'Better tasting coffee, tea, and food',
  'Cleaner, chemical free showers',
  'Protected plumbing by reducing mineral buildup',
];

const steps = [
  {
    icon: 'calendar-check',
    title: 'Technician Visit Arranged',
    body: 'Our trusted partner will arrange a visit from their water filtration technician at a time that works best for you.',
  },
  {
    icon: 'droplets',
    title: 'Free Water Analysis',
    body: "They'll do a free water analysis test to check for hidden contaminants and share helpful solutions with you.",
  },
  {
    icon: 'badge-check',
    title: '$0 Down · 0% Interest',
    body: "If you're happy, they'll guide you through their $0 down and 0% interest offer and everything else you need to know.",
  },
];

function ThankYouContent() {
  const searchParams = useSearchParams();
  const firstName = searchParams?.get('first_name') || '';
  const homeWaterSetupCopy = searchParams?.get('home_water_setup_copy') || '';

  return (
    <>
      <Nav solid />

      {/* ---- Hero ---- */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, var(--water-50) 0%, #ffffff 72%)' }}>
        <div className="pf-hero-field" aria-hidden="true">
          <div className="pf-blob" style={{ width: 480, height: 480, top: -160, right: -120, background: 'radial-gradient(circle, rgba(56,189,248,0.45), transparent 70%)' }} />
          <div className="pf-blob" style={{ width: 420, height: 420, top: 80, left: -180, background: 'radial-gradient(circle, rgba(14,165,233,0.3), transparent 70%)', animationDelay: '5s' }} />
          <div className="pf-blob" style={{ width: 340, height: 340, bottom: -80, left: '50%', background: 'radial-gradient(circle, rgba(125,211,252,0.35), transparent 70%)', animationDelay: '9s' }} />
        </div>

        <div className="pf-container" style={{ position: 'relative', padding: 'clamp(48px, 7vw, 96px) 0' }}>
          {/* Check badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div style={{
              width: 88, height: 88, borderRadius: '50%',
              display: 'grid', placeItems: 'center',
              background: 'var(--accent-soft)', color: 'var(--accent)',
              boxShadow: '0 18px 44px var(--accent-glow)',
            }}>
              <Icon name="check" size={46} strokeWidth={2.5} />
            </div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 14, textAlign: 'center' }}>
            Thank You
          </div>

          {/* Main heading */}
          <h1 style={{
            fontWeight: 800, fontSize: 'clamp(32px, 4.6vw, 58px)', lineHeight: 1.06,
            letterSpacing: '-0.03em', color: 'var(--navy-800)',
            margin: '0 0 24px', textAlign: 'center',
            textWrap: 'balance' as React.CSSProperties['textWrap'],
          }}>
            Congratulations{firstName ? ` ${firstName}` : ''}<span style={{ color: 'var(--accent)' }}>{firstName ? '.' : '!'}</span>
          </h1>

          {/* Content card - letter style */}
          <div style={{
            maxWidth: 720, margin: '0 auto',
            background: 'linear-gradient(165deg, rgba(255,255,255,0.88), rgba(255,255,255,0.72))',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 28,
            border: '1px solid rgba(255,255,255,0.75)',
            boxShadow: '0 24px 72px rgba(10,22,40,0.14), 0 6px 20px rgba(10,22,40,0.07)',
            padding: 'clamp(24px, 4vw, 44px)',
          }}>
            {/* Opening */}
            <p style={{ fontSize: 'clamp(16px, 1.8vw, 19px)', lineHeight: 1.65, color: 'var(--fg-2)', margin: '0 0 24px', fontWeight: 500 }}>
              You&apos;ve taken the first step towards getting pure, clean, safe water on demand at home.
            </p>

            {/* Which means */}
            <div style={{
              background: 'var(--accent-soft)', borderRadius: 18,
              border: '1px solid var(--accent-soft-2)',
              padding: 'clamp(16px, 2.5vw, 28px)',
              marginBottom: 24,
            }}>
              <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy-800)', margin: '0 0 16px', letterSpacing: '-0.01em' }}>
                Which means:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {bullets.map((b) => (
                  <div key={b} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{
                      flexShrink: 0, width: 24, height: 24, borderRadius: 7,
                      display: 'grid', placeItems: 'center',
                      background: 'var(--accent)', color: '#fff', marginTop: 1,
                    }}>
                      <Icon name="check" size={14} strokeWidth={2.5} />
                    </span>
                    <span style={{ fontSize: 15.5, color: 'var(--navy-800)', lineHeight: 1.5, fontWeight: 500 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Email notice */}
            <p style={{ fontSize: 'clamp(15px, 1.7vw, 17.5px)', lineHeight: 1.65, color: 'var(--fg-2)', margin: '0 0 16px' }}>
              An email has been sent to your inbox with what happens next, so please check your inbox now.
            </p>

            {/* Excitement */}
            <p style={{ fontSize: 'clamp(15px, 1.7vw, 17.5px)', lineHeight: 1.65, color: 'var(--fg-2)', margin: homeWaterSetupCopy ? '0 0 16px' : '0 0 28px' }}>
              We&apos;re excited to help you in never buying bottled water again while supporting the environment by reducing plastic waste from single-use bottles.
            </p>

            {/* Personalised line */}
            {homeWaterSetupCopy && (
              <p style={{ fontSize: 'clamp(15px, 1.7vw, 17.5px)', lineHeight: 1.65, color: 'var(--fg-2)', margin: '0 0 28px' }}>
                Based on your {homeWaterSetupCopy}, we&apos;ll find the perfect solution for you.
              </p>
            )}

            {/* Signature */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 22 }}>
              <p style={{
                fontFamily: 'var(--font-display)', fontStyle: 'italic',
                fontSize: 'clamp(17px, 2vw, 21px)', fontWeight: 600,
                color: 'var(--accent)', margin: '0 0 18px', lineHeight: 1.35,
              }}>
                &ldquo;No pressure, Just Pure Water.&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'var(--accent)', color: '#fff',
                  display: 'grid', placeItems: 'center',
                  fontSize: 18, fontWeight: 800, flexShrink: 0,
                }}>
                  C
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy-800)', letterSpacing: '-0.01em' }}>Claudine</div>
                  <div style={{ fontSize: 13, color: 'var(--fg-3)', fontWeight: 500, marginTop: 2 }}>Pure Filtered Success Team</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 'clamp(40px,5vw,80px)' }} aria-hidden="true">
          <path d="M0,42 C240,86 480,86 720,54 C960,22 1200,22 1440,52 L1440,90 L0,90 Z" fill="var(--bg-page)" />
        </svg>
      </section>

      {/* ---- What Happens Next ---- */}
      <section style={{ background: 'var(--bg-page)', padding: 'clamp(56px, 8vw, 104px) 0' }}>
        <div className="pf-container">
          <Reveal>
            <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: 'clamp(24px, 3vw, 38px)', letterSpacing: '-0.025em', color: 'var(--navy-800)', margin: '0 0 clamp(28px,4vw,52px)' }}>
              What happens <span className="pf-em" style={{ color: 'var(--accent)' }}>next</span>
            </h2>
          </Reveal>

          <div className="pf-steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22 }}>
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div style={{
                  position: 'relative', background: '#fff',
                  borderRadius: 'var(--card-radius)', padding: 30,
                  border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
                  height: '100%',
                }}>
                  <div style={{ position: 'absolute', top: 22, right: 26, fontSize: 38, fontWeight: 800, color: 'var(--accent-soft-2)', letterSpacing: '-0.04em', fontFeatureSettings: '"tnum"' }}>
                    0{i + 1}
                  </div>
                  <div style={{ width: 54, height: 54, borderRadius: 15, display: 'grid', placeItems: 'center', background: 'var(--accent-soft)', color: 'var(--accent)', marginBottom: 20 }}>
                    <Icon name={s.icon} size={26} strokeWidth={1.8} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy-800)', margin: '0 0 10px', letterSpacing: '-0.01em' }}>{s.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--fg-2)', margin: 0 }}>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Call CTA */}
          <Reveal delay={200}>
            <div style={{ textAlign: 'center', marginTop: 'clamp(32px,4vw,52px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <a href="tel:1300946039" style={{ textDecoration: 'none' }}>
                <button style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '16px 28px', borderRadius: 'var(--btn-radius)',
                  background: '#fff', border: '1.5px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-md)', cursor: 'pointer',
                  fontSize: 16, fontWeight: 700, color: 'var(--navy-800)',
                  fontFamily: 'var(--font-sans)',
                }}>
                  <Icon name="phone" size={18} /> Call us now: 1300 946 039
                </button>
              </a>
              <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14.5, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none' }}>
                <Icon name="arrow-left" size={16} /> Back to home
              </Link>
            </div>
          </Reveal>
        </div>
      </section>


{/* ---- Tucked Energy Section ---- */}
      <section style={{ background: 'var(--water-50)', padding: 'clamp(56px, 8vw, 104px) 0' }}>
        <div className="pf-container">

          {/* Section heading */}
          <Reveal>
            <h2 style={{
              fontWeight: 700, fontSize: 'clamp(24px, 3.2vw, 42px)', lineHeight: 1.14,
              letterSpacing: '-0.025em', color: 'var(--navy-800)', margin: '0 0 16px',
              textWrap: 'balance' as React.CSSProperties['textWrap'], maxWidth: 820,
              textAlign: 'center', marginLeft: 'auto', marginRight: 'auto',
            }}>
              Your water&apos;s sorted. But{' '}
              <span style={{ color: 'var(--accent)', textDecoration: 'underline', textDecorationColor: 'var(--accent)', textUnderlineOffset: '4px' }}>
                4 million Aussies
              </span>{' '}
              are still overpaying on their energy plan right now.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p style={{ fontSize: 'clamp(15px, 1.7vw, 17.5px)', lineHeight: 1.65, color: 'var(--fg-2)', margin: '0 auto clamp(28px, 4vw, 44px)', maxWidth: 740, textAlign: 'center' }}>
              ACCC data shows the average household on a legacy plan pays $221/year more than new customers on the same retailer (up to $408 in SA). Most households who run our 60-second check find a cheaper plan. Same poles, same wires, lower bill.
            </p>
          </Reveal>

          {/* Two-column card */}
          <Reveal delay={100}>
            <div className="pf-tucked-card" style={{
              background: '#fff', borderRadius: 'var(--card-radius)',
              boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
              display: 'grid', gridTemplateColumns: '1fr 1fr',
            }}>

              {/* LEFT column */}
              <div style={{ padding: 'clamp(26px, 3vw, 40px)', display: 'flex', flexDirection: 'column', gap: 20 }}>

                {/* Tucked logo */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/tucked-logo.png"
                  alt="Tucked - Your Home / Bills. / Sorted."
                  style={{ maxWidth: '100%', height: 100, display: 'block', margin: '0 auto' }}
                />

                <h3 style={{ fontSize: 'clamp(18px, 2.1vw, 25px)', fontWeight: 700, color: 'var(--navy-800)', margin: 0, lineHeight: 1.22, letterSpacing: '-0.02em' }}>
                  One 60-second check. Often hundreds a year back in your pocket.
                </h3>

                <p style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--fg-2)', margin: 0 }}>
                  We partnered with Tucked because Aussies were getting hammered by the same &ldquo;loyalty tax&rdquo; on energy that they were on Pure Filtered quotes. Australian-based specialists, transparent comparisons, and the switch handled for you on a 5-minute call.
                </p>

                {/* 4 bullets */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  {[
                    'Most households who run the check find a cheaper plan',
                    "60-second check, postcode + rough usage, that's it",
                    'Up to 20 participating retailers compared against your usage',
                    'An Aussie specialist handles the switch end-to-end',
                  ].map((b) => (
                    <div key={b} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>
                        <Icon name="check-circle" size={18} strokeWidth={2} />
                      </span>
                      <span style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--navy-800)', fontWeight: 500 }}>{b}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div>
                  <a
                    href="#"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 10,
                      padding: '15px 26px', borderRadius: 'var(--btn-radius)',
                      background: 'var(--accent)', color: 'var(--accent-on)',
                      fontWeight: 700, fontSize: 16, textDecoration: 'none',
                      boxShadow: '0 10px 30px var(--accent-glow)',
                      fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap',
                      transition: 'transform 200ms var(--ease-out)',
                    }}
                  >
                    See if i&apos;m overpaying, 60 sec <Icon name="arrow-right" size={18} />
                  </a>
                  <p style={{ fontSize: 13, color: 'var(--fg-3)', margin: '10px 0 0' }}>
                    Free · No obligation · Powered by Tucked
                  </p>
                </div>
              </div>

              {/* RIGHT column */}
              <div className="pf-tucked-right" style={{
                padding: 'clamp(26px, 3vw, 40px)',
                background: 'linear-gradient(165deg, var(--water-50), #ffffff)',
                borderLeft: '1px solid var(--border)',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
              }}>

                {/* $221/yr stat */}
                <div style={{ marginBottom: 8 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontStyle: 'italic',
                    fontSize: 'clamp(48px, 6vw, 76px)', fontWeight: 700,
                    color: 'var(--accent)', lineHeight: 1, letterSpacing: '-0.02em',
                  }}>
                    $221/yr
                  </div>
                  <p style={{ fontSize: 15.5, color: 'var(--fg-2)', margin: '12px 0 8px', lineHeight: 1.6 }}>
                    Average loyalty tax for staying on the same energy plan (up to{' '}
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>$408 in SA</span>).
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--fg-3)', fontStyle: 'italic', margin: 0 }}>
                    Source: ACCC Inquiry into the National Electricity Market
                  </p>
                </div>

                <div style={{ height: 1, background: 'var(--border)', margin: '20px 0' }} />

                {/* 60 sec stat */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
                    <span style={{
                      fontFamily: 'var(--font-display)', fontStyle: 'italic',
                      fontSize: 'clamp(34px, 4vw, 52px)', fontWeight: 700,
                      color: 'var(--accent)', lineHeight: 1,
                    }}>
                      60 sec
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-3)' }}>
                      TO FIND OUT
                    </span>
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--fg-2)', margin: 0, lineHeight: 1.65 }}>
                    Same poles, same wires, lower bill. Paid by retailers, not you. An Aussie specialist handles the switch.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Disclaimer */}
          <Reveal delay={140}>
            <p style={{ fontSize: 12.5, color: 'var(--fg-3)', margin: 'clamp(14px, 2vw, 22px) 0 0', lineHeight: 1.65 }}>
              Comparison and switching powered by Tucked, our trusted energy partner. Tucked compares plans from up to 20 participating retailers, not the full Australian market. Pure Filtered is paid a referral fee, your energy plan price is unaffected.
            </p>
          </Reveal>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense>
      <ThankYouContent />
    </Suspense>
  );
}
