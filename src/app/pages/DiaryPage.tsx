import { useNavigate } from 'react-router';
import { MobilePage, Card } from '../components/MobilePage';
import { PageHero } from '../components/designSystem';

export function DiaryPage() {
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
        <PageHero title="日记小阁楼" subtitle="记录今天的心情" mascotVariant="happy" />

        <Card style={{ borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '20px', fontWeight: 700 }}>今天的心情是？</div>
          <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '6px' }}>
            {[
              ['😀', '开心'],
              ['🙂', '平静'],
              ['😐', '一般'],
              ['🙁', '难过'],
              ['😠', '生气'],
            ].map(([icon, label], i) => (
              <button key={label as string} style={{ border: i === 0 ? '2px solid #5DB06B' : '1px solid #E4E8E6', borderRadius: '12px', background: '#fff', padding: '8px 0', minHeight: '70px' }}>
                <div style={{ fontSize: '20px' }}>{icon as string}</div>
                <div style={{ marginTop: '2px', color: '#4D5652', fontSize: '12px' }}>{label as string}</div>
              </button>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <textarea placeholder="写下今天的感受..." style={{ width: '100%', minHeight: '100px', border: 'none', resize: 'none', color: '#646D69', fontSize: '14px', outline: 'none', background: 'transparent' }} />
          <div style={{ textAlign: 'right', color: '#A0A7AE', fontSize: '12px' }}>0/500</div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700 }}>心情标签</div>
          <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['感恩', '充实', '放松', '期待'].map((tag) => (
              <span key={tag} style={{ padding: '6px 12px', borderRadius: '999px', border: '1px solid #DCE4DF', fontSize: '12px', color: '#5E6763' }}>{tag}</span>
            ))}
          </div>
        </Card>

        <Card style={{ marginTop: '10px', borderRadius: '20px', padding: '14px' }}>
          <div style={{ fontSize: '16px', fontWeight: 700 }}>今日回顾</div>
          <div style={{ marginTop: '10px', display: 'grid', gap: '8px' }}>
            {['最开心的事', '学到的东西', '明天的小目标'].map((item) => (
              <input key={item} placeholder={item} style={{ height: '36px', borderRadius: '10px', border: '1px solid #E1E7E3', padding: '0 10px', fontSize: '13px' }} />
            ))}
          </div>
        </Card>

        <button style={{ marginTop: '12px', width: '100%', height: '50px', border: 'none', borderRadius: '999px', background: 'linear-gradient(120deg,#66B96C,#4EA85E)', color: '#fff', fontSize: '16px', fontWeight: 700 }}>
          保存日记
        </button>
      </div>
    </MobilePage>
  );
}
