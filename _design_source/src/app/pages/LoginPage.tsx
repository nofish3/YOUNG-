import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { Mascot } from '../components/Mascot';

export function LoginPage() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #EAF3EE 0%, #F0F7F2 60%, #EAF3EE 100%)', fontFamily: "'PingFang SC', -apple-system, sans-serif" }}
    >
      <StatusBar />

      {/* Hero Section */}
      <div className="relative flex-1 flex flex-col overflow-y-auto" style={{ overscrollBehavior: 'contain' }}>
        {/* Background decorative circles */}
        <div
          className="absolute"
          style={{
            right: '-40px',
            top: '20px',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'rgba(143,203,143,0.18)',
          }}
        />
        <div
          className="absolute"
          style={{
            right: '30px',
            top: '60px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(242,227,168,0.25)',
          }}
        />

        {/* Logo area */}
        <div className="px-6 pt-4 z-10">
          <div className="flex items-center gap-1.5">
            <span style={{ fontSize: '32px', fontWeight: 800, color: '#355B4E', letterSpacing: '-0.5px' }}>YOUNG</span>
            <span style={{ fontSize: '32px', fontWeight: 800, color: '#355B4E' }}>生派</span>
            <span style={{ fontSize: '20px' }}>🌿</span>
          </div>
          <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px' }}>年轻人个性化智能养生指导平台</p>
        </div>

        {/* Mascot character */}
        <div className="flex justify-center relative z-10" style={{ marginTop: '-10px' }}>
          <Mascot variant="newspaper" size={160} />
        </div>

        {/* Welcome card */}
        <div
          className="mx-4 z-10"
          style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            marginTop: '-10px',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#355B4E', textAlign: 'center', marginBottom: '4px' }}>
            欢迎来到 YOUNG生派
          </h2>
          <p style={{ fontSize: '13px', color: '#69726D', textAlign: 'center', marginBottom: '20px' }}>
            小养陪你一起，科学养生，轻松生活
          </p>

          {/* Feature icons */}
          <div className="flex justify-around">
            {[
              { icon: '🥗', label: '饮食', bg: '#EAF3EE' },
              { icon: '🌙', label: '睡眠', bg: '#DDEAF6' },
              { icon: '👟', label: '运动', bg: '#EAF3EE' },
              { icon: '🌱', label: '生活', bg: '#EAF3EE' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: item.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                  }}
                >
                  {item.icon}
                </div>
                <span style={{ fontSize: '13px', color: '#355B4E' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="px-4 mt-5 z-10 space-y-3">
          <button
            onClick={() => navigate('/home')}
            className="w-full flex items-center justify-center gap-2"
            style={{
              height: '48px',
              borderRadius: '24px',
              background: '#355B4E',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {/* WeChat icon */}
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <ellipse cx="7.5" cy="9" rx="6.5" ry="5.5" fill="white" opacity="0.9" />
              <circle cx="5.5" cy="8.5" r="1.3" fill="#355B4E" />
              <circle cx="9.5" cy="8.5" r="1.3" fill="#355B4E" />
              <path d="M9 12.5C11.5 12.5 14 14 14 16C14 18 12 19.5 9.5 19.5C8.3 19.5 7.2 19.2 6.3 18.6L4 19L4.5 17C3.6 16.3 3 15.4 3 14.5C3 13.3 4 12.5 5 12.5" fill="white" opacity="0.9" />
              <circle cx="7" cy="15.5" r="1" fill="#355B4E" />
              <circle cx="11" cy="15.5" r="1" fill="#355B4E" />
            </svg>
            微信一键登录
          </button>

          <button
            onClick={() => navigate('/home')}
            className="w-full flex items-center justify-center"
            style={{
              height: '48px',
              borderRadius: '24px',
              background: 'transparent',
              color: '#355B4E',
              fontSize: '16px',
              fontWeight: 600,
              border: '1.5px solid #355B4E',
              cursor: 'pointer',
            }}
          >
            先看看体验版
          </button>
        </div>

        {/* Agreement */}
        <div className="flex items-center justify-center gap-2 mt-4 z-10 pb-4">
          <button
            onClick={() => setAgreed(!agreed)}
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              border: agreed ? 'none' : '1.5px solid #A0A7A3',
              background: agreed ? '#8FCB8F' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {agreed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <span style={{ fontSize: '11px', color: '#69726D' }}>
            我已阅读并同意
            <span style={{ color: '#355B4E' }}>《用户协议》</span>
            和
            <span style={{ color: '#355B4E' }}>《隐私政策》</span>
          </span>
        </div>
      </div>
    </div>
  );
}