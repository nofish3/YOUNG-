import { useNavigate } from 'react-router';
import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function MeditationPage() {
  const navigate = useNavigate();

  return (
    <MobilePage activeTab="home">
      <div style={{ padding: '8px 8px 0' }}>
        <button
          onClick={() => navigate('/home')}
          aria-label="返回首页"
          style={{ width: '40px', height: '40px', borderRadius: '999px', border: 'none', background: '#fff', display: 'grid', placeItems: 'center' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3.5L5.5 8L10 12.5" stroke="#2F3633" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <PageHero title="梦乡导航员" subtitle="放松冥想与助眠" mascotVariant="meditate" />

        <Card style={{ borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '20px', fontWeight: 700 }}>1. 场景选择</div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
            {['森林', '海边', '夜晚星空'].map((scene, i) => (
              <div key={scene} style={{ border: i === 0 ? '2px solid #5DB06B' : '1px solid rgba(105,114,109,0.14)', borderRadius: '12px', padding: '12px 6px', textAlign: 'center', fontWeight: 600, fontSize: '14px' }}>{scene}</div>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '20px', fontWeight: 700 }}>2. 时长选择</div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
            {['10分钟', '15分钟', '20分钟'].map((time, i) => (
              <button key={time} style={{ height: '38px', borderRadius: '999px', border: i === 0 ? '1px solid #5DB06B' : '1px solid #DCE2DF', background: i === 0 ? '#EEF8EF' : '#fff', color: i === 0 ? '#4A9F5A' : '#69726D', fontSize: '14px' }}>{time}</button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '20px', fontWeight: 700 }}>3. 正在播放</div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '92px 1fr auto', gap: '10px', alignItems: 'center' }}>
            <div style={{ width: '92px', height: '62px', borderRadius: '10px', background: 'linear-gradient(180deg,#BFDDB8,#6FA16B)' }} />
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700 }}>晚安舒缓冥想</div>
              <div style={{ marginTop: '4px', color: '#69726D', fontSize: '12px' }}>放松身心，迎接美好睡眠</div>
              <div style={{ marginTop: '6px', color: '#8C9490', fontSize: '12px' }}>04:32 / 10:00</div>
            </div>
            <button style={{ width: '44px', height: '44px', borderRadius: '999px', border: 'none', background: '#5AB369', color: '#fff', fontSize: '18px' }}>II</button>
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px', background: '#F6FBF7' }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#2C7E4B' }}>冥想小贴士</div>
          <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#68716D', lineHeight: 1.7 }}>
            睡前10分钟的冥想，有助于放松身心、缓解压力，为高质量睡眠做好准备。
          </p>
        </Card>
      </div>
    </MobilePage>
  );
}
