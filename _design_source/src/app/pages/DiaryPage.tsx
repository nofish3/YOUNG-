import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

const moods = [
  { id: 'happy', emoji: '😊', label: '开心', color: '#FFD93D' },
  { id: 'calm', emoji: '🙂', label: '平静', color: '#A8D8EA' },
  { id: 'neutral', emoji: '😐', label: '一般', color: '#B0BEC5' },
  { id: 'sad', emoji: '😟', label: '难过', color: '#90A4D0' },
  { id: 'angry', emoji: '😠', label: '生气', color: '#EF9A9A' },
];

const moodTags = [
  { label: '感恩', bg: '#EAF3EE', color: '#355B4E' },
  { label: '充实', bg: '#FFF8E1', color: '#F5A623' },
  { label: '放松', bg: '#E3F2FD', color: '#1E88E5' },
  { label: '期待', bg: '#FCE4EC', color: '#E91E63' },
];

export function DiaryPage() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState('happy');
  const [diaryText, setDiaryText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['感恩', '放松']);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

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

          {/* Back button */}
          <button
            onClick={() => navigate('/home')}
            style={{
              position: 'absolute',
              top: '14px',
              left: '14px',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.7)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L6 8L10 13" stroke="#355B4E" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <div className="flex items-end justify-between px-5 pt-4" style={{ paddingLeft: '55px' }}>
            <div>
              <div className="flex items-center gap-1">
                <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>日记小阁楼</h1>
                <span style={{ fontSize: '16px' }}>✨</span>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px', marginBottom: '12px' }}>记录今天的心情</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="happy" size={100} />
            </div>
          </div>
        </div>

        {/* Mood selection */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E', marginBottom: '12px' }}>今天的心情是？</p>
          <div className="flex justify-between">
            {moods.map((mood) => (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(mood.id)}
                className="flex flex-col items-center gap-1"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: selectedMood === mood.id ? `2.5px solid ${mood.color}` : '2.5px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    background: selectedMood === mood.id ? `${mood.color}20` : 'transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  {mood.emoji}
                </div>
                <span style={{ fontSize: '11px', color: selectedMood === mood.id ? '#355B4E' : '#69726D', fontWeight: selectedMood === mood.id ? 600 : 400 }}>
                  {mood.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Text area */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            overflow: 'hidden',
          }}
        >
          <textarea
            value={diaryText}
            onChange={(e) => setDiaryText(e.target.value)}
            placeholder="✏️ 写下今天的感受..."
            maxLength={500}
            style={{
              width: '100%',
              height: '120px',
              padding: '14px',
              border: 'none',
              outline: 'none',
              resize: 'none',
              fontSize: '13px',
              color: '#355B4E',
              lineHeight: 1.7,
              background: 'transparent',
              fontFamily: "'PingFang SC', -apple-system, sans-serif",
            }}
          />
          <div style={{ padding: '8px 14px', textAlign: 'right', borderTop: '1px solid rgba(0,0,0,0.04)' }}>
            <span style={{ fontSize: '11px', color: '#A0A7A3' }}>{diaryText.length}/500</span>
          </div>
        </div>

        {/* Background & Sticker */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            overflow: 'hidden',
          }}
        >
          <button
            className="flex items-center justify-between w-full"
            style={{
              padding: '14px 16px',
              background: 'none',
              border: 'none',
              borderBottom: '1px solid rgba(0,0,0,0.05)',
              cursor: 'pointer',
            }}
          >
            <div className="flex items-center gap-3">
              <span style={{ fontSize: '20px' }}>🖼️</span>
              <span style={{ fontSize: '13px', color: '#355B4E', fontWeight: 500 }}>选择背景</span>
            </div>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button
            className="flex items-center justify-between w-full"
            style={{
              padding: '14px 16px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <div className="flex items-center gap-3">
              <span style={{ fontSize: '20px' }}>🧩</span>
              <span style={{ fontSize: '13px', color: '#355B4E', fontWeight: 500 }}>添加贴纸</span>
            </div>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Mood tags */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span style={{ fontSize: '16px' }}>🍀</span>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>心情标签</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {moodTags.map((tag) => (
              <button
                key={tag.label}
                onClick={() => toggleTag(tag.label)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '20px',
                  background: selectedTags.includes(tag.label) ? tag.bg : '#F5F5F5',
                  color: selectedTags.includes(tag.label) ? tag.color : '#69726D',
                  fontSize: '13px',
                  fontWeight: selectedTags.includes(tag.label) ? 600 : 400,
                  border: `1.5px solid ${selectedTags.includes(tag.label) ? tag.color + '50' : 'transparent'}`,
                  cursor: 'pointer',
                }}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Daily review */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span style={{ fontSize: '16px' }}>🍀</span>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>今日回顾</span>
          </div>

          <div className="space-y-3">
            {[
              { icon: '☀️', label: '最开心的事：', placeholder: '记录今天最开心的一件事...' },
              { icon: '🌱', label: '学到的东西：', placeholder: '记录今天学到的新知识...' },
              { icon: '🌙', label: '明天的小目标：', placeholder: '写下明天想要完成的一件事...' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-2">
                <span style={{ fontSize: '16px', marginTop: '1px' }}>{item.icon}</span>
                <div className="flex-1">
                  <span style={{ fontSize: '13px', color: '#355B4E', fontWeight: 500 }}>{item.label}</span>
                  <input
                    type="text"
                    placeholder={item.placeholder}
                    style={{
                      display: 'block',
                      width: '100%',
                      marginTop: '2px',
                      fontSize: '12px',
                      color: '#69726D',
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      fontFamily: "'PingFang SC', -apple-system, sans-serif",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save button */}
        <div className="px-3 mb-4">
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
          >
            保存日记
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
