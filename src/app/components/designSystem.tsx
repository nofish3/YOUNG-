import { CSSProperties, ReactNode } from 'react';
import { HeroSparkles } from './MobilePage';
import { Mascot } from './Mascot';

export const colors = {
  mintBg: '#EAF3EE',
  deepGreen: '#355B4E',
  primaryGreen: '#8FCB8F',
  cream: '#F7F3EA',
  butter: '#F2E3A8',
  mistBlue: '#DDEAF6',
  blush: '#F8ECEC',
  bodyGray: '#69726D',
  cardWhite: '#FFFFFF',
};

export function SectionCard({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.96)',
        borderRadius: '24px',
        boxShadow: '0 10px 30px rgba(53,91,78,0.08)',
        padding: '14px',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  mascotVariant = 'newspaper',
}: {
  title: string;
  subtitle: string;
  mascotVariant?: 'default' | 'wave' | 'newspaper' | 'sleep' | 'checklist' | 'meditate' | 'happy';
}) {
  return (
    <div style={{ position: 'relative', minHeight: '176px', padding: '34px 12px 0' }}>
      <HeroSparkles />
      <h1 style={{ margin: 0, fontSize: '34px', lineHeight: 1.08, color: colors.deepGreen, fontWeight: 800, letterSpacing: '-0.02em' }}>{title}</h1>
      <p style={{ margin: '6px 0 0', fontSize: '12px', color: colors.bodyGray }}>{subtitle}</p>
      <Mascot variant={mascotVariant} size={132} style={{ position: 'absolute', right: '8px', bottom: '-2px' }} />
    </div>
  );
}

export function Pill({
  children,
  bg = '#EEF8EF',
  color = '#388B5B',
}: {
  children: ReactNode;
  bg?: string;
  color?: string;
}) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 12px',
        borderRadius: '999px',
        background: bg,
        color,
        fontSize: '13px',
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}
