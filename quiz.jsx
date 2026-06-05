/* global React, Icon, Button */
/* Pure Filtered — single-question eligibility quiz (matches the live page:
   one question, six answer options). Premium glass card + modern progress
   bar. Selecting an option routes to the Thank You page. */
const { useState: useQState } = React;

const PF_QUESTION = 'What are your biggest worries with your water quality at home?';
const PF_OPTIONS = [
  { label: 'Impact On Health', icon: 'heart-pulse' },
  { label: 'Damaged Skin & Hair', icon: 'sparkles' },
  { label: 'Harmful Contaminants', icon: 'shield-alert' },
  { label: 'Buying Expensive Bottled Water', icon: 'wallet' },
  { label: 'Limescale & Hard Water Damage', icon: 'wrench' },
  { label: 'Something Else', icon: 'circle-help' },
];

function ProgressBar({ pct }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ flex: 1, height: 8, borderRadius: 99, background: 'var(--gray-200)', overflow: 'hidden' }}>
        <div style={{
          width: `${pct}%`, height: '100%', borderRadius: 99,
          background: 'linear-gradient(90deg, var(--accent), var(--water-400))',
          transition: 'width 520ms var(--ease-out)',
        }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', fontFeatureSettings: '"tnum"', minWidth: 34, textAlign: 'right' }}>{Math.round(pct)}%</span>
    </div>
  );
}

function OptionButton({ option, selected, onClick }) {
  const [hover, setHover] = useQState(false);
  const active = hover || selected;
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="pf-focusable"
      style={{
        display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
        padding: '16px 18px', borderRadius: 16, cursor: 'pointer',
        background: active ? 'var(--accent-soft)' : '#fff',
        border: `1.5px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
        boxShadow: active ? '0 8px 22px var(--accent-glow)' : 'var(--shadow-xs)',
        transform: active ? 'translateY(-2px)' : 'none',
        transition: 'all 180ms var(--ease-out)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <span style={{
        flexShrink: 0, width: 42, height: 42, borderRadius: 12,
        display: 'grid', placeItems: 'center',
        background: active ? 'var(--accent)' : 'var(--accent-soft)',
        color: active ? '#fff' : 'var(--accent)',
        transition: 'all 180ms var(--ease-out)',
      }}>
        <Icon name={option.icon} size={20} />
      </span>
      <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--navy-800)', lineHeight: 1.25, flex: 1 }}>{option.label}</span>
      <span style={{ color: active ? 'var(--accent)' : 'var(--gray-300)', transition: 'color 180ms', flexShrink: 0 }}>
        <Icon name={selected ? 'check' : 'chevron-right'} size={20} />
      </span>
    </button>
  );
}

function Quiz({ cardStyle = 'glass' }) {
  const [selected, setSelected] = useQState(null);
  const pct = selected ? 100 : 20;

  function pick(opt) {
    if (selected) return;
    setSelected(opt.label);
    try { sessionStorage.setItem('pf_worry', opt.label); } catch (e) {}
    setTimeout(() => { window.location.href = 'Pure Filtered Thank You.html'; }, 560);
  }

  const glass = cardStyle === 'glass';
  const cardBg = glass
    ? 'linear-gradient(165deg, rgba(255,255,255,0.86), rgba(255,255,255,0.7))'
    : '#fff';

  return (
    <div
      id="quiz"
      style={{
        width: '100%', maxWidth: 600, margin: '0 auto',
        borderRadius: 28,
        background: cardBg,
        backdropFilter: glass ? 'blur(22px)' : 'none',
        WebkitBackdropFilter: glass ? 'blur(22px)' : 'none',
        border: glass ? '1px solid rgba(255,255,255,0.7)' : '1px solid var(--border)',
        boxShadow: '0 30px 80px rgba(10,22,40,0.18), 0 8px 24px rgba(10,22,40,0.08)',
        padding: 'clamp(22px, 3vw, 36px)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, var(--accent), var(--water-300))' }} />

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>
          <Icon name="shield-check" size={15} /> 100% SECURE
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--fg-3)' }}>
          <Icon name="clock" size={14} /> Takes 60 seconds
        </span>
      </div>
      <ProgressBar pct={pct} />

      <div style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: 'clamp(21px, 2.6vw, 27px)', fontWeight: 700, lineHeight: 1.22, letterSpacing: '-0.02em', color: 'var(--navy-800)', margin: '0 0 6px', textWrap: 'balance' }}>{PF_QUESTION}</h3>
        <p style={{ fontSize: 14.5, color: 'var(--fg-3)', margin: '0 0 22px' }}>Select the one that concerns you the most.</p>
        <div className="pf-quiz-opts" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {PF_OPTIONS.map((opt) => (
            <OptionButton key={opt.label} option={opt} selected={selected === opt.label} onClick={() => pick(opt)} />
          ))}
        </div>
      </div>

      {/* footer row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: 'var(--fg-3)' }}>
          <Icon name="lock" size={13} /> Confidential, Safe &amp; Secure
        </span>
      </div>
    </div>
  );
}

window.Quiz = Quiz;
