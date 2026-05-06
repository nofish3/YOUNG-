import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';

const hotTopics = ['失眠怎么办', '经常头痛', '肠胃不适', '免疫力低下'];

const relatedArticles = [
  {
    icon: '🌙',
    bg: '#DDEAF6',
    title: '为什么春困更容易发生？',
    desc: '了解春季困倦的科学原因与改善方法',
  },
  {
    icon: '🥗',
    bg: '#EAF3EE',
    title: '提神醒脑的5个小习惯',
    desc: '日常简单易行，帮你告别疲惫',
  },
];

export function MedicalPage() {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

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
                <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>医知小精灵</h1>
                <span style={{ fontSize: '16px' }}>✨</span>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px', marginBottom: '12px' }}>智能健康问答</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="default" size={100} />
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-3 mb-3">
          <div
            className="flex items-center gap-2"
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '10px 14px',
              boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="#A0A7A3" strokeWidth="1.5" />
              <path d="M11 11L14 14" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder='输入健康问题，如"睡眠不好怎么办？"'
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '13px',
                color: '#355B4E',
                background: 'transparent',
              }}
            />
            <button
              style={{
                background: '#8FCB8F',
                color: 'white',
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '13px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              搜索
            </button>
          </div>
        </div>

        {/* Hot topics */}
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
            <span style={{ fontSize: '16px' }}>🔥</span>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>热门问题</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {hotTopics.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  background: selectedTopic === topic ? '#EAF3EE' : '#F7F3EA',
                  border: selectedTopic === topic ? '1.5px solid #8FCB8F' : '1.5px solid transparent',
                  color: '#355B4E',
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* User question */}
        <div
          className="mx-3 mb-3"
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
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#DDEAF6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                flexShrink: 0,
              }}
            >
              ❓
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E' }}>我的提问</span>
                <div className="flex items-center gap-1">
                  <span style={{ fontSize: '11px', color: '#A0A7A3' }}>刚刚</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '4px' }}>最近总是犯困怎么办？</p>
            </div>
          </div>
        </div>

        {/* AI Answer */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          {/* Mascot header */}
          <div className="flex items-center gap-2 mb-3">
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#EAF3EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <span style={{ fontSize: '20px' }}>🌱</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>小养为你解答</span>
          </div>

          {/* Health Analysis */}
          <div
            className="mb-3"
            style={{
              background: '#EAF3EE',
              borderRadius: '12px',
              padding: '12px',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  background: '#355B4E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: '12px', color: 'white' }}>📊</span>
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E' }}>健康分析</span>
            </div>
            <p style={{ fontSize: '12px', color: '#69726D', lineHeight: 1.7 }}>
              经常犯困可能与睡眠不足、作息不规律、营养缺乏或压力过大有关，建议先从生活习惯入手调整。
            </p>
          </div>

          {/* Advice */}
          <div
            style={{
              background: '#FFFDE7',
              borderRadius: '12px',
              padding: '12px',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  background: '#F2C94C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: '12px' }}>💡</span>
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E' }}>建议</span>
            </div>
            <p style={{ fontSize: '12px', color: '#69726D', lineHeight: 1.7 }}>
              保持规律作息，保证7-8小时睡眠；适当午休不超过30分钟；多晒太阳，适量运动，均衡饮食。
            </p>
          </div>

          <p style={{ fontSize: '10px', color: '#A0A7A3', marginTop: '10px', lineHeight: 1.5 }}>
            此回答仅供参考，不能替代专业医疗建议。如症状持续请及时就医。
          </p>
        </div>

        {/* Related articles */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span style={{ fontSize: '16px' }}>📖</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>相关科普</span>
            </div>
            <button style={{ fontSize: '12px', color: '#8FCB8F', background: 'none', border: 'none', cursor: 'pointer' }}>
              更多 &gt;
            </button>
          </div>

          <div className="space-y-2">
            {relatedArticles.map((article, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3"
                style={{
                  padding: '10px',
                  background: '#F7F7F7',
                  borderRadius: '10px',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: article.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    flexShrink: 0,
                  }}
                >
                  {article.icon}
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E', marginBottom: '2px' }}>{article.title}</p>
                  <p style={{ fontSize: '11px', color: '#69726D' }}>{article.desc}</p>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M4.5 2.5L8 6L4.5 9.5" stroke="#A0A7A3" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            ))}
          </div>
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
