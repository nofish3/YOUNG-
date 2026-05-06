export function StatusBar() {
  return (
    <div
      className="flex items-center justify-between"
      style={{
        padding: '18px 32px 8px',
        height: '62px',
        fontFamily: "'PingFang SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        position: 'relative',
        zIndex: 3,
      }}
    >
      <span style={{ fontSize: '17px', fontWeight: 700, color: '#111111', letterSpacing: '-0.02em' }}>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="19" height="14" viewBox="0 0 20 14" fill="none">
          <rect x="0" y="9" width="3.2" height="5" rx="1" fill="#111111" />
          <rect x="4.8" y="6" width="3.2" height="8" rx="1" fill="#111111" />
          <rect x="9.6" y="3" width="3.2" height="11" rx="1" fill="#111111" />
          <rect x="14.4" y="0" width="3.2" height="14" rx="1" fill="#111111" />
        </svg>
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
          <path d="M3 5.2C4.6 3.7 6.7 2.9 9 2.9C11.3 2.9 13.4 3.7 15 5.2" stroke="#111111" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M5.7 8C6.6 7.2 7.8 6.7 9 6.7C10.2 6.7 11.4 7.2 12.3 8" stroke="#111111" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="9" cy="11.2" r="1.4" fill="#111111" />
        </svg>
        <div style={{ width: '26px', height: '13px', border: '1.8px solid #111111', borderRadius: '4px', position: 'relative', padding: '1.6px' }}>
          <div style={{ position: 'absolute', right: '-3.5px', top: '3.4px', width: '2.4px', height: '4.6px', borderRadius: '0 1px 1px 0', background: '#111111' }} />
          <div style={{ width: '100%', height: '100%', borderRadius: '2px', background: '#111111' }} />
        </div>
      </div>
    </div>
  );
}
