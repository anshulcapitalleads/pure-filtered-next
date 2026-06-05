/* global React */
/* Pure Filtered — shared primitives. Exported to window for cross-file use. */
const { useState, useEffect, useRef } = React;

/* Reveal-on-scroll wrapper */
function Reveal({ children, delay = 0, as = 'div', style, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const reveal = () => { if (!done) { done = true; el.classList.add('pf-in'); } };

    // 1) Synchronous check: if already in (or near) the viewport, reveal now.
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh * 0.95 && r.bottom > 0) reveal();

    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { reveal(); io.unobserve(el); } });
      }, { threshold: 0.12 });
      io.observe(el);
    }

    // 2) Failsafe: if the observer never fires, force-reveal so content is never stuck hidden.
    const tid = setTimeout(reveal, 700);
    return () => { if (io) io.disconnect(); clearTimeout(tid); };
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref} className={`pf-reveal ${className}`} style={{ animationDelay: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}

/* Lucide icon — renders an <i> and asks lucide to (re)draw */
function Icon({ name, size = 20, color, strokeWidth = 2, style }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = '';
      const i = document.createElement('i');
      i.setAttribute('data-lucide', name);
      ref.current.appendChild(i);
      window.lucide.createIcons({
        attrs: { width: size, height: size, 'stroke-width': strokeWidth },
        nameAttr: 'data-lucide',
      });
      const svg = ref.current.querySelector('svg');
      if (svg) {
        svg.style.width = size + 'px';
        svg.style.height = size + 'px';
        if (color) svg.style.color = color;
      }
    }
  }, [name, size, color, strokeWidth]);
  return <span ref={ref} style={{ display: 'inline-flex', lineHeight: 0, color, ...style }} />;
}

/* Eyebrow kicker */
function Eyebrow({ children, light = false, align = 'center', style }) {
  return (
    <div style={{
      fontWeight: 600, fontSize: 13, letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: light ? 'var(--accent)' : 'var(--accent)',
      textAlign: align, marginBottom: 14,
      display: 'flex', alignItems: 'center', gap: 8,
      justifyContent: align === 'center' ? 'center' : 'flex-start',
      ...style,
    }}>
      <span style={{ width: 22, height: 2, borderRadius: 2, background: 'var(--accent)', opacity: 0.5 }} />
      {children}
    </div>
  );
}

/* Heading with the signature *italic accent* */
function Heading({ before, accent, after = '', level = 2, align = 'center', light = false, style }) {
  const Tag = `h${level}`;
  const sizes = { 1: 'clamp(38px, 5.4vw, 66px)', 2: 'clamp(30px, 4vw, 50px)', 3: 'clamp(22px, 2.4vw, 30px)' };
  return (
    <Tag style={{
      fontWeight: level === 1 ? 800 : 700,
      fontSize: sizes[level],
      lineHeight: level === 1 ? 1.04 : 1.1,
      letterSpacing: '-0.025em',
      color: light ? 'var(--white)' : 'var(--navy-800)',
      margin: 0, textAlign: align, textWrap: 'balance', ...style,
    }}>
      {before}{accent ? ' ' : ''}
      {accent && <span className="pf-em" style={{ color: light ? 'var(--accent)' : 'var(--accent)' }}>{accent}</span>}
      {after}
    </Tag>
  );
}

/* Button */
function Button({ children, kind = 'primary', size = 'md', icon = 'arrow-right', iconLeft, onClick, type = 'button', full = false, style }) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const sizes = {
    sm: { fontSize: 14, padding: '10px 16px' },
    md: { fontSize: 16, padding: '14px 22px' },
    lg: { fontSize: 17, padding: '17px 30px' },
  };
  const kinds = {
    primary: {
      background: press ? 'var(--accent-press)' : (hover ? 'var(--accent-hover)' : 'var(--accent)'),
      color: 'var(--accent-on)',
      boxShadow: press ? '0 4px 14px var(--accent-glow)' : `0 10px 30px var(--accent-glow)`,
      transform: press ? 'translateY(0)' : (hover ? 'translateY(-2px)' : 'none'),
    },
    secondary: {
      background: hover ? 'var(--gray-50)' : '#fff', color: 'var(--navy-800)',
      border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-sm)',
    },
    ghostDark: {
      background: hover ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.10)',
      color: '#fff', border: '1px solid rgba(255,255,255,0.22)',
    },
    ghostLight: {
      background: hover ? 'var(--accent-soft-2)' : 'var(--accent-soft)', color: 'var(--accent-press)',
    },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      className="pf-focusable"
      style={{
        fontWeight: 600, border: 0, cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        borderRadius: 'var(--btn-radius)', whiteSpace: 'nowrap',
        transition: 'all 200ms var(--ease-out)',
        width: full ? '100%' : 'auto',
        ...sizes[size], ...kinds[kind], ...style,
      }}
    >
      {iconLeft && <Icon name={iconLeft} size={18} />}
      {children}
      {icon && <Icon name={icon} size={18} />}
    </button>
  );
}

/* Chip / pill */
function Chip({ children, kind = 'soft', icon, style }) {
  const kinds = {
    soft: { background: 'var(--accent-soft)', color: 'var(--accent-press)', border: '1px solid var(--accent-soft-2)' },
    solid: { background: 'var(--accent)', color: '#fff' },
    white: { background: '#fff', color: 'var(--navy-800)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-xs)' },
    ghostDark: { background: 'rgba(255,255,255,0.10)', color: '#fff', border: '1px solid rgba(255,255,255,0.20)' },
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '8px 15px', borderRadius: 9999,
      fontSize: 13, fontWeight: 600, letterSpacing: '0.01em', ...kinds[kind], ...style,
    }}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

/* Stat */
function Stat({ value, label, accent = false, light = false, align = 'center', size = 'md' }) {
  const sizes = { sm: 30, md: 40, lg: 54 };
  return (
    <div style={{ textAlign: align }}>
      <div style={{
        fontWeight: 800, fontSize: sizes[size], lineHeight: 1, letterSpacing: '-0.03em',
        color: accent ? 'var(--accent)' : (light ? 'var(--white)' : 'var(--navy-800)'),
        fontFeatureSettings: '"tnum"',
      }}>{value}</div>
      <div style={{ fontSize: 13, marginTop: 8, fontWeight: 500, color: light ? 'rgba(255,255,255,0.6)' : 'var(--fg-3)' }}>{label}</div>
    </div>
  );
}

/* Stars */
function Stars({ count = 5, size = 16 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 2, color: 'var(--sun-yellow)' }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>
      ))}
    </span>
  );
}

function Section({ children, tone = 'surface', style, id }) {
  const tones = {
    surface: { background: 'var(--bg-surface)' },
    muted: { background: 'var(--bg-page)' },
    dark: { background: 'var(--navy-800)', color: '#fff' },
  };
  return (
    <section id={id} style={{ padding: 'clamp(56px, 8vw, 104px) 0', ...tones[tone], ...style }}>
      <div className="pf-container">{children}</div>
    </section>
  );
}

Object.assign(window, { Reveal, Icon, Eyebrow, Heading, Button, Chip, Stat, Stars, Section });
