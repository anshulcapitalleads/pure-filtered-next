'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Icon } from './ui';

export function goToQuiz() {
  const el = document.getElementById('quiz');
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 88;
    window.scrollTo({ top: y, behavior: 'smooth' });
  } else {
    window.location.href = '/#quiz';
  }
}

/* ---- Brand logo ---- */
export function Logo({ light: _light = false, size: _size = 26 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="Pure Filtered" style={{ display: 'block' }} />
    </Link>
  );
}

/* ---- Sticky top nav ---- */
export function Nav({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(solid);

  useEffect(() => {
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://d9hhrg4mnvzow.cloudfront.net/get.purefiltered.com.au/eligibility/4e83d291-secure_105k036000000000000028.png"
          alt="100% Secure"
          style={{ height: '92px', width: 'auto', display: 'block' }}
        />
      </div>
    </header>
  );
}

/* ---- Footer ---- */
export function Footer() {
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
              <li>
                <a href="tel:1300946039" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: 'inherit', textDecoration: 'none' }}>
                  <Icon name="phone" size={15} /> 1300 946 039
                </a>
              </li>
              <li>
                <Link href="/privacy" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: 'inherit', textDecoration: 'none' }}>
                  <Icon name="shield" size={15} /> Privacy Policy
                </Link>
              </li>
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

        <div className="pf-footer-bottom" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center', paddingTop: 22, borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
          <span>© Copyright 2026 Pure Filtered. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}
