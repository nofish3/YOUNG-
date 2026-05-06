import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
const weekDates = [20, 21, 22, 23, 24, 25, 26, 27];
const completedDays = [true, true, false, false, false, false, false, null]; // null = today (pending)

const habits = [
  {
    id: 1,
    icon: '💧',
    iconBg: '#DDEAF6',
    title: '每日八杯水',
    progress: '已完成 6 / 8 杯',
    dots: [true, true, true, true, true, true, false, false],
    checked: true,
  },
  {
    id: 2,
    icon: '🌙',
    iconBg: '#DDEAF6',
    title: '23:00前睡觉',
    progress: '已完成 5 / 7 天',
    dots: [true, true, true, true, true, false, false],
    checked: true,
  },
];

export function HabitPage() {
  const navigate = useNavigate();
  const [checkedIn, setCheckedIn] = useState(false);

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
              <div className="flex items-center gap-1">
                <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>打卡小星球</h1>
                <span style={{ fontSize: '16px' }}>✨</span>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px', marginBottom: '12px' }}>养成你的轻养习惯</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="checklist" size={100} />
            </div>
          </div>
        </div>

        {/* Weekly calendar */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          {/* Header row */}
          <div className="grid" style={{ gridTemplateColumns: 'repeat(8, 1fr)', gap: '2px', marginBottom: '8px' }}>
            {weekDays.map((d) => (
              <div key={d} style={{ textAlign: 'center', fontSize: '12px', color: '#A0A7A3' }}>{d}</div>
            ))}
            <div style={{ textAlign: 'center', fontSize: '12px', color: '#355B4E', fontWeight: 600 }}>今天</div>
          </div>

          {/* Date row */}
          <div className="grid" style={{ gridTemplateColumns: 'repeat(8, 1fr)', gap: '2px', marginBottom: '10px' }}>
            {weekDates.map((date, i) => (
              <div
                key={date}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '32px',
                  borderRadius: '50%',
                  background: i === 7 ? '#355B4E' : 'transparent',
                  color: i === 7 ? 'white' : '#355B4E',
                  fontSize: '14px',
                  fontWeight: i === 7 ? 700 : 400,
                }}
              >
                {date}
              </div>
            ))}
          </div>

          {/* Check status row */}
          <div className="grid" style={{ gridTemplateColumns: 'repeat(8, 1fr)', gap: '2px', marginBottom: '10px' }}>
            {completedDays.map((done, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '24px' }}>
                {done === true ? (
                  <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#8FCB8F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                      <path d="M1.5 5L4.5 8L10.5 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                ) : done === null ? (
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#355B4E' }} />
                ) : (
                  <div style={{ width: '22px', height: '22px', borderRadius: '50%', border: '2px solid #D5E8D5' }} />
                )}
              </div>
            ))}
          </div>

          {/* Motivational text */}
          <div className="flex items-center justify-center gap-2">
            <span style={{ fontSize: '14px' }}>🌿</span>
            <span style={{ fontSize: '12px', color: '#69726D' }}>坚持打卡的每一天，都是更好的自己！</span>
          </div>
        </div>

        {/* Habit cards */}
        <div className="px-3 space-y-3 mb-3">
          {habits.map((habit) => (
            <div
              key={habit.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '14px',
                boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    background: habit.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '26px',
                    flexShrink: 0,
                  }}
                >
                  {habit.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>{habit.title}</span>
                    <div className="flex items-center gap-1">
                      {habit.checked && (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '3px',
                            background: '#EAF3EE',
                            borderRadius: '10px',
                            padding: '3px 8px',
                          }}
                        >
                          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                            <path d="M1.5 5L4.5 8L10.5 1.5" stroke="#8FCB8F" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                          <span style={{ fontSize: '11px', color: '#8FCB8F', fontWeight: 600 }}>已打卡</span>
                        </div>
                      )}
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                  <p style={{ fontSize: '12px', color: '#A0A7A3', marginBottom: '8px' }}>{habit.progress}</p>
                  {/* Progress dots */}
                  <div className="flex gap-1.5">
                    {habit.dots.map((filled, i) => (
                      <div
                        key={i}
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: filled ? '#355B4E' : '#E0E0E0',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Add new habit */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
              cursor: 'pointer',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  border: '2px dashed #8FCB8F',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: '28px', color: '#8FCB8F', lineHeight: 1 }}>+</span>
              </div>
              <div className="flex-1">
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>新增打卡习惯</p>
                <p style={{ fontSize: '12px', color: '#A0A7A3' }}>自定义你的轻养习惯</p>
              </div>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* One-click check-in button */}
        <div className="px-3 mb-3">
          <button
            onClick={() => setCheckedIn(true)}
            style={{
              width: '100%',
              height: '48px',
              borderRadius: '24px',
              background: checkedIn ? '#8FCB8F' : '#355B4E',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="9" stroke="white" strokeWidth="1.5" />
              <path d="M6 10L8.5 12.5L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {checkedIn ? '今日已打卡 ✓' : '今日一键打卡'}
          </button>
        </div>

        {/* Stats */}
        <div className="px-3 grid grid-cols-2 gap-3 mb-4">
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span style={{ fontSize: '14px', color: '#355B4E', fontWeight: 600 }}>连续打卡</span>
              <span style={{ fontSize: '16px' }}>🔥</span>
            </div>
            <div className="flex items-end gap-1 mb-1">
              <span style={{ fontSize: '36px', fontWeight: 800, color: '#F5A623', lineHeight: 1 }}>12</span>
              <span style={{ fontSize: '14px', color: '#69726D', marginBottom: '3px' }}>天</span>
            </div>
            <p style={{ fontSize: '11px', color: '#A0A7A3' }}>继续加油，养成习惯！</p>
          </div>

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
            <div className="flex items-center gap-2 mb-2">
              <span style={{ fontSize: '14px', color: '#355B4E', fontWeight: 600 }}>本周勋章</span>
              <span style={{ fontSize: '16px' }}>🏅</span>
            </div>
            <div className="flex items-end gap-1 mb-1">
              <span style={{ fontSize: '36px', fontWeight: 800, color: '#355B4E', lineHeight: 1 }}>3</span>
              <span style={{ fontSize: '14px', color: '#69726D', marginBottom: '3px' }}>枚</span>
            </div>
            <p style={{ fontSize: '11px', color: '#A0A7A3' }}>超过58%的小养星球居民</p>
            <div style={{ position: 'absolute', right: '10px', bottom: '10px', fontSize: '36px' }}>🏅</div>
          </div>
        </div>
      </div>

      <TabBar />
      <div className="flex justify-center pb-1 pt-1" style={{ background: 'white' }}>
        <div style={{ width: '134px', height: '5px', borderRadius: '3px', background: '#1C1C1E' }} />
      </div>
    </div>
  );
}