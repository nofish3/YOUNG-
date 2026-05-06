export function StatusBar() {
  return (
    <div className="flex items-end justify-between px-6 pb-2" style={{ fontFamily: "'PingFang SC', -apple-system, sans-serif", paddingTop: '46px', height: '76px' }}>
      <span style={{ fontSize: '15px', fontWeight: 600, color: '#1C1C1E' }}>9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="8" width="3" height="4" rx="0.5" fill="#1C1C1E" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" fill="#1C1C1E" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" fill="#1C1C1E" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="#1C1C1E" />
        </svg>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5C8.8 9.5 9.5 10.2 9.5 11S8.8 12.5 8 12.5 6.5 11.8 6.5 11 7.2 9.5 8 9.5Z" fill="#1C1C1E" />
          <path d="M4.2 7.3C5.2 6.3 6.5 5.7 8 5.7S10.8 6.3 11.8 7.3" stroke="#1C1C1E" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M1.5 4.6C3.1 3 5.4 2 8 2S12.9 3 14.5 4.6" stroke="#1C1C1E" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>
        {/* Battery */}
        <div className="flex items-center">
          <div style={{ width: '25px', height: '12px', border: '1.5px solid #1C1C1E', borderRadius: '3px', padding: '1.5px', position: 'relative' }}>
            <div style={{ position: 'absolute', right: '-4px', top: '50%', transform: 'translateY(-50%)', width: '2.5px', height: '5px', background: '#1C1C1E', borderRadius: '0 1px 1px 0' }} />
            <div style={{ width: '100%', height: '100%', background: '#1C1C1E', borderRadius: '1.5px' }} />
          </div>
        </div>
      </div>
    </div>
  );
}