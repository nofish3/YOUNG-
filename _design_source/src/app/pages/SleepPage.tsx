import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

type DreamOption = '没有' | '偶尔' | '经常';
type MoodOption = '疲惫' | '一般' | '良好';

export function SleepPage() {
  const navigate = useNavigate();
  const [dream, setDream] = useState<DreamOption>('偶尔');
  const [mood, setMood] = useState<MoodOption>('一般');
  const [showReport, setShowReport] = useState(true);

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

          <div className="flex items-end justify-between px-5 pt-4">
            <div>
              <div className="flex items-center gap-1">
                <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>安眠小侦探</h1>
                <span style={{ fontSize: '16px' }}>✨</span>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px', marginBottom: '12px' }}>睡眠评估与建议</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="sleep" size={100} />
            </div>
          </div>
        </div>

        {/* Sleep record form */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: '18px' }}>🗒️</span>
            <span style={{ fontSize: '15px', fontWeight: 700, color: '#355B4E' }}>睡眠记录表</span>
          </div>
          <p style={{ fontSize: '11px', color: '#A0A7A3', marginBottom: '14px' }}>填写昨晚的睡眠情况，获取专属睡眠评估与建议</p>

          {/* Form fields */}
          <div className="space-y-0">
            {/* Date */}
            <FormRow icon="📅" label="日期" value="2025-05-12" />
            {/* Sleep time */}
            <FormRow icon="🌙" label="昨晚入睡时间" value="23:30" />
            {/* Wake time */}
            <FormRow icon="🌅" label="今日醒来时间" value="07:00" />
            {/* Night awakenings */}
            <FormRow icon="😴" label="夜间醒来次数" value="1次" />

            {/* Dream - toggle group */}
            <div
              className="flex items-center justify-between py-3"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
            >
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '16px' }}>💬</span>
                <span style={{ fontSize: '13px', color: '#355B4E' }}>是否做梦</span>
              </div>
              <div className="flex gap-2">
                {(['没有', '偶尔', '经常'] as DreamOption[]).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setDream(opt)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '20px',
                      background: dream === opt ? '#355B4E' : '#F7F3EA',
                      color: dream === opt ? 'white' : '#69726D',
                      fontSize: '12px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood - toggle group */}
            <div
              className="flex items-center justify-between py-3"
              style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
            >
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '16px' }}>😊</span>
                <span style={{ fontSize: '13px', color: '#355B4E' }}>精神状态（起床后）</span>
              </div>
              <div className="flex gap-2">
                {(['疲惫', '一般', '良好'] as MoodOption[]).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setMood(opt)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '20px',
                      background: mood === opt ? '#355B4E' : '#F7F3EA',
                      color: mood === opt ? 'white' : '#69726D',
                      fontSize: '12px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '16px' }}>📋</span>
                <span style={{ fontSize: '13px', color: '#355B4E' }}>备注（可选）</span>
              </div>
              <span style={{ fontSize: '12px', color: '#A0A7A3' }}>如：喝了咖啡 / 压力大等</span>
            </div>
          </div>
        </div>

        {/* Generate report button */}
        <div className="px-3 mb-3">
          <button
            style={{
              width: '100%',
              height: '48px',
              borderRadius: '24px',
              background: '#355B4E',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
            }}
            onClick={() => setShowReport(true)}
          >
            生成睡眠报告
          </button>
        </div>

        {/* Sleep report */}
        {showReport && (
          <div
            className="mx-3 mb-3"
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>今日睡眠报告</span>
              <span
                style={{
                  background: '#EAF3EE',
                  color: '#8FCB8F',
                  fontSize: '10px',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontWeight: 600,
                }}
              >
                示例
              </span>
            </div>
            <p style={{ fontSize: '11px', color: '#A0A7A3', marginBottom: '12px' }}>根据你的记录，小养为你生成如下评估</p>

            <div className="flex items-start gap-3 mb-4">
              {/* Mascot small */}
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: '#EAF3EE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  flexShrink: 0,
                }}
              >
                🌱
              </div>

              {/* Stats */}
              <div className="flex gap-4 flex-1">
                <div
                  style={{
                    flex: 1,
                    background: '#EAF3EE',
                    borderRadius: '12px',
                    padding: '10px',
                    textAlign: 'center',
                  }}
                >
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <span style={{ fontSize: '18px' }}>🕐</span>
                    <span style={{ fontSize: '11px', color: '#69726D' }}>睡眠时长</span>
                  </div>
                  <p style={{ fontSize: '20px', fontWeight: 800, color: '#355B4E' }}>7.5</p>
                  <p style={{ fontSize: '11px', color: '#69726D' }}>小时</p>
                </div>
                <div
                  style={{
                    flex: 1,
                    background: '#FFFDE7',
                    borderRadius: '12px',
                    padding: '10px',
                    textAlign: 'center',
                  }}
                >
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <span style={{ fontSize: '18px' }}>⭐</span>
                    <span style={{ fontSize: '11px', color: '#69726D' }}>睡眠评分</span>
                  </div>
                  <p style={{ fontSize: '20px', fontWeight: 800, color: '#355B4E' }}>78</p>
                  <p style={{ fontSize: '11px', color: '#69726D' }}>分 良好</p>
                </div>
              </div>
            </div>

            {/* Advice section */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: '16px' }}>🌿</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E' }}>小养建议</span>
              </div>
              <div className="space-y-2">
                {[
                  '你的睡眠时长基本达标，继续保持规律作息。',
                  '夜间醒来1次，建议睡前避免摄入咖啡因和大量饮水。',
                  '入睡时间稍晚，建议尝试提前15-30分钟上床，助力深度睡眠。',
                ].map((advice, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
                      <circle cx="8" cy="8" r="7" fill="#8FCB8F" />
                      <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <p style={{ fontSize: '12px', color: '#69726D', lineHeight: 1.6 }}>{advice}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{ height: '8px' }} />
      </div>

      <TabBar />
      <div className="flex justify-center pb-1 pt-1" style={{ background: 'white' }}>
        <div style={{ width: '134px', height: '5px', borderRadius: '3px', background: '#1C1C1E' }} />
      </div>
    </div>
  );
}

function FormRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div
      className="flex items-center justify-between py-3"
      style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
    >
      <div className="flex items-center gap-2">
        <span style={{ fontSize: '16px' }}>{icon}</span>
        <span style={{ fontSize: '13px', color: '#355B4E' }}>{label}</span>
      </div>
      <div className="flex items-center gap-1">
        <span style={{ fontSize: '13px', color: '#69726D' }}>{value}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
