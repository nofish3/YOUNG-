import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';
import { Mascot } from '../components/Mascot';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const scenes = [
  {
    id: 'forest',
    name: '森林',
    desc: '宁静自然，舒缓放松',
    img: 'https://images.unsplash.com/photo-1767601047601-beb016409dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXN0eSUyMGZvcmVzdCUyMGdyZWVuJTIwdHJlZXMlMjBwZWFjZWZ1bHxlbnwxfHx8fDE3Nzc5MTA3ODJ8MA&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: 'beach',
    name: '海边',
    desc: '海浪轻拍，放松身心',
    img: 'https://images.unsplash.com/photo-1682448732215-f25d2de02e95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwYmx1ZSUyMG9jZWFuJTIwd2F2ZXN8ZW58MXx8fHwxNzc3OTEwNzgzfDA&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: 'night',
    name: '夜晚星空',
    desc: '星空静谧，安心入睡',
    img: 'https://images.unsplash.com/photo-1561704964-b5ad2b020f2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFycnklMjBuaWdodCUyMHNreSUyMG1vdW50YWlucyUyMGRhcmt8ZW58MXx8fHwxNzc3OTEwNzgzfDA&ixlib=rb-4.1.0&q=80&w=400',
  },
];

const durations = ['10分钟', '15分钟', '20分钟'];

export function MeditationPage() {
  const navigate = useNavigate();
  const [selectedScene, setSelectedScene] = useState('forest');
  const [selectedDuration, setSelectedDuration] = useState('10分钟');
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.43);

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
                <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#355B4E', lineHeight: 1.2 }}>梦乡导航员</h1>
                <span style={{ fontSize: '16px' }}>✨</span>
              </div>
              <p style={{ fontSize: '13px', color: '#69726D', marginTop: '2px', marginBottom: '12px' }}>放松冥想与助眠</p>
            </div>
            <div style={{ marginBottom: '-8px' }}>
              <Mascot variant="meditate" size={100} />
            </div>
          </div>
        </div>

        {/* Scene selection */}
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
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>1. 场景选择</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {scenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setSelectedScene(scene.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  textAlign: 'left',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: selectedScene === scene.id ? '2.5px solid #8FCB8F' : '2.5px solid transparent',
                  }}
                >
                  <ImageWithFallback
                    src={scene.img}
                    alt={scene.name}
                    style={{ width: '100%', height: '80px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                {selectedScene === scene.id && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '6px',
                      right: '6px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#8FCB8F',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                {selectedScene !== scene.id && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '6px',
                      right: '6px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      border: '2px solid white',
                    }}
                  />
                )}
                <p style={{ fontSize: '13px', fontWeight: 600, color: '#355B4E', marginTop: '6px', textAlign: 'center' }}>{scene.name}</p>
                <p style={{ fontSize: '10px', color: '#69726D', textAlign: 'center', marginTop: '1px' }}>{scene.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Duration selection */}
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
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>2. 时长选择</span>
          </div>

          <div className="flex gap-3">
            {durations.map((dur) => (
              <button
                key={dur}
                onClick={() => setSelectedDuration(dur)}
                style={{
                  flex: 1,
                  height: '36px',
                  borderRadius: '18px',
                  background: selectedDuration === dur ? '#355B4E' : 'transparent',
                  color: selectedDuration === dur ? 'white' : '#69726D',
                  fontSize: '14px',
                  fontWeight: selectedDuration === dur ? 600 : 400,
                  border: selectedDuration === dur ? 'none' : '1.5px solid #E0E0E0',
                  cursor: 'pointer',
                }}
              >
                {dur}
              </button>
            ))}
          </div>
        </div>

        {/* Now playing */}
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
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>3. 正在播放</span>
          </div>

          <div className="flex items-center gap-3">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1767601047601-beb016409dc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXN0eSUyMGZvcmVzdCUyMGdyZWVuJTIwdHJlZXMlMjBwZWFjZWZ1bHxlbnwxfHx8fDE3Nzc5MTA3ODJ8MA&ixlib=rb-4.1.0&q=80&w=400"
              alt="now playing"
              style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }}
            />
            <div className="flex-1">
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E', marginBottom: '2px' }}>晚安舒缓冥想</p>
              <p style={{ fontSize: '12px', color: '#69726D', marginBottom: '8px' }}>放松身心，迎接美好睡眠</p>
              {/* Progress bar */}
              <div>
                <div
                  style={{
                    height: '4px',
                    borderRadius: '2px',
                    background: '#E8F5E9',
                    position: 'relative',
                    marginBottom: '4px',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      height: '100%',
                      width: `${progress * 100}%`,
                      background: '#8FCB8F',
                      borderRadius: '2px',
                    }}
                  />
                </div>
                <div className="flex justify-between">
                  <span style={{ fontSize: '10px', color: '#A0A7A3' }}>04:32</span>
                  <span style={{ fontSize: '10px', color: '#A0A7A3' }}>10:00</span>
                </div>
              </div>
            </div>

            {/* Play/Pause button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#8FCB8F',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {isPlaying ? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect x="4" y="3" width="4" height="12" rx="1.5" fill="white" />
                  <rect x="10" y="3" width="4" height="12" rx="1.5" fill="white" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M5 3L14 9L5 15V3Z" fill="white" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Tips */}
        <div
          className="mx-3 mb-3"
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '14px',
            boxShadow: '0 0.4px 16px rgba(53,91,78,0.08)',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: '16px' }}>🍀</span>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#355B4E' }}>冥想小贴士</span>
              </div>
              <p style={{ fontSize: '12px', color: '#69726D', lineHeight: 1.7 }}>
                睡前10分钟的冥想，有助于放松身心、缓解压力，为高质量睡眠做好准备。
              </p>
            </div>
            <div style={{ fontSize: '36px', flexShrink: 0 }}>📋✨</div>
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
