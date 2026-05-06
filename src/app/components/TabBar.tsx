import { useNavigate } from 'react-router';

interface TabBarProps {
  active: 'home' | 'profile';
}

export function TabBar({ active }: TabBarProps) {
  const navigate = useNavigate();

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: '22px',
          right: '22px',
          bottom: '20px',
          height: '86px',
          background: 'rgba(255,255,255,0.97)',
          borderRadius: '30px',
          boxShadow: '0 12px 32px rgba(53,91,78,0.09)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'center',
          zIndex: 5,
        }}
      >
        <button
          onClick={() => navigate('/home')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', justifyItems: 'center', gap: '6px', paddingTop: '4px' }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M4 11.4L12 4.8L20 11.4V19C20 19.55 19.55 20 19 20H14.2V15H9.8V20H5C4.45 20 4 19.55 4 19V11.4Z" fill={active === 'home' ? '#58B567' : '#B5BBC1'} />
          </svg>
          <span style={{ fontSize: '14px', color: active === 'home' ? '#58B567' : '#9AA1A8', fontWeight: active === 'home' ? 600 : 500 }}>首页</span>
        </button>
        <button
          onClick={() => navigate('/profile')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'grid', justifyItems: 'center', gap: '6px', paddingTop: '4px' }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill={active === 'profile' ? '#58B567' : '#B5BBC1'} />
            <path d="M5 19C5 16.1 8.13 14 12 14C15.87 14 19 16.1 19 19" stroke={active === 'profile' ? '#58B567' : '#B5BBC1'} strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: '14px', color: active === 'profile' ? '#58B567' : '#9AA1A8', fontWeight: active === 'profile' ? 600 : 500 }}>我的</span>
        </button>
      </div>
      <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: '6px', width: '134px', height: '5px', borderRadius: '999px', background: '#111111', zIndex: 5 }} />
    </>
  );
}
