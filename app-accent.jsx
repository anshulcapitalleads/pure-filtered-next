/* global window */
/* Pure Filtered — shared accent variable helper (used by all pages). */
const PF_ACCENTS = {
  '#0ea5e9': { h: '#0284c7', p: '#0369a1', l4: '#38bdf8', l3: '#7dd3fc', l50: '#f0f9ff',
    glow: 'rgba(14,165,233,0.30)', soft: 'rgba(14,165,233,0.10)', soft2: 'rgba(14,165,233,0.18)' },
  '#2563eb': { h: '#1d4ed8', p: '#1e40af', l4: '#60a5fa', l3: '#93c5fd', l50: '#eff5ff',
    glow: 'rgba(37,99,235,0.30)', soft: 'rgba(37,99,235,0.10)', soft2: 'rgba(37,99,235,0.18)' },
  '#0d9488': { h: '#0f766e', p: '#115e59', l4: '#2dd4bf', l3: '#5eead4', l50: '#f0fdfa',
    glow: 'rgba(13,148,136,0.30)', soft: 'rgba(13,148,136,0.10)', soft2: 'rgba(13,148,136,0.18)' },
};

function applyAccentVars(accent) {
  const a = PF_ACCENTS[accent] || PF_ACCENTS['#0ea5e9'];
  return {
    '--accent': accent,
    '--accent-hover': a.h,
    '--accent-press': a.p,
    '--accent-soft': a.soft,
    '--accent-soft-2': a.soft2,
    '--accent-glow': a.glow,
    '--water-400': a.l4,
    '--water-300': a.l3,
    '--water-600': a.h,
    '--water-50': a.l50,
  };
}

Object.assign(window, { PF_ACCENTS, applyAccentVars });
