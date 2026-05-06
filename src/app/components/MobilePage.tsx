import { CSSProperties, ReactNode } from 'react';
import { StatusBar } from './StatusBar';
import { TabBar } from './TabBar';

interface MobilePageProps {
  children: ReactNode;
  activeTab?: 'home' | 'profile';
  withTabBar?: boolean;
}

export function MobilePage({ children, activeTab = 'home', withTabBar = true }: MobilePageProps) {
  return (
    <div
      style={{
        position: 'relative',
        height: '100%',
        background:
          'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 30%), linear-gradient(180deg, #EAF3EE 0%, #F8FBF7 45%, #EEF5EE 100%)',
        overflow: 'hidden',
        fontFamily: "'PingFang SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 45% 6%, rgba(255,255,255,0.94), rgba(255,255,255,0) 36%)' }} />
      <div style={{ position: 'absolute', right: '-46px', top: '-44px', width: '248px', height: '470px', background: 'rgba(225,239,232,0.88)', borderRadius: '999px' }} />
      <div style={{ position: 'absolute', right: '-4px', top: '160px', width: '208px', height: '208px', background: 'rgba(247,243,234,0.88)', borderRadius: '999px' }} />
      <div style={{ position: 'absolute', left: '58px', top: '334px', width: '158px', height: '158px', background: 'rgba(143,203,143,0.15)', borderRadius: '999px' }} />
      <div style={{ position: 'absolute', left: '-72px', top: '560px', width: '244px', height: '244px', background: 'radial-gradient(circle, rgba(255,255,255,0.7), rgba(255,255,255,0))' }} />
      <div style={{ position: 'absolute', right: '-34px', bottom: '96px', width: '220px', height: '220px', background: 'radial-gradient(circle, rgba(255,255,255,0.46), rgba(255,255,255,0))' }} />

      <StatusBar />
      <div style={{ position: 'relative', zIndex: 2, height: 'calc(100% - 62px)', overflowY: 'auto', paddingBottom: withTabBar ? '142px' : '24px', overscrollBehavior: 'contain' }}>
        {children}
      </div>
      {withTabBar && <TabBar active={activeTab} />}
    </div>
  );
}

export function HeroSparkles() {
  return (
    <div style={{ position: 'absolute', display: 'flex', gap: '10px', left: '198px', top: '58px', color: '#FFFFFF', fontSize: '24px', textShadow: '0 4px 12px rgba(255,255,255,0.58)' }}>
      <span>✦</span>
      <span>✧</span>
    </div>
  );
}

export function Card({ children, style = {} }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.96)',
        borderRadius: '26px',
        boxShadow: '0 10px 30px rgba(53,91,78,0.08)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
