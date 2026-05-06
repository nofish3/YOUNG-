import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

const features = [
  {
    id: 'medical',
    title: '医知小精灵',
    subtitle: '小知识，大健康',
    icon: '📚',
    iconBg: '#EAF3EE',
    route: '/medical',
    arrowColor: '#8FCB8F',
  },
  {
    id: 'health-report',
    title: '养生小报童',
    subtitle: '日报送达，养生有方',
    icon: '📰',
    iconBg: '#EAF3EE',
    route: '/health-report',
    arrowColor: '#8FCB8F',
    hasImage: true,
  },
  {
    id: 'sleep',
    title: '安眠小侦探',
    subtitle: '睡得更好，精神更好',
    icon: '🔍',
    iconBg: '#DDEAF6',
    route: '/sleep',
    arrowColor: '#8FCB8F',
  },
  {
    id: 'habit',
    title: '打卡小星球',
    subtitle: '打卡每一天，养成好习惯',
    icon: '⭐',
    iconBg: '#DDEAF6',
    route: '/habit',
    arrowColor: '#8FCB8F',
  },
  {
    id: 'meditation',
    title: '梦乡导航员',
    subtitle: '引导入梦，伴你好眠',
    icon: '📍',
    iconBg: '#F8ECEC',
    route: '/meditation',
    arrowColor: '#F5A0A0',
  },
  {
    id: 'diary',
    title: '日记小阁楼',
    subtitle: '记录点滴，遇见更好的自己',
    icon: '📝',
    iconBg: '#F2E3A8',
    route: '/diary',
    arrowColor: '#F5C842',
  },
];

const todayRec = [
  { icon: '🍚', label: '清淡饮食', bg: '#EAF3EE' },
  { icon: '🌙', label: '早睡', bg: '#DDEAF6' },
  { icon: '👟', label: '轻运动', bg: '#EAF3EE' },
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#EAF3EE', fontFamily: "'PingFang SC', -apple-system, sans-serif" }}
    >
      <StatusBar />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-2" style={{ overscrollBehavior: 'contain' }}>
        {/* Banner */}
        <div
          className="relative mx-3 mb-3 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #C8E6C9 0%, #EAF3EE 100%)', borderRadius: '20px', minHeight: '110px' }}
        >
          {/* BG decoration */}
          <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '130px', height: '130px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ position: 'absolute', right: '40px', bottom: '-30px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(242,227,168,0.3)' }} />

          <div className="flex items-end justify-between px-5 pt-4">
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>Hi，小养来啦</h1>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '4px', marginBottom: '12px' }}>今天也要好好照顾自己哦</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="wave" size={100} />
            </div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="px-3 grid grid-cols-2 gap-3">
          {features.map((f) => (
            <button
              key={f.id}
              onClick={() => navigate(f.route)}
              className="text-left"
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '14px',
                boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: f.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  marginBottom: '10px',
                }}
              >
                {f.icon}
              </div>

              <p style={{ fontSize: '15px', fontWeight: 600, color: '#355B4E', marginBottom: '2px' }}>{f.title}</p>
              <p style={{ fontSize: '11px', color: '#69726D', lineHeight: 1.4 }}>{f.subtitle}</p>

              {/* Arrow */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: f.arrowColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M4.5 2.5L8 6L4.5 9.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* 今日宜 section */}
        <div
          className="mx-3 mt-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span style={{ fontSize: '18px' }}>🍀</span>
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#355B4E' }}>今日宜</span>
          </div>
          <div className="flex gap-3">
            {todayRec.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 flex-1"
                style={{
                  background: item.bg,
                  borderRadius: '10px',
                  padding: '8px 10px',
                }}
              >
                <span style={{ fontSize: '18px' }}>{item.icon}</span>
                <span style={{ fontSize: '12px', color: '#355B4E', fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: '12px' }} />
      </div>

      <TabBar />
      {/* Home indicator */}
      <div className="flex justify-center pb-1 pt-1" style={{ background: 'white' }}>
        <div style={{ width: '134px', height: '5px', borderRadius: '3px', background: '#1C1C1E' }} />
      </div>
    </div>
  );
}
