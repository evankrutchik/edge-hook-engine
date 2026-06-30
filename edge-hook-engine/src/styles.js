// ── shared inline-style helpers (ported 1:1 from the prototype) ──

export const chipStyle = (active, color) => ({
  display: 'flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 9,
  cursor: 'pointer', userSelect: 'none', fontFamily: "'Archivo', sans-serif", fontSize: 12,
  fontWeight: 800, letterSpacing: '0.04em', whiteSpace: 'nowrap', transition: 'all .14s',
  border: '2px solid #16160F', background: active ? color : '#fff', color: '#16160F',
  boxShadow: active ? '2px 2px 0 #16160F' : 'none', transform: active ? 'translate(-1px,-1px)' : 'none',
});

export const chipDotStyle = (active, color) => ({
  width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
  background: active ? '#16160F' : color, border: active ? 'none' : '1px solid #16160F',
});

export const segStyle = (active) => ({
  flex: 1, textAlign: 'center', padding: '9px 0', borderRadius: 8, cursor: 'pointer',
  fontFamily: "'Archivo', sans-serif", fontSize: 12, fontWeight: 800, letterSpacing: '0.05em',
  transition: 'all .14s', background: active ? '#16160F' : 'transparent', color: active ? '#F4F0E4' : '#9a9988',
});

export const navStyle = (active) => ({
  flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer',
  transition: 'color .14s', fontFamily: "'Archivo', sans-serif", fontSize: 9.5, fontWeight: 800,
  letterSpacing: '0.1em', color: active ? '#C2F23C' : '#6b6a5b',
});

export const numStyle = () => ({
  flexShrink: 0, fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 12, fontWeight: 800,
  color: '#C2F23C', background: '#16160F', width: 26, height: 26, borderRadius: 8,
  display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1,
});

export const nicheChipStyle = (active) => ({
  padding: '8px 13px', borderRadius: 9, cursor: 'pointer', userSelect: 'none',
  fontFamily: "'Archivo', sans-serif", fontSize: 12.5, fontWeight: 700, letterSpacing: '0.01em',
  whiteSpace: 'nowrap', transition: 'all .14s', border: '2px solid ' + (active ? '#C2F23C' : '#3a3a2e'),
  background: active ? '#C2F23C' : 'transparent', color: active ? '#16160F' : '#cfcfbf',
});

export const tagStyle = (color, big = true) => ({
  background: color, color: '#16160F', padding: big ? '3px 10px' : '3px 9px', borderRadius: 7,
  border: '2px solid #16160F', fontFamily: "'Archivo', sans-serif", fontWeight: 800,
  fontSize: big ? 10 : 9.5, letterSpacing: '0.05em', whiteSpace: 'nowrap', flexShrink: 0,
});
