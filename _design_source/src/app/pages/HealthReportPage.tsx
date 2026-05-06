import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

export function HealthReportPage() {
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
          <div style={{ position: 'absolute', right: '50px', top: '20px', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(242,227,168,0.4)' }} />

          <div className="flex items-end justify-between px-5 pt-4">
            <div>
              <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>养生小报童</h1>
              <div className="flex items-center gap-1">
                <span style={{ fontSize: '16px' }}>✨</span>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginBottom: '12px' }}>今日个性化养生建议</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="newspaper" size={100} />
            </div>
          </div>
        </div>

        {/* Morning greeting card */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'linear-gradient(135deg, #FFF8E1 0%, #FFFDE7 100%)',
            borderRadius: '16px',
            padding: '14px 16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-start gap-3">
            <span style={{ fontSize: '28px' }}>☀️</span>
            <div className="flex-1">
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>早安，小养为你准备了今日建议</p>
              <p style={{ fontSize: '12px', color: '#69726D', marginTop: '2px' }}>根据你的体质与生活习惯智能生成</p>
            </div>
            <span style={{ fontSize: '22px', color: '#BDBDBD', marginTop: '-4px' }}>"</span>
          </div>
        </div>

        {/* Status card */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex gap-4">
            {/* Left: Score */}
            <div className="flex-1">
              <p style={{ fontSize: '13px', color: '#69726D', marginBottom: '8px' }}>今日状态</p>
              <div className="flex items-end gap-1">
                <span style={{ fontSize: '52px', fontWeight: 800, color: '#355B4E', lineHeight: 1 }}>86</span>
                <span style={{ fontSize: '16px', color: '#69726D', marginBottom: '6px' }}>分</span>
              </div>
              <div
                style={{
                  display: 'inline-block',
                  background: '#8FCB8F',
                  borderRadius: '20px',
                  padding: '4px 12px',
                  marginTop: '6px',
                }}
              >
                <span style={{ fontSize: '11px', color: 'white', fontWeight: 600 }}>状态良好，继续保持哦！</span>
              </div>
            </div>

            {/* Right: Analysis */}
            <div className="flex-1">
              <p style={{ fontSize: '13px', color: '#69726D', marginBottom: '8px' }}>状态解析</p>
              <p style={{ fontSize: '12px', color: '#355B4E', lineHeight: 1.6 }}>
                精力充沛，情绪稳定，适合保持节奏，适度运动有助于提升状态。
              </p>
            </div>
          </div>

          {/* Sub status */}
          <div
            className="flex justify-around mt-4 pt-3"
            style={{ borderTop: '1px solid rgba(53,91,78,0.08)' }}
          >
            {[
              { icon: '⚡', label: '精力', value: '充沛', color: '#355B4E' },
              { icon: '😊', label: '情绪', value: '稳定', color: '#355B4E' },
              { icon: '🌙', label: '睡眠', value: '7.0h', color: '#355B4E' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-1">
                <span style={{ fontSize: '18px' }}>{item.icon}</span>
                <span style={{ fontSize: '11px', color: '#69726D' }}>{item.label}</span>
                <span style={{ fontSize: '12px', fontWeight: 600, color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Advice grid */}
        <div className="px-3 grid grid-cols-2 gap-3">
          {/* Food advice */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E', marginBottom: '6px' }}>饮食建议</p>
            <p style={{ fontSize: '11px', color: '#69726D', lineHeight: 1.6, marginBottom: '30px' }}>
              多吃时令蔬果，清淡饮食，少油少盐，养护脾胃。
            </p>
            <div style={{ position: 'absolute', right: '-5px', bottom: '10px' }}>
              <span style={{ fontSize: '48px' }}>🥗</span>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '14px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#F2E3A8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#355B4E" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Sleep advice */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E', marginBottom: '6px' }}>睡眠建议</p>
            <p style={{ fontSize: '11px', color: '#69726D', lineHeight: 1.6, marginBottom: '30px' }}>
              建议23:00前入睡，保证7-8小时睡眠，提升身体修复力。
            </p>
            <div style={{ position: 'absolute', right: '0px', bottom: '5px' }}>
              <span style={{ fontSize: '48px' }}>🌙</span>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '14px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#DDEAF6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#355B4E" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Exercise advice */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E', marginBottom: '6px' }}>运动建议</p>
            <p style={{ fontSize: '11px', color: '#69726D', lineHeight: 1.6, marginBottom: '30px' }}>
              今日推荐轻运动，如快走或拉伸20分钟，促进气血循环。
            </p>
            <div style={{ position: 'absolute', right: '-2px', bottom: '5px' }}>
              <span style={{ fontSize: '44px' }}>👟</span>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '14px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#DDEAF6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#355B4E" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Life advice */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E', marginBottom: '6px' }}>生活建议</p>
            <p style={{ fontSize: '11px', color: '#69726D', lineHeight: 1.6, marginBottom: '30px' }}>
              多喝温水，注意保暖，保持心情愉悦，避免久坐久卧。
            </p>
            <div style={{ position: 'absolute', right: '2px', bottom: '5px' }}>
              <span style={{ fontSize: '44px' }}>🌿</span>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '14px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#F8ECEC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#E87878" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* 今日宜 bar */}
        <div
          className="mx-3 mt-3 mb-2"
          style={{
            background: 'white',
            borderRadius: '14px',
            padding: '10px 14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: '16px' }}>🍀</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E' }}>今日宜</span>
            <span style={{ fontSize: '13px', color: '#69726D', marginLeft: '4px' }}>清淡饮食</span>
            <span style={{ fontSize: '16px' }}>🥗</span>
            <span style={{ fontSize: '13px', color: '#69726D' }}>早睡</span>
            <span style={{ fontSize: '14px' }}>🌙</span>
            <span style={{ fontSize: '13px', color: '#69726D' }}>轻运动</span>
            <span style={{ fontSize: '14px' }}>👟</span>
          </div>
          <p style={{ fontSize: '11px', color: '#A0A7A3' }}>顺应时节，养出好状态</p>
        </div>

        <div style={{ height: '8px' }} />
      </div>

      <TabBar />
      <div className="flex justify-center pb-1 pt-1" style={{ background: 'white' }}>
        <div style={{ width: '134px', height: '5px', borderRadius: '3px', background: '#1C1C1E' }} />
      </div>
    </div>
  );
}
