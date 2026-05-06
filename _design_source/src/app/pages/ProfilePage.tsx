import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

const healthTrends = [
  { icon: '🌙', label: '睡眠', value: '7.0h', desc: '充足', color: '#DDEAF6' },
  { icon: '🥗', label: '饮食', value: '良好', desc: '均衡饮食', color: '#EAF3EE' },
  { icon: '👟', label: '运动', value: '3次', desc: '达标', color: '#EAF3EE' },
  { icon: '😊', label: '情绪', value: '稳定', desc: '心情愉悦', color: '#FFF8E1' },
];

const menuItems = [
  { icon: '👤', label: '个人资料', bg: '#EAF3EE', iconColor: '#355B4E' },
  { icon: '🕐', label: '历史记录', bg: '#DDEAF6', iconColor: '#5B8DD0' },
  { icon: '📊', label: '我的报告', bg: '#FFF8E1', iconColor: '#F5A623' },
  { icon: '⚙️', label: '设置', bg: '#F5F5F5', iconColor: '#69726D' },
];

export function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#EAF3EE', fontFamily: "'PingFang SC', -apple-system, sans-serif" }}
    >
      <StatusBar />

      <div className="flex-1 overflow-y-auto" style={{ overscrollBehavior: 'contain' }}>
        {/* Header banner */}
        <div
          className="relative mx-3 mb-3"
          style={{ background: 'linear-gradient(135deg, #C8E6C9 0%, #EAF3EE 100%)', borderRadius: '20px', overflow: 'hidden', minHeight: '110px' }}
        >
          <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '130px', height: '130px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ position: 'absolute', right: '50px', top: '20px', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(242,227,168,0.35)' }} />

          <div className="flex items-end justify-between px-5 pt-4">
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>我的</h1>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px', marginBottom: '12px' }}>管理你的健康信息与偏好</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="newspaper" size={100} />
            </div>
          </div>
        </div>

        {/* User profile card */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: '#EAF3EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                overflow: 'hidden',
              }}
            >
              <span style={{ fontSize: '30px' }}>🌱</span>
            </div>
            <div className="flex-1">
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#355B4E', marginBottom: '2px' }}>Young养生星人</p>
              <p style={{ fontSize: '12px', color: '#69726D' }}>
                坚持养生的每一天，遇见更好的自己 🌿
              </p>
            </div>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Health trends this week */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#355B4E' }}>本周健康趋势</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px' }}>
              <span style={{ fontSize: '12px', color: '#8FCB8F' }}>查看详情</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#8FCB8F" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {healthTrends.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-1"
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    marginBottom: '2px',
                  }}
                >
                  {item.icon}
                </div>
                <span style={{ fontSize: '11px', color: '#69726D' }}>{item.label}</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#355B4E' }}>{item.value}</span>
                <span style={{ fontSize: '10px', color: '#A0A7A3' }}>{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Menu list */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            overflow: 'hidden',
          }}
        >
          {menuItems.map((item, i) => (
            <button
              key={item.label}
              className="flex items-center w-full"
              style={{
                padding: '14px 16px',
                background: 'none',
                border: 'none',
                borderBottom: i < menuItems.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: item.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                  marginRight: '12px',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <span style={{ flex: 1, fontSize: '14px', color: '#355B4E', fontWeight: 500 }}>{item.label}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          ))}
        </div>

        {/* Logout button */}
        <div className="px-3 mb-4">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2"
            style={{
              height: '48px',
              borderRadius: '12px',
              background: 'white',
              color: '#E05555',
              fontSize: '15px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="2" width="10" height="16" rx="2" fill="#F8ECEC" />
              <path d="M12 6L16 10L12 14" stroke="#E05555" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 10H16" stroke="#E05555" strokeWidth="2" strokeLinecap="round" />
            </svg>
            退出登录
          </button>
        </div>
      </div>

      <TabBar />
      <div className="flex justify-center pb-1 pt-1" style={{ background: 'white' }}>
        <div style={{ width: '134px', height: '5px', borderRadius: '3px', background: '#1C1C1E' }} />
      </div>
    </div>
  );
}
