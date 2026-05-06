import { useNavigate, useLocation } from 'react-router';

export function TabBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/home' || location.pathname === '/';
  const isProfile = location.pathname === '/profile';

  return (
    <div
      className="flex items-center justify-around bg-white border-t"
      style={{
        borderColor: 'rgba(0,0,0,0.08)',
        height: '56px',
        paddingBottom: '4px',
        fontFamily: "'PingFang SC', -apple-system, sans-serif",
      }}
    >
      <button
        onClick={() => navigate('/home')}
        className="flex flex-col items-center gap-0.5 flex-1 py-1"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 12L12 4L21 12V20C21 20.55 20.55 21 20 21H15V16H9V21H4C3.45 21 3 20.55 3 20V12Z"
            fill={isHome ? '#8FCB8F' : '#69726D'}
          />
        </svg>
        <span style={{ fontSize: '10px', color: isHome ? '#8FCB8F' : '#69726D', fontWeight: isHome ? 600 : 400 }}>
          首页
        </span>
      </button>
      <button
        onClick={() => navigate('/profile')}
        className="flex flex-col items-center gap-0.5 flex-1 py-1"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" fill={isProfile ? '#8FCB8F' : '#69726D'} />
          <path
            d="M4 20C4 16.7 7.6 14 12 14S20 16.7 20 20"
            stroke={isProfile ? '#8FCB8F' : '#69726D'}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <span style={{ fontSize: '10px', color: isProfile ? '#8FCB8F' : '#69726D', fontWeight: isProfile ? 600 : 400 }}>
          我的
        </span>
      </button>
    </div>
  );
}
